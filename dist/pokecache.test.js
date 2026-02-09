import { describe, expect, test, vi, afterEach } from "vitest";
import { Cache } from "./pokecache";
afterEach(() => {
    vi.useRealTimers();
});
describe("Cache", () => {
    test("add/get returns the cached value", () => {
        const cache = new Cache(10_000);
        cache.stopReapLoop();
        cache.add("key", { a: 1 });
        const val = cache.get("key");
        expect(val).toEqual({ a: 1 });
    });
    test("reap loop removes old entries after interval", async () => {
        vi.useFakeTimers();
        const cache = new Cache(20);
        cache.add("old", "value");
        // حرّك الوقت ليتجاوز أول tick للـ setInterval
        vi.advanceTimersByTime(25);
        // دع vitest ينفّذ أي callbacks مجدولة
        await vi.runOnlyPendingTimersAsync();
        const val = cache.get("old");
        cache.stopReapLoop();
        expect(val).toBeUndefined();
    });
});
