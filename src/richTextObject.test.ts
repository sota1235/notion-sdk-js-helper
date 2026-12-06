import { describe, expect, test } from "vitest";
import type { MentionForRequest } from "./customTypes.js";
import { equation, mention, richText } from "./richTextObject.js";

describe("richTextObject", () => {
  describe("richText", () => {
    test("default", () => {
      expect(richText("test")).toMatchSnapshot();
    });

    test("with annotation and link", () => {
      expect(
        richText("test", { bold: true }, "https://example.com"),
      ).toMatchSnapshot();
    });
  });

  describe("mention", () => {
    test.each<MentionForRequest>([
      { user: { id: "user-id" } },
      { date: { start: "2026-12-06" } },
      { page: { id: "page-id" } },
      { database: { id: "database-id" } },
      { template_mention: { template_mention_date: "today" } },
      { custom_emoji: { id: "custom-emoji-id" } },
    ])("target", (target) => {
      expect(mention(target)).toMatchSnapshot();
    });

    test("with annotation", () => {
      expect(
        mention({ page: { id: "page-id" } }, { italic: true }),
      ).toMatchSnapshot();
    });
  });

  describe("equation", () => {
    test("default", () => {
      expect(equation("e = mc^2")).toMatchSnapshot();
    });

    test("with annotation", () => {
      expect(equation("e = mc^2", { color: "red" })).toMatchSnapshot();
    });
  });
});
