import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { createTestGame, card, setHands, setDeck } from "../helpers/gameSetup.js";

describe("gameover", () => {
    it("PlayersStillInGame nie wlicza graczy którzy skończyli", () => {
        const game = createTestGame();
        setDeck(game, []);
        setHands(game, [
            [card("karo", "8")],
            [],
            [card("pik", "2")],
        ]);

        game.PlayersStillInGame();

        assert.equal(game.playersLeft.length, 2);
        assert.ok(game.playersLeft.includes(game.players[0]));
        assert.ok(game.playersLeft.includes(game.players[2]));
    });

    it("=kończy partię gdy zostaje jeden gracz z kartami", () => {
        const game = createTestGame();
        setDeck(game, []);
        setHands(game, [[card("karo", "8")], [], []]);

        assert.equal(game.finishRound(true, game.players[0]), true);
        assert.equal(game.phase, "gameover");
        assert.equal(game.playersLeft.length, 1);
        assert.equal(game.playersLeft[0].name, "A");
    });

    it("po ataku przy pustej talii kończy grę gdy tylko jeden gracz ma karty", () => {
        const game = createTestGame();
        setDeck(game, []);
        game.phase = "attack";
        game.attackerIndex = 0;
        game.currentPlayerIndex = 0;
        game.kozyr = "trefl";
        const opening = card("karo", "8");
        setHands(game, [[opening], [card("pik", "2")], []]);

        assert.equal(game.attack(opening), true);
        assert.equal(game.phase, "gameover");
        assert.equal(game.playersLeft.length, 1);
        assert.equal(game.playersLeft[0].name, "B");
    });
});
