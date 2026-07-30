import {describe, expect, it} from "vitest";
import {routing} from "../src/i18n/routing";

describe("locale routing", () => {
  it("supports English and Urdu", () => {
    expect(routing.locales).toEqual(["en", "ur"]);
  });

  it("uses English by default", () => {
    expect(routing.defaultLocale).toBe("en");
  });
});
