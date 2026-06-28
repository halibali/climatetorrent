import { describe, expect, it } from "vitest";
import { getDictionary, supportedLocales } from "../../i18n";

describe("localization", () => {
  it("loads English by default and falls back for unknown locales", () => {
    expect(supportedLocales).toContain("en");
    expect(getDictionary("en").nav.ideas).toBe("Ideas");
    expect(getDictionary("zz").nav.ideas).toBe("Ideas");
  });
});
