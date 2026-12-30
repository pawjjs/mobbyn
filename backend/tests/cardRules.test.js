import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { canBeat } from "../game/cardRules.js";

const card = (s, r) => ({ s, r });

describe("canBeat", () => {
    it("ten sama kolor: wyższa figura bije niższą", () => {
        assert.equal(canBeat(card("kier", "7"), card("kier", "9"), "pik"), true);
        assert.equal(canBeat(card("kier", "9"), card("kier", "7"), "pik"), false);
    });

    it("inny kolor bez kozyra: nie bije", () => {
        assert.equal(canBeat(card("kier", "A"), card("trefl", "2"), "pik"), false);
    });

    it("kozyr atakuje: obrona kozyrem bije", () => {
        assert.equal(canBeat(card("kier", "A"), card("pik", "2"), "pik"), true);
    });

    it("oba kozyr: wyższa kozyr broni", () => {
        assert.equal(canBeat(card("pik", "8"), card("pik", "Q"), "pik"), true);
        assert.equal(canBeat(card("pik", "8"), card("pik", "7"), "pik"), false);
    });
});