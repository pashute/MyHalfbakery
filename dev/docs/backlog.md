# Filename: backlog.md
# Version: 0.1.0
# Future development batches for MyHalfbakery

## Batch 2 — Internet Archive real data

- Fetch and parse real halfbakery.com snapshots from archive.org
- CDX API query for `halfbakery.com/idea/*` URLs
- Parse WARC/HTML from IA to extract: title, description, author, category, date, votes, annotations
- Cache fetched data locally (AsyncStorage / IndexedDB on web)
- Paginate idea list (IA returns large result sets)
- Write unit tests for parser
- Write E2E test: "ideas load from Internet Archive"

## Batch 3 — Categories and navigation

- Derive categories from IA data (halfbakery uses URL path as category)
- BrowseScreen: real category pills from fetched data
- Category detail screen with real subcategories
- Write Gherkin: `browse-by-category.feature`

## Batch 4 — Idea detail (read-only)

- Render real idea details from IA snapshot (markdown-ish body)
- Show original annotations / comments from IA
- Show original vote counts (read-only, from IA snapshot)
- Link to original halfbakery.com URL
- Write Gherkin: `idea-detail.feature`

## Batch 5 — User auth & profiles

- OAuth sign-in (GitHub / Google)
- User profile page (ideas the signed-in user submitted, if any)
- Admin role management
- Write Gherkin: `user-auth.feature`, `user-profile.feature`

## Batch 6 — Voting & feelings (authenticated)

- Live voting on ideas (stored server-side, not IA)
- Label voting: possible / impossible / baked
- Feeling voting: love / neutral / dislike
- Write Gherkin: `idea-voting.feature`

## Batch 7 — Discussion / comments (authenticated)

- Add comments to ideas
- View discussion thread
- Write Gherkin: `idea-discussion.feature`

## Batch 8 — Custom views

- User-defined views (saved category + sort combinations)
- Persisted per user
- Write Gherkin: `custom-views.feature`

## Batch 9 — Android & iOS

- Resolve any native-specific issues
- Test on Android emulator and iOS simulator
- App store submission prep

## Batch 10 — E2E full suite

- Full Playwright E2E suite covering all features
- CI integration (GitHub Actions)
