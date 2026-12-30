import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { createTestGame } from "../helpers/gameSetup.js";

describe("buildDrawOrder", () => {
    it("po obronionej rundzie broniący dobiera na końcu", () => {
        const game = createTestGame();
        game.defenderIndex = 1;
        for (const i of [0, 2, 1]) {
            game.recordContrib(i);
        }

        assert.deepEqual(game.buildDrawOrder(true), [0, 2, 1]);
    });

    it("po poddaniu broniący nie jest w kolejce dobierania", () => {
        const game = createTestGame();
        game.defenderIndex = 1;
        for (const i of [0, 2, 1]) {
            game.recordContrib(i);
        }

        assert.deepEqual(game.buildDrawOrder(false), [0, 2]);
    });
});