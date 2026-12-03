import { RANKS } from "./constants.js";

export function rankValue(rank) {
    return RANKS.indexOf(rank);
}

export function isKozyr(card, kozyrS) {
    return card?.s === kozyrS;
}

export function canBeat(attack, defence, kozyrSuit) {
    if (!attack || !defence) return false;

    if (!isKozyr(attack, kozyrSuit) && isKozyr(defence, kozyrSuit)) return true;
    if (attack.s === defence.s) {
        return rankValue(attack.r) < rankValue(defence.r);
    }
    return false;
}