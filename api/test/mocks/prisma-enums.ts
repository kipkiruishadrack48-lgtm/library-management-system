export const Role = {
  PATRON: 'PATRON',
  LIBRARIAN: 'LIBRARIAN',
} as const;

export const BorrowStatus = {
  REQUESTED: 'REQUESTED',
  APPROVED: 'APPROVED',
  BORROWED: 'BORROWED',
  RETURNED: 'RETURNED',
  OVERDUE: 'OVERDUE',
  CANCELLED: 'CANCELLED',
} as const;

export const BookingStatus = {
  CONFIRMED: 'CONFIRMED',
  CANCELLED: 'CANCELLED',
} as const;
