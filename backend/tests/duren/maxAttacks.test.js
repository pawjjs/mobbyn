import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { createTestGame, card, setHands } from "../helpers/gameSetup.js";
import { MAX_ATTACKS } from "../../game/constants.js";

describe("maxAttackCardsOnTable", () => {
    it(`ogranicza liczbę ataków`, () => {
        const game = createTestGame();
        game.defenderIndex = 1;
        game.phase = "defend";

        setHands(game, [
            [card("kier", "6")],
            [card("trefl", "7"), card("trefl", "8")],
            [],
        ]);

        assert.equal(game.maxAttackCardsOnTable(), 2);

        setHands(game, [
            [card("kier", "6")],
            new Array(MAX_ATTACKS + 2).fill(card("trefl", "7")),
            [],
        ]);
        assert.equal(game.maxAttackCardsOnTable(), MAX_ATTACKS);
    });
});