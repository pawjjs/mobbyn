import { SUITS, RANKS } from "./constants.js";

export function buildDeck() {
    return SUITS.flatMap((s) => RANKS.map((r) => ({ s, r })));
}

export function shuffleDeck(_deck) {
    for (let i = 0; i < _deck.length - 1; i++) {
        const j = Math.floor(Math.random() * 52);
        const tmp = _deck[i];
        _deck[i] = _deck[j];
        _deck[j] = tmp;
    }
}