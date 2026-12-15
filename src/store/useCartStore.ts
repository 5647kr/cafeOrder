import { create } from "zustand";

interface UseCartStore {
  orderType: string;

  setOrderType: (type: string) => void;
}

const useCartStore = create<UseCartStore>()((set) => ({
  orderType: "",
  cartMenu: [],
  orderMenu: [],

  setOrderType: (type) => set({ orderType: type }),
}));

export default useCartStore;
