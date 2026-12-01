import Player from "./PlayerLogic.js";
import { HAND_SIZE, MAX_ATTACKS } from "./constants.js";
import { canBeat as cardCanBeat } from "./cardRules.js";
import { buildDeck, shuffleDeck } from "./deck.js";

export default class Duren {
    constructor() {
        this.players = ["Bert", "Hubert", "Bubi"].map((name) => new Player(name));
        this.playersLeft = this.players;

        this.currentPlayerIndex = 0;
        this.attackerIndex = 0;
        this.defenderIndex = 0;
        this.phase = "attack";

        this.playDeck = [];
        this.remainingCards = 0;
        this.kozyrCard = null;
        this.kozyr = null;

        this.attackStack = [];
        this.defenceStack = [];
        this.table = [this.attackStack, this.defenceStack];

        this.firstRound();
    }

    // Stan partii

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
        this.currentPlayerIndex = 0;
        this.phase = "attack";
        this.clearTable();
        this.firstRound();
    }

    getInfo() {
        const current = this.getCurrentPlayer();
        return {
            kozyr: this.kozyr,
            kozyrCard: this.kozyrCard,
            remainingCards: this.remainingCards,
            currentPlayerIndex: this.currentPlayerIndex,
            currentPlayer: current?.name ?? null,
            attackerIndex: this.attackerIndex,
            attacker: this.getAttacker()?.name ?? null,
            defenderIndex: this.defenderIndex,
            defender: this.getDefender()?.name ?? null,
            phase: this.phase,
            table: this.table,
            maxAttacks: MAX_ATTACKS,
            attackCount: this.attackStack.length,
            defenceCount: this.defenceStack.length,
            tableRanks: [...this.ranksOnTable()],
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

    // Stół

    updateTable() {
        this.table = [this.attackStack, this.defenceStack];
    }

    clearTable() {
        this.attackStack.length = 0;
        this.defenceStack.length = 0;
        this.updateTable();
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

    ranksOnTable() {
        const ranks = new Set();
        for (const card of this.attackStack) ranks.add(card.r);
        for (const card of this.defenceStack) ranks.add(card.r);
        return ranks;
    }

    rankAlreadyOnTable(rank) {
        return this.ranksOnTable().has(rank);
    }

    canThrowIn(card) {
        if (this.phase !== "throw") return false;
        if (this.currentPlayerIndex === this.defenderIndex) return false;
        if (this.hasOpenAttack() || !this.allDefended()) return false;
        if (this.attackStack.length === 0) return false;
        if (this.attackStack.length >= MAX_ATTACKS) return false;
        if (!card?.r || !this.rankAlreadyOnTable(card.r)) return false;
        return true;
    }

    afterAllDefended() {
        if (!this.allDefended()) return;
        if (this.attackStack.length >= MAX_ATTACKS) {
            this.phase = "defend";
            this.currentPlayerIndex = this.defenderIndex;
            return;
        }
        this.phase = "throw";
        this.currentPlayerIndex = this.attackerIndex;
    }

    canBeat(attack, defence) {
        return cardCanBeat(attack, defence, this.kozyr);
    }

    // Talia
    
    getKozyrFromDeck() {
        if (this.playDeck.length === 0) return;
        this.kozyrCard = this.playDeck[0];
        this.kozyr = this.kozyrCard.s;
    }

    shuffleAndDeal() {
        const deck = buildDeck();
        shuffleDeck(deck);
        this.playDeck = deck;
        this.remainingCards = deck.length;
        this.getKozyrFromDeck();
        this.dealHands();
    }

    drawFromDeck() {
        if (this.playDeck.length === 0) return null;
        if (this.playDeck.length === 1) this.kozyrCard = null;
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

    // Akcje

    /** Pierwsza karta bójki – dowolna z ręki atakującego. */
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
        this.updateTable();
        this.phase = "defend";
        this.currentPlayerIndex = this.defenderIndex;
        return true;
    }

    /** Kolejne ataki w bójce – ranga karty musi być już na stole. */
    throwIn(card) {
        if (!this.canThrowIn(card)) return false;

        const player = this.playerAt(this.currentPlayerIndex);
        const played = this.removeFromHand(player, card);
        if (!played) return false;

        this.attackStack.push(played);
        this.updateTable();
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
        this.updateTable();
        this.afterAllDefended();
        return true;
    }

    endDefense() {
        if (!this.allDefended()) return false;
        if (this.phase === "defend" && this.currentPlayerIndex !== this.defenderIndex) {
            return false;
        }

        const winner = this.defenderIndex;
        this.clearTable();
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
        this.clearTable();

        this.phase = "attack";
        this.currentPlayerIndex = this.nextPlayer(this.defenderIndex);
        this.attackerIndex = this.currentPlayerIndex;
        this.defenderIndex = this.nextPlayer(this.attackerIndex);
        return true;
    }
}