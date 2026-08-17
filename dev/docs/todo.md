# Filename: todo.md
# Version: 0.1.0
# Current active batch of development tasks

## Batch 1 — Web foundation & Internet Archive integration

### Goals
- App runs correctly on Expo Web
- Empty state shown when no IA data is available
- First Internet Archive fetch wired up (even if it returns nothing)

### Tasks
- [ ] Verify `npx expo start --web` runs without errors
- [ ] Confirm all screens render on web (no native-only API crashes)
- [ ] Create `src/services/archiveService.ts` — stub that fetches from IA CDX API
- [ ] Show empty state UI in HomeScreen when `ideas` is empty
- [ ] Show empty state UI in BrowseScreen when `ideas` is empty
- [ ] Write unit test for `archiveService` (stub — expect empty array returned)
- [ ] Write Gherkin feature: `browse-ideas.feature`
- [ ] Discuss and get approval on `browse-ideas.feature` before proceeding

### Notes
- Do NOT add mock data back. If IA returns nothing, UI shows "No ideas yet."
- Beep at start of each batch action.
- Call `callme.ps1` before any step needing developer input.
