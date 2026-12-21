import { expect, test } from "vitest";
import zhTW from "../../../locales/zh-TW.js";

const localeError = zhTW().localeError;

test("zh-TW locale - exact length constraint uses 剛好", () => {
  const message = localeError({
    code: "too_small",
    origin: "string",
    minimum: 5,
    inclusive: false,
    exact: true,
    path: [],
    input: "abc",
  } as any);
  expect(message).toContain("剛好 5");
});

test("zh-TW locale - invalid_union reports expected discriminator values", () => {
  const message = localeError({
    code: "invalid_union",
    options: ["a", "b"],
    path: [],
    input: { kind: "c" },
  } as any);
  expect(message).toBe("無效的判別值。預期 'a' | 'b'");
});

test("zh-TW locale - invalid_union with multiple matches", () => {
  const message = localeError({
    code: "invalid_union",
    inclusive: false,
    path: [],
    input: { kind: "c" },
  } as any);
  expect(message).toBe("無效的輸入值：多個選項符合");
});

test("zh-TW locale - emoji format is translated", () => {
  const message = localeError({
    code: "invalid_format",
    format: "emoji",
    path: [],
    input: "abc",
  } as any);
  expect(message).toContain("表情符號");
});

test("zh-TW locale - type name translations in invalid_type", () => {
  const message = localeError({
    code: "invalid_type",
    expected: "array",
    input: {},
    path: [],
  } as any);
  expect(message).toContain("陣列");
});
