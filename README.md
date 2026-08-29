# Amrutam — Ayurvedic Super App

An offline-first React Native product prototype covering consultations, commerce, and a personal health timeline. The visual experience is deliberately calm and content-led; the engineering seams are designed for a production backend.

## Run

```bash
npm install
npm test
npm run android
# or: npm run ios
```

## Product areas

- **Consult:** searchable practitioner catalogue, detail view, availability selection, confirmation and cancellation. Booking validation rejects expired, malformed, and already-active slots.
- **Shop:** searchable catalogue, category affordances, add-to-bag interaction, and quantity badge.
- **Records:** searchable chronological health timeline for reports, consultations, and allergies with record metadata and attachment indicators.

## Folder structure

```
App.tsx                         composition root and presentation shell
src/data/fixtures.ts            replaceable mock-data adapter
src/types.ts                    shared domain types
src/features/consultations/     UI-independent booking domain rules + tests
```

In a fuller rollout, each feature owns `api`, `model`, `screens`, and `components` directories. Shared design tokens, navigation, network/cache adapters, telemetry, and state providers live under `src/core`. This intentionally small submission keeps the executable prototype easy to review while demonstrating the most failure-sensitive rule separately from UI.

## Architecture and state

The app uses local React state for the interactive demo and immutable state updates for the cart. Derived catalogues are memoized with `useMemo`, so a search only recomputes when the query changes. Business rules stay in a pure module, making conflict behaviour testable without React Native.

For a production data set (5,000 doctors / 20,000 products / 10,000 records), replace the small `ScrollView` demonstrations with feature-specific `FlatList`/`FlashList` views, stable `keyExtractor`s, paginated cursor APIs, memoized row components, and server-side filtering. The fixture boundary prevents UI code from knowing whether data is generated, cached, or remote.

## Offline and reliability strategy

The intended persistence layer is an API repository with a local cache (SQLite/MMKV): read cached data first, refresh in the background, and write cart mutations immediately. Bookings created offline are stored as `queued`, validated locally, and replayed by a connectivity-aware sync worker using idempotency keys. A server conflict becomes a visible “choose another slot” action rather than a silent overwrite.

At the API boundary, use typed result objects for timeout, invalid JSON, session expiry, partial data, and empty-state cases. The shell can then show retryable error states and global toast feedback without feature screens parsing errors. Add an error boundary, structured logger, remote configuration, and monitoring adapter under `src/core` for production.

## Trade-offs and next steps

- This prototype avoids third-party UI, navigation, and storage packages to remain runnable in the supplied bare React Native dependency set.
- The included fixtures are intentionally tiny for UI review; generated paged fixtures should be enabled for performance profiling.
- Next: add React Navigation deep links, encrypted storage, biometric gate, English/Hindi localization, network sync, accessibility snapshots, and Detox coverage for the booking-to-cancel journey.

## Tests

`src/features/consultations/booking.test.ts` covers expiry, conflict, cancellation, and immutability. The existing app render smoke test provides one end-to-end render path. Add hook tests for repository cache/sync behaviour once the persistence adapter is introduced.
