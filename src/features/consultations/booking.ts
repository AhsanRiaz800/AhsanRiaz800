export type Booking = {
  doctorId: string;
  slotIso: string;
  status: 'confirmed' | 'cancelled' | 'queued';
};

/**
 * Keeps booking validation independent from the UI and API transport. The same
 * rules run while offline (where the resulting booking is queued) and online.
 */
export function validateBooking(
  candidate: Pick<Booking, 'doctorId' | 'slotIso'>,
  existing: Booking[],
  now = new Date(),
): string | null {
  const slot = new Date(candidate.slotIso);
  if (Number.isNaN(slot.getTime())) {
    return 'This appointment time is invalid.';
  }
  if (slot <= now) {
    return 'This appointment time has already passed.';
  }

  const duplicate = existing.some(
    booking =>
      booking.status !== 'cancelled' &&
      booking.doctorId === candidate.doctorId &&
      booking.slotIso === candidate.slotIso,
  );
  return duplicate
    ? 'This time was just booked. Please choose another slot.'
    : null;
}

export function cancelBooking(booking: Booking): Booking {
  return {...booking, status: 'cancelled'};
}
