import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";

interface UseCartStore {
  orderType: string;
  cartMenu: CartMenu[];
  orderMenu: CartMenu[];

  setOrderType: (type: string) => void;
  setCartMenu: (menu: CartMenu) => void;
  removeCartMenu: (id: string) => void;
  resetCartMenu: () => void;
  setIncreaseAmount: (id: string) => void;
  setDecreaseAmount: (id: string) => void;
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
      setCartMenu: (menu) => {
        set((state) => {
          const existedMenu = state.cartMenu.find(
            (item) =>
              item.title === menu.title &&
              JSON.stringify(item.selectOpt) === JSON.stringify(menu.selectOpt),
          );

          if (existedMenu) {
            return {
              cartMenu: state.cartMenu.map((item) =>
                item.id === existedMenu.id
                  ? { ...item, amount: item.amount + menu.amount }
                  : item,
              ),
            };
          }

          return {
            cartMenu: [...state.cartMenu, menu],
          };
        });
      },

      // cartMenu 메뉴 삭제
      removeCartMenu: (id) => {
        set((state) => ({
          cartMenu: state.cartMenu.filter((menu) => menu.id !== id),
        }));
      },
      resetCartMenu: () => set({ cartMenu: [] }),

      // 장바구니 수량 수정
      setIncreaseAmount: (id) => {
        set((state) => ({
          cartMenu: state.cartMenu.map((menu) =>
            menu.id === id ? { ...menu, amount: menu.amount + 1 } : menu,
          ),
        }));
      },

      setDecreaseAmount: (id) => {
        set((state) => ({
          cartMenu: state.cartMenu.map((menu) =>
            menu.id === id ? { ...menu, amount: menu.amount - 1 } : menu,
          ),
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
