import { calculateFine } from './fine-calculator';

describe('calculateFine', () => {
  it('returns zero when a book is returned on time', () => {
    const dueDate = new Date('2026-12-01T00:00:00Z');
    const returnDate = new Date('2026-12-01T00:00:00Z');

    expect(calculateFine(dueDate, returnDate)).toBe(0);
  });

  it('calculates a fine for a late return', () => {
    const dueDate = new Date('2026-12-01T00:00:00Z');
    const returnDate = new Date('2026-12-04T00:00:00Z');

    expect(calculateFine(dueDate, returnDate)).toBe(30);
  });
});