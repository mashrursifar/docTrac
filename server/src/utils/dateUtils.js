const DHAKA_TIME_ZONE = "Asia/Dhaka";

const getDhakaDateParts = (date = new Date()) => {
    const parts = new Intl.DateTimeFormat("en-CA", {
        timeZone: DHAKA_TIME_ZONE,
        year: "numeric",
        month: "2-digit",
        day: "2-digit",
    }).formatToParts(date);

    return Object.fromEntries(
        parts
            .filter(({ type }) => type !== "literal")
            .map(({ type, value }) => [type, Number(value)])
    );
};

const addCalendarDays = (dateParts, amount) => {
    const date = new Date(
        Date.UTC(dateParts.year, dateParts.month - 1, dateParts.day + amount)
    );

    return {
        year: date.getUTCFullYear(),
        month: date.getUTCMonth() + 1,
        day: date.getUTCDate(),
    };
};

const formatDateKey = ({ year, month, day }) =>
    `${year}-${String(month).padStart(2, "0")}-${String(day).padStart(2, "0")}`;

const formatMonthKey = ({ year, month }) =>
    `${year}-${String(month).padStart(2, "0")}`;

const getDhakaMidnightUtc = ({ year, month, day }) =>
    // Bangladesh uses UTC+06:00 year-round.
    new Date(Date.UTC(year, month - 1, day, -6));

const parseDhakaDate = (value, endOfDay = false) => {
    if (typeof value !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(value)) {
        return null;
    }

    const [year, month, day] = value.split("-").map(Number);
    const calendarDate = new Date(Date.UTC(year, month - 1, day));

    if (
        calendarDate.getUTCFullYear() !== year ||
        calendarDate.getUTCMonth() + 1 !== month ||
        calendarDate.getUTCDate() !== day
    ) {
        return null;
    }

    const start = getDhakaMidnightUtc({ year, month, day });
    return endOfDay
        ? new Date(getDhakaMidnightUtc(addCalendarDays({ year, month, day }, 1)).getTime() - 1)
        : start;
};

module.exports = {
    addCalendarDays,
    formatDateKey,
    formatMonthKey,
    getDhakaDateParts,
    getDhakaMidnightUtc,
    parseDhakaDate,
};
