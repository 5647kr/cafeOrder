import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";

interface UseCartStore {
  orderType: string;
  cartMenu: CartMenu[];
  orderMenu: CartMenu[];

  setOrderType: (type: string) => void;
  setCartMenu: (menu: CartMenu) => void;
  removeCartMenu: (id: string) => void;
}

export const useCartStore = create<UseCartStore>()(
  persist(
    (set) => ({
      // 매장인지 포장인지
      orderType: "",
      cartMenu: [],
      orderMenu: [],

      setOrderType: (type) => set({ orderType: type }),
      // cartMenu 추가
      setCartMenu: (menu) =>
        set((state) => ({
          cartMenu: [...state.cartMenu, menu],
        })),
      // cartMenu 메뉴 삭제
      removeCartMenu: (id) => {
        set((state) => ({
          cartMenu: state.cartMenu.filter((menu) => menu.id !== id),
        }));
      },
    }),
    {
      name: "caffeeOrder",
      storage: createJSONStorage(() => localStorage),
    },
  ),
);

export default useCartStore;
