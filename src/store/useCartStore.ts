import { create } from "zustand";

interface UseCartStore {
  orderType: string;
  cartMenu: CartMenu[];
  orderMenu: CartMenu[];

  setOrderType: (type: string) => void;
}

const useCartStore = create<UseCartStore>()((set) => ({
  orderType: "",
  cartMenu: [],
  orderMenu: [],

  setOrderType: (type) => set({ orderType: type }),
}));

export default useCartStore;
