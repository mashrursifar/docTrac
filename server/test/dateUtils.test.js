const test = require("node:test");
const assert = require("node:assert/strict");
const {
    addCalendarDays,
    formatDateKey,
    parseDhakaDate,
} = require("../src/utils/dateUtils");

test("Dhaka date filters include the complete local calendar day", () => {
    assert.equal(
        parseDhakaDate("2026-12-10").toISOString(),
        "2026-12-09T18:00:00.000Z"
    );
    assert.equal(
        parseDhakaDate("2026-12-10", true).toISOString(),
        "2026-12-10T17:59:59.999Z"
    );
});

test("invalid calendar dates are rejected", () => {
    assert.equal(parseDhakaDate("2026-02-30"), null);
    assert.equal(parseDhakaDate("2026-2-03"), null);
    assert.equal(parseDhakaDate(undefined), null);
});

test("calendar day arithmetic crosses month and year boundaries", () => {
    assert.equal(
        formatDateKey(addCalendarDays({ year: 2027, month: 1, day: 1 }, -1)),
        "2026-12-31"
    );
});
