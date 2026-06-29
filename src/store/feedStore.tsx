import { create } from "zustand";
type Clip = {
  id: string;
  title: string;
  url: string;
};

type FeedStore = {
  allPosts: Record<string, Clip>;
  feeds: Record<string, string[]>;

  addPost: (post: Clip, boxIds: string[]) => void;
};

export const useFeedStore = create<FeedStore>((set, get) => ({
  allPosts: {},
  feeds: {},

  addPost: (post, boxIds) => {
    set((state) => {
      const newAllPosts = {
        ...state.allPosts,
        [post.id]: post,
      };

      const newFeeds = { ...state.feeds };

      boxIds.forEach((boxId) => {
        if (!newFeeds[boxId]) {
          newFeeds[boxId] = [];
        }

        newFeeds[boxId] = [post.id, ...newFeeds[boxId]];
      });

      return {
        allPosts: newAllPosts,
        feeds: newFeeds,
      };
    });
  },
}));