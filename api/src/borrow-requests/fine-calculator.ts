
export function calculateFine(
  dueDate: Date,
  returnDate: Date,
  ratePerDay: number = 10,
): number {
  const dueDay = Date.UTC(
    dueDate.getUTCFullYear(),
    dueDate.getUTCMonth(),
    dueDate.getUTCDate(),
  );

  const returnedDay = Date.UTC(
    returnDate.getUTCFullYear(),
    returnDate.getUTCMonth(),
    returnDate.getUTCDate(),
  );

  const millisecondsPerDay = 1000 * 60 * 60 * 24;

  const daysLate = Math.max(
    0,
    Math.floor(
      (returnedDay - dueDay) / millisecondsPerDay,
    ),
  );

  return daysLate * ratePerDay;
}
