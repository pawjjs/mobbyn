import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { buildDeck, shuffleDeck } from "../game/deck.js";
import { SUITS, RANKS } from "../game/constants.js";

describe("buildDeck", () => {
    it("tworzy całą talię", () => {
        const deck = buildDeck();
        assert.equal(deck.length, SUITS.length * RANKS.length);
    });

    it("każda karta występuje tylko raz", () => {
        const deck = buildDeck();
        const cards = deck.map((c) => `${c.s}:${c.r}`);
        assert.equal(new Set(cards).size, cards.length);
        for (const s of SUITS) {
            for (const r of RANKS) {
                assert.ok(cards.includes(`${s}:${r}`));
            }
        }
    });
});

describe("shuffleDeck", () => {
    it("są wszystkie karty po tasowaniu", () => {
        const deck = buildDeck();
        const before = deck.map((c) => `${c.s}:${c.r}`).sort().join(",");
        shuffleDeck(deck);
        const after = deck.map((c) => `${c.s}:${c.r}`).sort().join(",");
        assert.equal(before, after);
    });
});