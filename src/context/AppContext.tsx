// Filename: AppContext.tsx
// Version: 0.2.0
// Global app state: auth, ideas (loaded from Internet Archive), voting, comments

import React, { createContext, useContext, useState, useEffect, useCallback, ReactNode } from 'react';
import { User, Idea, Feeling, IdeaLabel, Comment } from '../types';
import { USERS } from '../data/mockData';
import { fetchIdeasFromArchive } from '../services/archiveService';

interface AppContextValue {
  currentUser: User | null;
  isAuthenticated: boolean;
  isLoadingIdeas: boolean;
  users: User[];
  ideas: Idea[];
  login: (user: User) => void;
  logout: () => void;
  upvoteIdea: (ideaId: string) => void;
  downvoteIdea: (ideaId: string) => void;
  voteLabel: (ideaId: string, label: IdeaLabel) => void;
  voteFeeling: (ideaId: string, feeling: Feeling) => void;
  addComment: (ideaId: string, text: string) => void;
  setFormerUser: (userId: string, isFormer: boolean) => void;
}

const AppContext = createContext<AppContextValue | undefined>(undefined);

export const AppProvider = ({ children }: { children: ReactNode }) => {
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [users, setUsers] = useState<User[]>(USERS);
  const [ideas, setIdeas] = useState<Idea[]>([]);
  const [isLoadingIdeas, setIsLoadingIdeas] = useState(true);

  // Load ideas from Internet Archive on startup
  useEffect(() => {
    setIsLoadingIdeas(true);
    fetchIdeasFromArchive()
      .then((fetched) => setIdeas(fetched))
      .catch(() => setIdeas([]))
      .finally(() => setIsLoadingIdeas(false));
  }, []);

  const login = useCallback((user: User) => setCurrentUser(user), []);
  const logout = useCallback(() => setCurrentUser(null), []);

  const upvoteIdea = useCallback((ideaId: string) => {
    setIdeas((prev) =>
      prev.map((idea) =>
        idea.id === ideaId
          ? { ...idea, upvotes: idea.upvotes + 1, votes: idea.votes + 1 }
          : idea
      )
    );
  }, []);

  const downvoteIdea = useCallback((ideaId: string) => {
    setIdeas((prev) =>
      prev.map((idea) =>
        idea.id === ideaId
          ? { ...idea, downvotes: idea.downvotes + 1, votes: idea.votes - 1 }
          : idea
      )
    );
  }, []);

  const voteLabel = useCallback((ideaId: string, label: IdeaLabel) => {
    if (label === 'none') return;
    setIdeas((prev) =>
      prev.map((idea) =>
        idea.id === ideaId
          ? {
              ...idea,
              labelVotes: {
                ...idea.labelVotes,
                [label]: idea.labelVotes[label] + 1,
              },
            }
          : idea
      )
    );
  }, []);

  const voteFeeling = useCallback((ideaId: string, feeling: Feeling) => {
    setIdeas((prev) =>
      prev.map((idea) =>
        idea.id === ideaId
          ? {
              ...idea,
              feelingVotes: {
                ...idea.feelingVotes,
                [feeling]: idea.feelingVotes[feeling] + 1,
              },
            }
          : idea
      )
    );
  }, []);

  const addComment = useCallback((ideaId: string, text: string) => {
    if (!currentUser) return;
    const newComment: Comment = {
      id: `c-${Date.now()}`,
      ideaId,
      authorId: currentUser.id,
      text,
      createdAt: new Date().toISOString(),
    };
    setIdeas((prev) =>
      prev.map((idea) =>
        idea.id === ideaId
          ? { ...idea, comments: [...idea.comments, newComment] }
          : idea
      )
    );
  }, [currentUser]);

  const setFormerUser = useCallback((userId: string, isFormer: boolean) => {
    setUsers((prev) =>
      prev.map((u) => (u.id === userId ? { ...u, isFormer } : u))
    );
  }, []);

  return (
    <AppContext.Provider
      value={{
        currentUser,
        isAuthenticated: currentUser !== null,
        isLoadingIdeas,
        users,
        ideas,
        login,
        logout,
        upvoteIdea,
        downvoteIdea,
        voteLabel,
        voteFeeling,
        addComment,
        setFormerUser,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = (): AppContextValue => {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used within AppProvider');
  return ctx;
};
