import { expect, test } from "vitest";
import zhCN from "../../../locales/zh-CN.js";

const localeError = zhCN().localeError;

test("zh-CN locale - exact length constraint uses 恰好", () => {
  const message = localeError({
    code: "too_small",
    origin: "string",
    minimum: 5,
    inclusive: false,
    exact: true,
    path: [],
    input: "abc",
  } as any);
  expect(message).toContain("恰好 5");
});

test("zh-CN locale - inexact length constraint is unchanged", () => {
  const message = localeError({
    code: "too_small",
    origin: "string",
    minimum: 5,
    inclusive: true,
    path: [],
    input: "abc",
  } as any);
  expect(message).not.toContain("恰好");
  expect(message).toContain(">=5");
});

test("zh-CN locale - invalid_union reports expected discriminator values", () => {
  const message = localeError({
    code: "invalid_union",
    options: ["a", "b"],
    path: [],
    input: { kind: "c" },
  } as any);
  expect(message).toBe("无效的判别值。期望 'a' | 'b'");
});

test("zh-CN locale - invalid_union with multiple matches", () => {
  const message = localeError({
    code: "invalid_union",
    inclusive: false,
    path: [],
    input: { kind: "c" },
  } as any);
  expect(message).toBe("无效输入：匹配了多个选项");
});
