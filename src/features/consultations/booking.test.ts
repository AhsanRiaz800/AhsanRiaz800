import {cancelBooking, validateBooking} from './booking';
import {describe, expect, it} from '@jest/globals';

const now = new Date('2026-08-29T10:00:00.000Z');

describe('booking rules', () => {
  it('rejects expired slots', () => {
    expect(
      validateBooking(
        {doctorId: 'd1', slotIso: '2026-08-29T09:30:00.000Z'},
        [],
        now,
      ),
    ).toMatch(/passed/);
  });

  it('prevents active double bookings but allows a cancelled slot', () => {
    const slot = '2026-08-30T10:30:00.000Z';
    expect(
      validateBooking(
        {doctorId: 'd1', slotIso: slot},
        [{doctorId: 'd1', slotIso: slot, status: 'confirmed'}],
        now,
      ),
    ).toMatch(/just booked/);
    expect(
      validateBooking(
        {doctorId: 'd1', slotIso: slot},
        [{doctorId: 'd1', slotIso: slot, status: 'cancelled'}],
        now,
      ),
    ).toBeNull();
  });

  it('marks a booking as cancelled without mutating the original', () => {
    const booking = {
      doctorId: 'd1',
      slotIso: '2026-08-30T10:30:00.000Z',
      status: 'confirmed' as const,
    };
    expect(cancelBooking(booking)).toEqual({...booking, status: 'cancelled'});
    expect(booking.status).toBe('confirmed');
  });
});
