# MyHalfbakery

A React Native + Expo lookalike of the classic [halfbakery.com](https://halfbakery.com) — a community site for half-baked ideas.

## Features

- **Home screen** — recent ideas grouped by major categories (Food, Science, Transportation)
- **Browse screen** — filter ideas by category & subcategory, sort by Recent / Votes / Feelings
- **Views screen** — default system views (Recent, Top Voted, Most Loved) plus user-defined custom views
- **Idea detail** — title, description, markdown details, image links, voting and label/feeling voting, discussion comments
- **Idea voting** — upvote / downvote (net score displayed)
- **Label voting** — mark ideas as ✅ Possible / ❌ Impossible / 🍞 Baked
- **Feelings** — ❤️ Love / 😐 Neutral / 👎 Dislike
- **User profiles** — public info, bio, join date, ideas list sortable by votes/feelings/recent
- **Account screen** — demo OAuth-style sign-in (pick any user), sign out
- **Admin screen** — toggle users as "Former baker" (admin-only access)
- **Categories & subcategories** — Food, Science, Transportation, Computer, Culture, Other
- **Rich mock data** — multiple users with usernames (croissant, bungston, bristolz, waugsqueke)

## Tech Stack

- [Expo](https://expo.dev) (blank TypeScript template)
- [React Navigation](https://reactnavigation.org) — Bottom Tabs + Stack navigators
- React Context for global state (auth, ideas, users)
- TypeScript throughout

## Getting Started

```bash
npm install
npx expo start
```

Then press `w` for web, `a` for Android emulator, or `i` for iOS simulator.

## Project Structure

```
src/
  types/        — TypeScript interfaces (User, Idea, Category, …)
  data/         — Mock data (users, ideas, categories)
  context/      — AppContext (auth, voting, comments)
  navigation/   — Bottom-tab + stack navigator
  screens/      — HomeScreen, BrowseScreen, ViewsScreen, IdeaDetailScreen,
                  UserProfileScreen, AccountScreen, AdminScreen, CategoryIdeasScreen
  components/   — IdeaCard
```
