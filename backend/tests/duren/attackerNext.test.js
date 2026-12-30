import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { createTestGame, card, setHands, setDeck } from "../helpers/gameSetup.js";

describe("attackerIndexAfterRound", () => {
    it("pomija gracza ktory skończył", () => {
        const game = createTestGame();
        const a = game.players[0];
        const b = game.players[1];
        const c = game.players[2];
        const ringBefore = [a, b, c];
        game.playersLeft = [a, c];
        setHands(game, [[card("karo", "8")], [], [card("pik", "9")]]);

        const next = game.attackerIndexAfterRound(b, ringBefore);

        assert.equal(next, 1);
        assert.equal(game.playerAt(next), c);
    });
});

describe("nextAttacker", () => {
    it("po udanej obronie atakuje obrońca", () => {
        const game = createTestGame();
        setDeck(game, [card("trefl", "A")]);
        game.phase = "defend";
        game.attackerIndex = 0;
        game.defenderIndex = 1;
        game.currentPlayerIndex = 1;
        game.kozyr = "trefl";
        game.attackStack.push(card("karo", "8"));
        game.defenceStack.push(card("karo", "10"));
        setHands(game, [
            [card("pik", "2")],
            [card("kier", "3")],
            [card("karo", "4")],
        ]);

        game.endDefense();

        assert.equal(game.phase, "attack");
        assert.equal(game.attackerIndex, 1);
        assert.equal(game.defenderIndex, 2);
    });

    it("po poddaniu atakuje gracz za obrońcą", () => {
        const game = createTestGame();
        setDeck(game, [card("trefl", "A")]);
        game.phase = "defend";
        game.attackerIndex = 0;
        game.defenderIndex = 1;
        game.currentPlayerIndex = 1;
        game.kozyr = "pik";
        game.attackStack.push(card("kier", "7"));
        game.defenceStack.push(null);
        setHands(game, [[card("karo", "2")], [card("trefl", "3")], [card("karo", "4")]]);

        game.surrenderDefense();

        assert.equal(game.phase, "attack");
        assert.equal(game.attackerIndex, 2);
        assert.equal(game.defenderIndex, 0);
    });
});
