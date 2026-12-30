import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { createTestGame, card, setHands, setDeck } from "../helpers/gameSetup.js";

function defendPhaseWithAttack(game, attack = card("karo", "8")) {
    game.phase = "attack";
    game.attackerIndex = 0;
    game.defenderIndex = 1;
    game.currentPlayerIndex = 0;
    game.kozyr = "trefl";
    setDeck(game, [card("trefl", "A")]);
    setHands(game, [
        [attack, card("pik", "2")],
        [card("kier", "5"), card("kier", "6")],
        [card("karo", "8"), card("trefl", "3")],
    ]);
    assert.equal(game.attack(attack), true);
}

describe("throwIn", () => {
    it("dorzuca kartę tej samej rangi co na stole", () => {
        const game = createTestGame();
        defendPhaseWithAttack(game);

        const thrown = card("karo", "8");
        assert.equal(game.throwIn(thrown, 2), true);
        assert.equal(game.attackStack.length, 2);
        assert.equal(game.attackStack[1].r, "8");
        assert.equal(game.players[2].hand.length, 1);
    });

    it("obrońca nie może dorzucać", () => {
        const game = createTestGame();
        defendPhaseWithAttack(game);

        assert.equal(game.canThrowIn(card("karo", "8"), 1), false);
        assert.equal(game.throwIn(card("karo", "8"), 1), false);
    });

    it("odrzuca rangę spoza stołu", () => {
        const game = createTestGame();
        defendPhaseWithAttack(game);

        assert.equal(game.canThrowIn(card("karo", "K"), 2), false);
        assert.equal(game.throwIn(card("karo", "K"), 2), false);
    });

    it("limit ataków wg ręki obrońcy", () => {
        const game = createTestGame();
        defendPhaseWithAttack(game, card("karo", "7"));
        game.players[1].hand = [card("kier", "2")];

        assert.equal(game.maxAttackCardsOnTable(), 1);
        assert.equal(game.throwIn(card("karo", "7"), 2), false);
    });
});