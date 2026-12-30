import { SUITS, RANKS } from "./constants.js";

export function buildDeck() {
    return SUITS.flatMap((s) => RANKS.map((r) => ({ s, r })));
}

export function shuffleDeck(deck) {
    for (let i = deck.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [deck[i], deck[j]] = [deck[j], deck[i]];
    }
}