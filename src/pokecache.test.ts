import { Cache } from "./pokecache.js";
import { test, expect } from "vitest";

test.concurrent.each([
  {
    key: "https://example.com",
    val: "testdata",
    interval: 500, // 1/2 second
  },
  {
    key: "https://example.com/path",
    val: "moretestdata",
    interval: 1000, // 1 second
  },
])("Test Caching $interval ms", async ({ key, val, interval }) => {
  const cache = new Cache(interval);

  cache.add(key, val);
  const cached = cache.get(key);
  expect(cached).toBe(val);

  await new Promise((resolve) => setTimeout(resolve, interval * 2));
  const reaped = cache.get(key);
  expect(reaped).toBe(undefined);

  cache.stopReapLoop();
});

test("Cache miss returns undefined", () => {
  const cache = new Cache(5000);
  const result = cache.get("https://example.com/missing");
  expect(result).toBe(undefined);
  cache.stopReapLoop();
});

test("Cache stores multiple keys independently", () => {
  const cache = new Cache(5000);
  cache.add("https://example.com/a", "valueA");
  cache.add("https://example.com/b", "valueB");
  expect(cache.get("https://example.com/a")).toBe("valueA");
  expect(cache.get("https://example.com/b")).toBe("valueB");
  cache.stopReapLoop();
});

test("Cache overwrites existing key", () => {
  const cache = new Cache(5000);
  cache.add("https://example.com", "original");
  cache.add("https://example.com", "updated");
  expect(cache.get("https://example.com")).toBe("updated");
  cache.stopReapLoop();
});

test.concurrent.each([
  { key: "https://example.com/early", val: "data", interval: 500 },
])("Entry still present before expiry $interval ms", async ({ key, val, interval }) => {
  const cache = new Cache(interval);
  cache.add(key, val);

  await new Promise((resolve) => setTimeout(resolve, interval / 2));
  expect(cache.get(key)).toBe(val);

  cache.stopReapLoop();
});