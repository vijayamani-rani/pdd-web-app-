import test from "node:test";
import assert from "node:assert/strict";
import { createIslSignLibrary, ISL_CATEGORIES } from "../app/data/isl-signs.mjs";

test("ISL_CATEGORIES is a non-empty array of valid category names", () => {
  assert.ok(Array.isArray(ISL_CATEGORIES));
  assert.ok(ISL_CATEGORIES.length > 10);
  assert.ok(ISL_CATEGORIES.includes("Greetings"));
  assert.ok(ISL_CATEGORIES.includes("Emergency"));
  assert.ok(ISL_CATEGORIES.includes("Alphabet"));
  assert.ok(ISL_CATEGORIES.includes("Numbers"));
});

test("createIslSignLibrary returns structured ISL signs", () => {
  const signs = createIslSignLibrary();
  assert.ok(Array.isArray(signs));
  assert.equal(signs.length, 50);

  const helloSign = signs.find((s) => s.name === "Hello");
  assert.ok(helloSign);
  assert.equal(helloSign.category, "Greetings");
  assert.equal(helloSign.difficulty, "Beginner");
  assert.equal(helloSign.language, "Indian Sign Language (ISL)");
  assert.ok(Array.isArray(helloSign.keywords));
  assert.ok(helloSign.keywords.includes("hello"));
  assert.ok(helloSign.keywords.includes("greetings"));
  assert.ok(helloSign.videoDemonstration.url.includes("youtube.com"));
  assert.ok(Array.isArray(helloSign.relatedSignIds));
});

test("All signs pass schema requirements", () => {
  const signs = createIslSignLibrary();
  const validDifficulties = new Set(["Beginner", "Intermediate", "Advanced"]);

  for (const sign of signs) {
    assert.ok(sign.id, `Sign missing id`);
    assert.ok(sign.signId, `Sign missing signId`);
    assert.ok(sign.name, `Sign missing name`);
    assert.ok(sign.category, `Sign missing category`);
    assert.ok(sign.description, `Sign missing description`);
    assert.ok(sign.meaning, `Sign missing meaning`);
    assert.ok(validDifficulties.has(sign.difficulty), `Invalid difficulty ${sign.difficulty}`);
    assert.equal(sign.language, "Indian Sign Language (ISL)");
    assert.ok(sign.exampleSentence, `Sign missing exampleSentence`);
    assert.ok(sign.imagePreview.url, `Sign missing imagePreview url`);
    assert.ok(Array.isArray(sign.relatedSignIds), `relatedSignIds should be array`);
  }
});
