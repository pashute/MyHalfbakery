import {
  User,
  Idea,
  Category,
  Comment,
  LabelVotes,
  FeelingVotes,
} from '../types';

export const USERS: User[] = [
  {
    id: 'u1',
    username: 'croissant',
    displayName: 'Croissant',
    bio: 'I bake ideas for breakfast.',
    joinedAt: '2003-04-12',
    isAdmin: false,
    isFormer: false,
  },
  {
    id: 'u2',
    username: 'bungston',
    displayName: 'Bungston',
    bio: 'Medical, chemical and otherwise.',
    joinedAt: '2001-11-05',
    isAdmin: false,
    isFormer: false,
  },
  {
    id: 'u3',
    username: 'bristolz',
    displayName: 'Bristolz',
    bio: 'Illustrator extraordinaire.',
    joinedAt: '2000-09-17',
    isAdmin: false,
    isFormer: true,
  },
  {
    id: 'u4',
    username: 'waugsqueke',
    displayName: 'waugsqueke',
    bio: 'Veteran halfbaker.',
    joinedAt: '2000-05-21',
    isAdmin: false,
    isFormer: false,
  },
  {
    id: 'u5',
    username: 'admin',
    displayName: 'Admin',
    bio: 'Site administrator.',
    joinedAt: '2000-01-01',
    isAdmin: true,
    isFormer: false,
  },
];

export const CATEGORIES: Category[] = [
  {
    id: 'cat-food',
    name: 'Food',
    subcategories: [
      { id: 'sub-food-baking', categoryId: 'cat-food', name: 'Baking' },
      { id: 'sub-food-beverage', categoryId: 'cat-food', name: 'Beverage' },
      { id: 'sub-food-snack', categoryId: 'cat-food', name: 'Snack' },
    ],
  },
  {
    id: 'cat-science',
    name: 'Science',
    subcategories: [
      { id: 'sub-sci-physics', categoryId: 'cat-science', name: 'Physics' },
      { id: 'sub-sci-bio', categoryId: 'cat-science', name: 'Biology' },
      { id: 'sub-sci-chem', categoryId: 'cat-science', name: 'Chemistry' },
    ],
  },
  {
    id: 'cat-transport',
    name: 'Transportation',
    subcategories: [
      { id: 'sub-trans-air', categoryId: 'cat-transport', name: 'Air' },
      { id: 'sub-trans-road', categoryId: 'cat-transport', name: 'Road' },
      { id: 'sub-trans-rail', categoryId: 'cat-transport', name: 'Rail' },
    ],
  },
  {
    id: 'cat-computer',
    name: 'Computer',
    subcategories: [
      { id: 'sub-comp-ai', categoryId: 'cat-computer', name: 'Artificial Intelligence' },
      { id: 'sub-comp-net', categoryId: 'cat-computer', name: 'Networking' },
      { id: 'sub-comp-hw', categoryId: 'cat-computer', name: 'Hardware' },
    ],
  },
  {
    id: 'cat-culture',
    name: 'Culture',
    subcategories: [
      { id: 'sub-cult-art', categoryId: 'cat-culture', name: 'Art' },
      { id: 'sub-cult-music', categoryId: 'cat-culture', name: 'Music' },
      { id: 'sub-cult-lang', categoryId: 'cat-culture', name: 'Language' },
    ],
  },
  {
    id: 'cat-other',
    name: 'Other',
    subcategories: [
      { id: 'sub-other-general', categoryId: 'cat-other', name: 'General' },
    ],
  },
];

const makeLabels = (p: number, i: number, b: number): LabelVotes => ({
  possible: p,
  impossible: i,
  baked: b,
});

const makeFeelings = (love: number, neutral: number, dislike: number): FeelingVotes => ({
  love,
  neutral,
  dislike,
});

export const IDEAS: Idea[] = [
  {
    id: 'idea-1',
    title: 'Self-chilling coffee cup',
    description: 'A cup that keeps coffee at the perfect temperature forever.',
    details: `## Overview
A vacuum-insulated cup with a small thermoelectric cooling module powered by ambient heat differential.

## Details
The inner wall contains micro-channels of a phase-change material (PCM) that absorbs heat when coffee is too hot and releases it when coffee is too cold.

### Components
- Phase-change material insert
- Vacuum insulated outer shell
- Optional Peltier element for active control

![Coffee Cup Concept](https://upload.wikimedia.org/wikipedia/commons/thumb/4/45/A_small_cup_of_coffee.JPG/320px-A_small_cup_of_coffee.JPG)
`,
    authorId: 'u1',
    categoryId: 'cat-food',
    subcategoryId: 'sub-food-beverage',
    createdAt: '2024-01-15T10:00:00Z',
    updatedAt: '2024-01-16T08:00:00Z',
    votes: 12,
    upvotes: 14,
    downvotes: 2,
    labelVotes: makeLabels(8, 2, 3),
    feelingVotes: makeFeelings(10, 3, 1),
    comments: [
      {
        id: 'c1',
        ideaId: 'idea-1',
        authorId: 'u2',
        text: 'The PCM idea is clever but the thermal mass might make it too heavy.',
        createdAt: '2024-01-16T09:00:00Z',
      },
      {
        id: 'c2',
        ideaId: 'idea-1',
        authorId: 'u4',
        text: 'Already exists in a rudimentary form — ember mug uses a heater though, not a cooler.',
        createdAt: '2024-01-17T11:30:00Z',
      },
    ],
    imageLinks: [],
  },
  {
    id: 'idea-2',
    title: 'Orbital ring city',
    description: 'A ring structure in low Earth orbit that serves as a city.',
    details: `## Concept
A rigid ring structure in a very low orbit (~80 km) supported by electromagnetic forces against the atmosphere's drag.

## Engineering
- Superconducting magnetic rails along the equator
- Habitat modules attached to the outer ring
- Solar panels on the equatorial facing side

This would effectively be a **space elevator** combined with a **space station**.
`,
    authorId: 'u2',
    categoryId: 'cat-science',
    subcategoryId: 'sub-sci-physics',
    createdAt: '2024-02-01T12:00:00Z',
    updatedAt: '2024-02-03T14:00:00Z',
    votes: 25,
    upvotes: 28,
    downvotes: 3,
    labelVotes: makeLabels(15, 8, 1),
    feelingVotes: makeFeelings(20, 5, 3),
    comments: [
      {
        id: 'c3',
        ideaId: 'idea-2',
        authorId: 'u3',
        text: 'The atmospheric drag at 80 km would be significant. You would need continuous thrust.',
        createdAt: '2024-02-02T10:00:00Z',
      },
    ],
    imageLinks: [],
  },
  {
    id: 'idea-3',
    title: 'Musical road markings',
    description: 'Road rumble strips that play a melody when driven over at the speed limit.',
    details: `## Idea
Space the rumble strips at intervals corresponding to musical notes when the car travels at exactly the speed limit.

Too fast → music plays sharp (higher pitch).
Too slow → music plays flat (lower pitch).

## Benefits
- Encourages speed compliance
- Makes long drives more entertaining

This has actually been *partially* implemented in some countries (South Korea, USA).
`,
    authorId: 'u4',
    categoryId: 'cat-transport',
    subcategoryId: 'sub-trans-road',
    createdAt: '2024-02-10T09:00:00Z',
    updatedAt: '2024-02-10T09:00:00Z',
    votes: 18,
    upvotes: 20,
    downvotes: 2,
    labelVotes: makeLabels(10, 1, 9),
    feelingVotes: makeFeelings(15, 4, 1),
    comments: [],
    imageLinks: [],
  },
  {
    id: 'idea-4',
    title: 'AI debate partner',
    description: 'An AI that always argues the opposite position to help you stress-test ideas.',
    details: `## Motivation
Good ideas need to survive harsh scrutiny. Having an AI that is *programmed to disagree* and find counterarguments helps idea authors strengthen their proposals.

## Features
- Devil's advocate mode
- Socratic questioning mode
- Citation of real counter-evidence

Could integrate with existing LLMs with a system prompt focusing on adversarial critique.
`,
    authorId: 'u1',
    categoryId: 'cat-computer',
    subcategoryId: 'sub-comp-ai',
    createdAt: '2024-03-01T08:00:00Z',
    updatedAt: '2024-03-02T10:00:00Z',
    votes: 31,
    upvotes: 35,
    downvotes: 4,
    labelVotes: makeLabels(20, 3, 5),
    feelingVotes: makeFeelings(25, 8, 2),
    comments: [
      {
        id: 'c4',
        ideaId: 'idea-4',
        authorId: 'u2',
        text: 'ChatGPT can already do this with the right prompt. Perhaps this is already baked?',
        createdAt: '2024-03-03T11:00:00Z',
      },
      {
        id: 'c5',
        ideaId: 'idea-4',
        authorId: 'u4',
        text: 'A dedicated product with persistent memory and structured modes would be different enough.',
        createdAt: '2024-03-04T09:00:00Z',
      },
    ],
    imageLinks: [],
  },
  {
    id: 'idea-5',
    title: 'Edible packaging peanuts',
    description: 'Replace styrofoam packing peanuts with flavoured popcorn.',
    details: `## Problem
Billions of styrofoam peanuts end up in landfills annually.

## Solution
Use popcorn or flavoured puffed corn/rice that provides the same cushioning but is **100% edible and biodegradable**.

### Flavour options
- Plain (safest for allergies)
- Cheese
- Caramel

> Note: Some companies already use starch-based dissolvable peanuts, but edible flavoured ones would be a step further.
`,
    authorId: 'u3',
    categoryId: 'cat-food',
    subcategoryId: 'sub-food-snack',
    createdAt: '2024-03-15T14:00:00Z',
    updatedAt: '2024-03-15T14:00:00Z',
    votes: 22,
    upvotes: 24,
    downvotes: 2,
    labelVotes: makeLabels(12, 2, 7),
    feelingVotes: makeFeelings(18, 5, 1),
    comments: [],
    imageLinks: [],
  },
  {
    id: 'idea-6',
    title: 'Punctuation music notation',
    description: 'Use musical punctuation symbols to indicate how text should be read aloud.',
    details: `## Overview
Add a supplementary layer of punctuation derived from music notation to indicate rhythm, tempo and emphasis when reading text aloud.

### Proposed symbols
- ♩ = quarter beat pause
- 𝄐 = fermata (hold the preceding word)
- > = accent (stress)
- ~ = vibrato (wavering tone)

Would be useful for audiobook scripts, speeches, and poetry.
`,
    authorId: 'u2',
    categoryId: 'cat-culture',
    subcategoryId: 'sub-cult-lang',
    createdAt: '2024-04-01T10:00:00Z',
    updatedAt: '2024-04-01T10:00:00Z',
    votes: 9,
    upvotes: 11,
    downvotes: 2,
    labelVotes: makeLabels(6, 3, 1),
    feelingVotes: makeFeelings(7, 3, 1),
    comments: [],
    imageLinks: [],
  },
];

export const getUserById = (id: string): User | undefined =>
  USERS.find((u) => u.id === id);

export const getIdeasByUser = (userId: string): Idea[] =>
  IDEAS.filter((i) => i.authorId === userId);

export const getIdeasByCategory = (categoryId: string): Idea[] =>
  IDEAS.filter((i) => i.categoryId === categoryId);

export const getCategoryById = (id: string): Category | undefined =>
  CATEGORIES.find((c) => c.id === id);
