import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { createTestGame, card, setHands, setDeck } from "../helpers/gameSetup.js";

function defendBeforePass(game) {
    game.phase = "attack";
    game.attackerIndex = 0;
    game.currentPlayerIndex = 0;
    game.kozyr = "trefl";
    setDeck(game, [card("trefl", "A"), card("kier", "3")]);
    const opening = card("karo", "8");
    setHands(game, [
        [opening, card("pik", "3")],
        [card("karo", "8"), card("pik", "2")],
        [card("kier", "5"), card("trefl", "4")],
    ]);
    assert.equal(game.attack(opening), true);
    assert.equal(game.defenderIndex, 1);
    assert.equal(game.currentPlayerIndex, 1);
}

describe("passAttack", () => {
    it("przesuwa atak na następnego gracza", () => {
        const game = createTestGame();
        defendBeforePass(game);
        const attackerBefore = game.attackerIndex;

        assert.equal(game.passAttack(card("karo", "8")), true);
        assert.equal(game.attackerIndex, attackerBefore);
        assert.equal(game.defenderIndex, 2);
        assert.equal(game.currentPlayerIndex, 2);
        assert.equal(game.attackStack.length, 2);
    });

    it("blokuje przesunięcie po rozpoczętej obronie", () => {
        const game = createTestGame();
        defendBeforePass(game);
        game.players[1].hand.push(card("karo", "9"));
        assert.equal(game.defend(card("karo", "9"), 0), true);

        assert.equal(game.passAttack(card("karo", "8")), false);
    });

    it("odrzuca gdy nie tura obrońcy", () => {
        const game = createTestGame();
        defendBeforePass(game);
        game.currentPlayerIndex = 0;

        assert.equal(game.passAttack(card("karo", "8")), false);
    });
});