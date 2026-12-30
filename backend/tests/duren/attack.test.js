import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { createTestGame, card, setHands } from "../helpers/gameSetup.js";

describe("attack", () => {
    it("atak przechodzi w fazę obrony i kładzie kartę na stole", () => {
        const game = createTestGame();
        game.attackerIndex = 0;
        game.defenderIndex = 1;
        game.currentPlayerIndex = 0;
        game.phase = "attack";

        const attackCard = card("kier", "9");
        setHands(game, [[attackCard, card("kier", "2")], [card("trefl", "5")], []]);

        assert.equal(game.attack(attackCard), true);
        assert.equal(game.phase, "defend");
        assert.equal(game.currentPlayerIndex, 1);
        assert.deepEqual(game.attackStack, [attackCard]);
        assert.equal(game.players[0].hand.length, 1);
    });

    it("odrzuca atak gdy nie ta faza lub nie ten gracz", () => {
        const game = createTestGame();
        game.attackerIndex = 0;
        game.defenderIndex = 1;
        game.currentPlayerIndex = 1;
        game.phase = "attack";
        setHands(game, [[card("kier", "9")], [card("trefl", "5")], []]);

        assert.equal(game.attack(card("kier", "9")), false);
    });
});