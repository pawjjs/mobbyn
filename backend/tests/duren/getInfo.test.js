import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { createTestGame, card, setHands, setDeck } from "../helpers/gameSetup.js";

describe("getInfo", () => {
    it("formatuje playDeck i zwraca duren po gameover", () => {
        const game = createTestGame();
        setDeck(game, [card("trefl", "7"), card("karo", "A")]);
        const info = game.getInfo();

        assert.equal(info.playDeck, "trefl 7, karo A");

        setHands(game, [[card("karo", "8")], [], []]);
        game.playDeck.length = 0;
        game.remainingCards = 0;
        game.finishRound(true, game.players[0]);

        const over = game.getInfo();
        assert.equal(over.phase, "gameover");
        assert.equal(over.duren, "A");
    });
});
