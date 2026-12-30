import Duren, { createDuren } from "../../game/DurenLogic.js";
import { HAND_SIZE } from "../../game/constants.js";

export const card = (s, r) => ({ s, r });

export function createTestGame() {
    return createDuren();
}

export function setHands(game, handsByPlayerIndex) {
    for (const [index, cards] of handsByPlayerIndex.entries()) {
        const player = game.players[index];
        if (!player) throw new Error(`Brak gracza o indeksie ${index}`);
        player.hand = cards.map((c) => ({ ...c }));
    }
}

export function setDeck(game, cardsBottomToTop) {
    game.match.deck.playDeck = cardsBottomToTop.map((c) => ({ ...c }));
    game.remainingCards = game.playDeck.length;
    game.getKozyrFromDeck();
}

export function dealFromCurrentDeck(game) {
    for (let i = 0; i < HAND_SIZE; i++) {
        for (const player of game.players) {
            const drawn = game.drawFromDeck();
            if (drawn) player.hand.push(drawn);
        }
    }
    game.remainingCards = game.playDeck.length;
}

export function totalCardsInPlay(game) {
    const inHands = game.players.reduce((n, p) => n + p.hand.length, 0);
    return inHands + game.playDeck.length;
}

export { Duren, createDuren, HAND_SIZE };