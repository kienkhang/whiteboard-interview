import { describe, test, expect } from "vitest";
import { mostWordsFound } from "~/utils/word";

const sentences = [
  "alice and bob love leetcode",
  "i think so too",
  "this is great thanks very much",
];

describe("regular case", function () {
  test("normal", () => {
    expect(mostWordsFound(sentences)).toEqual(6);
  });

  test("extra 1: null", () => {
    const sentences = [null];
    expect(mostWordsFound(sentences)).toEqual(0);
  });

  test("extra 2: trailing space", () => {
    const sentences = ["alice and bob love leetcode "];
    expect(mostWordsFound(sentences)).toEqual(5);
  });

  test("extra 3: leading space", () => {
    const sentences = [" alice and bob love leetcode"];
    expect(mostWordsFound(sentences)).toEqual(5);
  });

  test("extra 4: double space", () => {
    const sentences = ["alice  and bob love leetcode"];
    expect(mostWordsFound(sentences)).toEqual(5);
  });
});
