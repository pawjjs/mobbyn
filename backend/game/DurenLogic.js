import Player from "./PlayerLogic.js";
import { HAND_SIZE, MAX_ATTACKS, TEST_DECK_SIZE } from "./constants.js";
import { canBeat as cardCanBeat } from "./cardRules.js";
import { buildDeck, shuffleDeck } from "./deck.js";

function createMatch(playerNames) {
    const players = playerNames.map((name) => new Player(name));
    return {
        players,
        playersLeft: players,
        deck: {
            playDeck: [],
            remainingCards: 0,
            kozyr: null,
        },
    };
}

function createTurn() {
    return {
        phase: "attack",
        currentPlayerIndex: 0,
        attackerIndex: 0,
        defenderIndex: 0,
        attackStack: [],
        defenceStack: [],
        contribOrder: [],
    };
}

export default class Duren {
    constructor() {
        this.match = createMatch(["Bert", "Hubert", "Bubi"]);
        this.turn = createTurn();
        this.firstRound();
    }

    // G;S; Gracze

    get players() {
        return this.match.players;
    }

    get playersLeft() {
        return this.match.playersLeft;
    }

    set playersLeft(value) {
        this.match.playersLeft = value;
    }

    get currentPlayerIndex() {
        return this.turn.currentPlayerIndex;
    }

    set currentPlayerIndex(value) {
        this.turn.currentPlayerIndex = value;
    }

    get attackerIndex() {
        return this.turn.attackerIndex;
    }

    set attackerIndex(value) {
        this.turn.attackerIndex = value;
    }

    get defenderIndex() {
        return this.turn.defenderIndex;
    }

    set defenderIndex(value) {
        this.turn.defenderIndex = value;
    }

    // G;S; Talia

    get playDeck() {
        return this.match.deck.playDeck;
    }

    get remainingCards() {
        return this.match.deck.remainingCards;
    }

    set remainingCards(value) {
        this.match.deck.remainingCards = value;
    }

    get kozyr() {
        return this.match.deck.kozyr;
    }

    set kozyr(value) {
        this.match.deck.kozyr = value;
    }

    get attackStack() {
        return this.turn.attackStack;
    }

    get defenceStack() {
        return this.turn.defenceStack;
    }

    get contribOrder() {
        return this.turn.contribOrder;
    }

    // Stan partii

    get phase() {
        return this.turn.phase;
    }

    set phase(value) {
        this.turn.phase = value;
    }

    firstRound() {
        this.shuffleAndDeal();
        this.attackerIndex = this.currentPlayerIndex;
        this.defenderIndex = this.nextPlayer(this.currentPlayerIndex);
    }

    reset() {
        for (const player of this.players) {
            player.hand.length = 0;
        }
        this.playersLeft = this.players;
        this.clearTurnTable();
        this.turn = createTurn();
        this.firstRound();
    }

    tableView() {
        return [this.attackStack, this.defenceStack];
    }

    getInfo() {
        const current = this.getCurrentPlayer();
        return {
            kozyr: this.kozyr,
            kozyrCard: this.playDeck[0] ?? null,
            remainingCards: this.remainingCards,
            playDeck: this.playDeck.map((c) => "${c.s} ${c.r}").join(', '),
            currentPlayerIndex: this.currentPlayerIndex,
            currentPlayer: current?.name ?? null,
            attackerIndex: this.attackerIndex,
            attacker: this.getAttacker()?.name ?? null,
            defenderIndex: this.defenderIndex,
            defender: this.getDefender()?.name ?? null,
            phase: this.phase,
            table: this.tableView(),
            maxAttacks: this.maxAttackCardsOnTable(),
            attackCount: this.attackStack.length,
            defenceCount: this.defenceStack.filter((d) => d != null).length,
            tableRanks: this.tableRanks(),
            canEndDefense: this.allDefended(),
        };
    }

    duren() {
        if (this.playersLeft.length === 1) {
            console.log(this.playersLeft[0].name + " jest durniem");
            return true;
        }
        return false;
    }

    // Gracze

    getCurrentPlayer() {
        return this.playerAt(this.currentPlayerIndex);
    }

    getDefender() {
        return this.playerAt(this.defenderIndex);
    }

    getAttacker() {
        return this.playerAt(this.attackerIndex);
    }

    playersLeftCount() {
        return this.playersLeft.length;
    }

    playerAt(index) {
        return this.playersLeft[index] ?? null;
    }

    nextPlayer(index) {
        const n = this.playersLeft.length;
        if (n === 0) return 0;
        return (index + 1) % n;
    }

    getPlayerHands() {
        return this.players.map((player) => ({
            name: player.name,
            cards: [...player.hand],
        }));
    }

    removeFromHand(player, card) {
        const index = player.hand.findIndex(
            (c) => c.s === card.s && c.r === card.r
        );
        if (index === -1) return null;
        return player.hand.splice(index, 1)[0];
    }

    // Talia

    getKozyrFromDeck() {
        const trump = this.playDeck[0];
        if (!trump) return;
        this.kozyr = trump.s;
    }

    shuffleAndDeal() {
        const deck = buildDeck();
        shuffleDeck(deck);
        if (TEST_DECK_SIZE != null && TEST_DECK_SIZE > 0) {
            deck.splice(TEST_DECK_SIZE);
        }
        this.match.deck.playDeck = deck;
        this.remainingCards = deck.length;
        this.getKozyrFromDeck();
        this.dealHands();
    }

    drawFromDeck() {
        if (this.playDeck.length === 0) return null;
        this.remainingCards--;
        return this.playDeck.pop();
    }

    dealHands() {
        for (let i = 0; i < HAND_SIZE; i++) {
            for (const player of this.players) {
                const drawn = this.drawFromDeck();
                if (drawn) player.hand.push(drawn);
            }
        }
    }

    // Tura

    clearTurnTable() {
        this.attackStack.length = 0;
        this.defenceStack.length = 0;
        this.contribOrder.length = 0;
    }

    recordContrib(playerIndex) {
        if (this.contribOrder.includes(playerIndex)) return;
        this.contribOrder.push(playerIndex);
    }

    buildDrawOrder(defended) {
        const finalDefender = this.defenderIndex;
        const order = this.contribOrder.filter((idx) => idx !== finalDefender);
        if (defended) order.push(finalDefender);
        return order;
    }

    drawPlayerUpToHandSize(player) {
        while (player.hand.length < HAND_SIZE && this.playDeck.length > 0) {
            const drawn = this.drawFromDeck();
            if (drawn) player.hand.push(drawn);
        }
    }

    drawToSix(defended) {
        for (const playerIndex of this.buildDrawOrder(defended)) {
            const player = this.playerAt(playerIndex);
            if (player) this.drawPlayerUpToHandSize(player);
        }
    }

    maxAttackCardsOnTable() {
        const defender = this.getDefender();
        if (!defender) return MAX_ATTACKS;
        return Math.min(MAX_ATTACKS, defender.hand.length);
    }

    addAttackCard(card) {
        this.attackStack.push(card);
        this.defenceStack.push(null);
    }

    hasOpenAttack() {
        return this.attackStack.some((_, i) => this.defenceStack[i] == null);
    }

    allDefended() {
        return (
            this.attackStack.length > 0 &&
            this.attackStack.every((_, i) => this.defenceStack[i] != null)
        );
    }

    tableRanks() {
        const ranks = [];
        for (const card of this.attackStack) {
            if (!ranks.includes(card.r)) ranks.push(card.r);
        }
        for (const card of this.defenceStack) {
            if (card && !ranks.includes(card.r)) ranks.push(card.r);
        }
        return ranks;
    }

    rankAlreadyOnTable(rank) {
        return this.tableRanks().includes(rank);
    }

    canThrowIn(card, playerIndex) {
        if (this.phase !== "defend") return false;
        if (playerIndex === this.defenderIndex) return false;
        if (this.attackStack.length === 0) return false;
        if (this.attackStack.length >= this.maxAttackCardsOnTable()) return false;
        if (!card?.r || !this.rankAlreadyOnTable(card.r)) return false;
        return this.playerAt(playerIndex) != null;
    }

    afterAllDefended() {
        if (!this.allDefended()) return;
        this.phase = "defend";
        this.currentPlayerIndex = this.defenderIndex;
    }

    canBeat(attack, defence) {
        return cardCanBeat(attack, defence, this.kozyr);
    }

    // Akcje

    AoTDropout() {
        if (this.playDeck.length > 0) return;
        this.PlayersStillInGame();
        if (this.playersLeft.length === 1) {
            this.phase = "gameover";
            this.duren();
        }
    }

    attack(card) {
        if (this.phase === "gameover") return false;
        if (this.phase !== "attack") return false;
        if (this.currentPlayerIndex !== this.attackerIndex) return false;
        if (this.attackStack.length !== 0) return false;

        const player = this.getAttacker();
        const played = this.removeFromHand(player, card);
        if (!played) return false;

        this.attackerIndex = this.currentPlayerIndex;
        this.defenderIndex = this.nextPlayer(this.attackerIndex);

        this.recordContrib(this.attackerIndex);
        this.addAttackCard(played);
        this.phase = "defend";
        this.currentPlayerIndex = this.defenderIndex;
        this.AoTDropout();
        return true;
    }

    passAttack(card) {
        if (this.phase === "gameover") return false;
        if (this.phase !== "defend") return false;
        if (this.currentPlayerIndex !== this.defenderIndex) return false;
        if (this.attackStack.length === 0) return false;
        if (this.attackStack.length >= this.maxAttackCardsOnTable()) return false;
        if (this.defenceStack.some((d) => d != null)) return false;
        if (!this.rankAlreadyOnTable(card.r)) return false;

        const player = this.getDefender();
        const passed = this.removeFromHand(player, card);
        if (!passed) return false;

        this.recordContrib(this.defenderIndex);
        this.defenderIndex = this.nextPlayer(this.defenderIndex);
        this.addAttackCard(passed);
        this.currentPlayerIndex = this.defenderIndex;
        this.AoTDropout();
        return true;
    }

    throwIn(card, playerIndex) {
        if (this.phase === "gameover") return false;
        if (!this.canThrowIn(card, playerIndex)) return false;

        const player = this.playerAt(playerIndex);
        const played = this.removeFromHand(player, card);
        if (!played) return false;

        this.recordContrib(playerIndex);
        this.addAttackCard(played);
        this.AoTDropout();
        return true;
    }

    defend(card, attackIndex) {
        if (this.phase === "gameover") return false;
        if (this.phase !== "defend") return false;
        if (this.currentPlayerIndex !== this.defenderIndex) return false;
        if (attackIndex == null || attackIndex < 0) return false;
        if (attackIndex >= this.attackStack.length) return false;
        if (this.defenceStack[attackIndex] != null) return false;

        const attackCard = this.attackStack[attackIndex];

        const player = this.getDefender();
        const played = this.removeFromHand(player, card);
        if (!played) return false;
        if (!this.canBeat(attackCard, played)) {
            player.hand.push(played);
            return false;
        }

        this.defenceStack[attackIndex] = played;
        this.afterAllDefended();
        return true;
    }

    PlayersStillInGame() {
        if (this.playDeck.length > 0) return;
        this.playersLeft = this.playersLeft.filter((p) => p.hand.length > 0);
    }

    attackerIndexAfterRound(plannedAttacker, ringBefore) {
        let from = ringBefore.indexOf(plannedAttacker);
        if (from < 0) from = 0;
        for (let k = 0; k < ringBefore.length; k++) {
            const p = ringBefore[(from + k) % ringBefore.length];
            const i = this.playersLeft.indexOf(p);
            if (i >= 0) return i;
        }
        return 0;
    }

    finishRound(defended, plannedAttacker) {
        const ringBefore = [...this.playersLeft];
        this.drawToSix(defended);
        this.PlayersStillInGame();
        this.clearTurnTable();
        if (this.playersLeft.length === 1) {
            this.phase = "gameover";
            this.duren();
            return true;
        }
        const atk = this.attackerIndexAfterRound(plannedAttacker, ringBefore);
        this.phase = "attack";
        this.currentPlayerIndex = atk;
        this.attackerIndex = atk;
        this.defenderIndex = this.nextPlayer(atk);
        this.duren();
        return true;
    }

    endDefense() {
        if (!this.allDefended()) return false;
        if (
            this.phase === "defend" &&
            this.currentPlayerIndex !== this.defenderIndex
        ) return false;
        return this.finishRound(true, this.getDefender());
    }

    surrenderDefense() {
        if (this.phase !== "defend") return false;
        if (this.currentPlayerIndex !== this.defenderIndex) return false;
        if (this.attackStack.length === 0) return false;

        const defender = this.getDefender();
        defender.hand.push(
            ...this.attackStack,
            ...this.defenceStack.filter((c) => c != null)
        );
        const nextAttacker = this.playerAt(this.nextPlayer(this.defenderIndex));
        return this.finishRound(false, nextAttacker);
    }
}

export function createDuren() {
    const playerNames = ["A", "B", "C"];
    const game = Object.create(Duren.prototype);
    game.match = createMatch(playerNames);
    game.turn = createTurn();
    return game;
}