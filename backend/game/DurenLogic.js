import Player from "./PlayerLogic.js";
import { HAND_SIZE, MAX_ATTACKS } from "./constants.js";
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
            currentPlayerIndex: this.currentPlayerIndex,
            currentPlayer: current?.name ?? null,
            attackerIndex: this.attackerIndex,
            attacker: this.getAttacker()?.name ?? null,
            defenderIndex: this.defenderIndex,
            defender: this.getDefender()?.name ?? null,
            phase: this.phase,
            table: this.tableView(),
            maxAttacks: MAX_ATTACKS,
            attackCount: this.attackStack.length,
            defenceCount: this.defenceStack.length,
            tableRanks: this.tableRanks(),
            canEndDefense: this.allDefended(),
            canBeginDefend: this.phase === "throw" && this.hasOpenAttack(),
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
    }

    hasOpenAttack() {
        return this.attackStack.length > this.defenceStack.length;
    }

    allDefended() {
        return (
            this.attackStack.length > 0 &&
            this.attackStack.length === this.defenceStack.length
        );
    }

    openAttackCard() {
        if (!this.hasOpenAttack()) return null;
        return this.attackStack[this.defenceStack.length];
    }

    tableRanks() {
        const ranks = [];
        for (const card of this.attackStack) {
            if (!ranks.includes(card.r)) ranks.push(card.r);
        }
        for (const card of this.defenceStack) {
            if (!ranks.includes(card.r)) ranks.push(card.r);
        }
        return ranks;
    }

    rankAlreadyOnTable(rank) {
        return this.tableRanks().includes(rank);
    }

    canThrowIn(card, playerIndex) {
        if (this.phase !== "throw") return false;
        if (playerIndex === this.defenderIndex) return false;
        if (this.attackStack.length === 0) return false;
        if (this.attackStack.length >= MAX_ATTACKS) return false;
        if (!card?.r || !this.rankAlreadyOnTable(card.r)) return false;
        return this.playerAt(playerIndex) != null;
    }

    afterAllDefended() {
        if (!this.allDefended()) return;
        if (this.attackStack.length >= MAX_ATTACKS) {
            this.phase = "defend";
            this.currentPlayerIndex = this.defenderIndex;
            return;
        }
        this.phase = "throw";
        this.currentPlayerIndex = this.defenderIndex;
    }

    canBeat(attack, defence) {
        return cardCanBeat(attack, defence, this.kozyr);
    }

    // Akcje

    attack(card) {
        if (this.phase !== "attack") return false;
        if (this.currentPlayerIndex !== this.attackerIndex) return false;
        if (this.attackStack.length !== 0) return false;

        const player = this.getAttacker();
        const played = this.removeFromHand(player, card);
        if (!played) return false;

        this.attackerIndex = this.currentPlayerIndex;
        this.defenderIndex = this.nextPlayer(this.attackerIndex);

        this.attackStack.push(played);
        this.phase = "defend";
        this.currentPlayerIndex = this.defenderIndex;
        return true;
    }

    throwIn(card, playerIndex) {
        if (!this.canThrowIn(card, playerIndex)) return false;

        const player = this.playerAt(playerIndex);
        const played = this.removeFromHand(player, card);
        if (!played) return false;

        this.attackStack.push(played);
        return true;
    }

    beginDefend() {
        if (this.phase !== "throw") return false;
        if (!this.hasOpenAttack()) return false;
        this.phase = "defend";
        this.currentPlayerIndex = this.defenderIndex;
        return true;
    }

    defend(card) {
        if (this.phase !== "defend") return false;
        if (this.currentPlayerIndex !== this.defenderIndex) return false;

        const attackCard = this.openAttackCard();
        if (!attackCard) return false;

        const player = this.getDefender();
        const played = this.removeFromHand(player, card);
        if (!played) return false;
        if (!this.canBeat(attackCard, played)) {
            player.hand.push(played);
            return false;
        }

        this.defenceStack.push(played);
        this.afterAllDefended();
        return true;
    }

    endDefense() {
        if (!this.allDefended()) return false;
        if (
            this.phase === "defend" &&
            this.currentPlayerIndex !== this.defenderIndex
        ) {
            return false;
        }

        const winner = this.defenderIndex;
        this.clearTurnTable();
        this.phase = "attack";
        this.currentPlayerIndex = winner;
        this.attackerIndex = winner;
        this.defenderIndex = this.nextPlayer(this.attackerIndex);
        return true;
    }

    surrenderDefense() {
        if (this.phase !== "defend") return false;
        if (this.currentPlayerIndex !== this.defenderIndex) return false;
        if (this.attackStack.length === 0) return false;

        const defender = this.getDefender();
        defender.hand.push(...this.attackStack, ...this.defenceStack);
        this.clearTurnTable();

        this.phase = "attack";
        this.currentPlayerIndex = this.nextPlayer(this.defenderIndex);
        this.attackerIndex = this.currentPlayerIndex;
        this.defenderIndex = this.nextPlayer(this.attackerIndex);
        return true;
    }
}