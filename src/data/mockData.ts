// Filename: mockData.ts
// Version: 0.2.0
// Static reference data: known users (admins) and category structure.
// Ideas are NOT mocked — they come from the Internet Archive (see archiveService.ts).

import { User, Category } from '../types';

export const USERS: User[] = [
  {
    id: 'u-admin',
    username: 'admin',
    displayName: 'Admin',
    bio: 'Site administrator.',
    joinedAt: '2000-01-01',
    isAdmin: true,
    isFormer: false,
  },
];

/**
 * Category structure mirrors the original halfbakery.com taxonomy.
 * Categories and subcategories will eventually be derived from IA data.
 * For now this is the static scaffold used for filtering UI.
 */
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

export const getCategoryById = (id: string): Category | undefined =>
  CATEGORIES.find((c) => c.id === id);
