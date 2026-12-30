import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { createTestGame, card, setHands, setDeck } from "../helpers/gameSetup.js";

describe("surrenderDefense", () => {
    it("bierze karty ze stołu do ręki broniącego", () => {
        const game = createTestGame();
        game.phase = "defend";
        game.attackerIndex = 0;
        game.defenderIndex = 1;
        game.currentPlayerIndex = 1;
        game.kozyr = "pik";
        const onTable = card("kier", "7");
        game.attackStack.push(onTable);
        game.defenceStack.push(null);
        setHands(game, [[], [card("karo", "2")], []]);
        setDeck(game, [card("pik", "A")]);

        const handBefore = game.players[1].hand.length;
        assert.equal(game.surrenderDefense(), true);
        assert.equal(game.players[1].hand.length, handBefore + 1);
        assert.ok(game.players[1].hand.some((c) => c.s === "kier" && c.r === "7"));
        assert.equal(game.attackStack.length, 0);
    });
});