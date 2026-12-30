import { describe, it } from "node:test";
import assert from "node:assert/strict";
import {
    createTestGame,
    card,
    setDeck,
    dealFromCurrentDeck,
    totalCardsInPlay,
    HAND_SIZE,
} from "../helpers/gameSetup.js";

describe("rozdanie", () => {
    it(`każdy gracz ma ${HAND_SIZE} kart po rozdaniu`, () => {
        const game = createTestGame();
        const deck = [card("kier", "A")];
        for (let i = 0; i < 3 * HAND_SIZE; i++) {
            deck.push(card("trefl", "5"));
        }
        setDeck(game, deck);
        dealFromCurrentDeck(game);

        for (const player of game.players) {
            assert.equal(player.hand.length, HAND_SIZE);
        }
    });

    it("rozdanie nie gubi kart", () => {
        const game = createTestGame(["A", "B"]);
        const stock = [card("pik", "2"), card("pik", "3"), card("karo", "4"), card("karo", "5")];
        setDeck(game, stock);
        const before = totalCardsInPlay(game);
        dealFromCurrentDeck(game);
        assert.equal(totalCardsInPlay(game), before);
    });
});