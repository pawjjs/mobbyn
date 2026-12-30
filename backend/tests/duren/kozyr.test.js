import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { createTestGame, card, setDeck, dealFromCurrentDeck } from "../helpers/gameSetup.js";
import { HAND_SIZE } from "../../game/constants.js";

describe("kozyr", () => {
    it("kozyra = karta na indeksie 0", () => {
        const game = createTestGame();
        const kozyrCard = card("kier", "7");
        const deck = [kozyrCard];
        for (let i = 0; i < 3 * HAND_SIZE; i++) {
            deck.push(card("trefl", "2"));
        }

        setDeck(game, deck);
        assert.equal(game.kozyr, "kier");
    });

    it("po rozdaniu kozyr się nie zmienia", () => {
        const game = createTestGame();
        const deck = [card("pik", "A")];
        for (let i = 0; i < 3 * HAND_SIZE; i++) {
            deck.push(card("karo", "6"));
        }
        setDeck(game, deck);
        dealFromCurrentDeck(game);

        assert.equal(game.kozyr, "pik");
        assert.equal(game.playDeck[0].s, "pik");
    });
});