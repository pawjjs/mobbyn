import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { createTestGame, card, setHands, setDeck } from "../helpers/gameSetup.js";

describe("endDefense", () => {
    it("po obronionej rundzie czyści stół i wraca do fazy ataku", () => {
        const game = createTestGame();
        game.phase = "defend";
        game.attackerIndex = 0;
        game.defenderIndex = 1;
        game.currentPlayerIndex = 1;
        game.kozyr = "trefl";
        game.attackStack.push(card("karo", "8"));
        game.defenceStack.push(card("karo", "10"));
        setHands(game, [[card("pik", "2")], [card("kier", "3")], [card("karo", "4")]]);
        setDeck(game, [card("trefl", "A"), card("karo", "5"), card("karo", "6")]);

        assert.equal(game.endDefense(), true);
        assert.equal(game.phase, "attack");
        assert.equal(game.attackStack.length, 0);
        assert.equal(game.defenceStack.length, 0);
    });

    it("kończy obronę gdy wszystko ofbite", () => {
        const game = createTestGame();
        game.phase = "defend";
        game.attackerIndex = 0;
        game.defenderIndex = 1;
        game.currentPlayerIndex = 2;
        game.kozyr = "trefl";
        game.attackStack.push(card("karo", "8"));
        game.defenceStack.push(card("karo", "10"));
        setHands(game, [[card("pik", "2")], [card("kier", "3")], [card("karo", "4")]]);
        setDeck(game, [card("trefl", "A")]);

        assert.equal(game.endDefense(), true);
        assert.equal(game.phase, "attack");
    });
});