import { RANKS } from "./constants.js";

export function rankValue(rank) {
    return RANKS.indexOf(rank);
}

export function isTrump(card, trumpSuit) {
    return card?.s === trumpSuit;
}

/** Czy `defence` bije `attack` przy danym kolorze kozra. */
export function canBeat(attack, defence, trumpSuit) {
    if (!attack || !defence) return false;

    const attackIsTrump = isTrump(attack, trumpSuit);
    const defenceIsTrump = isTrump(defence, trumpSuit);

    if (!attackIsTrump && defenceIsTrump) return true;
    if (attack.s === defence.s) {
        return rankValue(attack.r) < rankValue(defence.r);
    }
    return false;
}