export interface User {
  id: string;
  username: string;
  displayName: string;
  bio: string;
  joinedAt: string;
  isAdmin: boolean;
  isFormer: boolean; // formerly active user, set by admin
  avatar?: string;
}

export type Feeling = 'love' | 'neutral' | 'dislike';

export type IdeaLabel = 'possible' | 'impossible' | 'baked' | 'none';

export interface LabelVotes {
  possible: number;
  impossible: number;
  baked: number;
}

export interface FeelingVotes {
  love: number;
  neutral: number;
  dislike: number;
}

export interface Comment {
  id: string;
  ideaId: string;
  authorId: string;
  text: string;
  createdAt: string;
}

export interface Idea {
  id: string;
  title: string;
  description: string; // subtitle / short description
  details: string;     // markdown body
  authorId: string;
  categoryId: string;
  subcategoryId?: string;
  createdAt: string;
  updatedAt: string;
  votes: number;       // net upvotes
  upvotes: number;
  downvotes: number;
  labelVotes: LabelVotes;
  feelingVotes: FeelingVotes;
  comments: Comment[];
  imageLinks?: string[];
}

export interface Category {
  id: string;
  name: string;
  subcategories: Subcategory[];
}

export interface Subcategory {
  id: string;
  categoryId: string;
  name: string;
}

export type IdeaSortOrder = 'votes' | 'feelings' | 'recent';

export interface UserView {
  id: string;
  userId: string;
  name: string;
  categoryIds: string[];
  sortOrder: IdeaSortOrder;
}

export interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
}
