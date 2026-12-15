import { create } from "zustand";

interface UseCategoryStore {
  category: string;
  setCategory: (value: string) => void;
}

const useCategoryStore = create<UseCategoryStore>()((set) => ({
  category: "커피",
  setCategory: (value) => set({ category: value }),
}));

export default useCategoryStore;
