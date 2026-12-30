import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { createTestGame, card, setHands } from "../helpers/gameSetup.js";

function defendPhaseOneAttack(game) {
    game.phase = "defend";
    game.attackerIndex = 0;
    game.defenderIndex = 1;
    game.currentPlayerIndex = 1;
    game.kozyr = "pik";
    game.attackStack.push(card("kier", "7"));
    game.defenceStack.push(null);
}

describe("defend", () => {
    it("obrona bije kartę na stole", () => {
        const game = createTestGame();
        defendPhaseOneAttack(game);
        const beat = card("kier", "9");
        setHands(game, [[card("trefl", "2")], [beat, card("karo", "3")], []]);

        assert.equal(game.defend(beat, 0), true);
        assert.equal(game.defenceStack[0].r, "9");
        assert.equal(game.players[1].hand.length, 1);
    });

    it("zwraca kart do ręki gdy nie bije", () => {
        const game = createTestGame();
        defendPhaseOneAttack(game);
        const tooWeak = card("kier", "5");
        setHands(game, [[], [tooWeak], []]);

        assert.equal(game.defend(tooWeak, 0), false);
        assert.equal(game.defenceStack[0], null);
        assert.deepEqual(game.players[1].hand[0], tooWeak);
    });

    it("można skończyć obronę gdy cały stół pobity", () => {
        const game = createTestGame();
        defendPhaseOneAttack(game);
        const beat = card("kier", "J");
        setHands(game, [[], [beat], []]);
        game.defend(beat, 0);

        assert.equal(game.allDefended(), true);
        assert.equal(game.getInfo().canEndDefense, true);
    });
});