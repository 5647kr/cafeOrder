import { Link } from "react-router";
import { Header, Wrap, Footer } from "../../components/Common";
import { CircleChevronLeft, ShoppingCart } from "lucide-react";
import useCartStore from "../../store/useCartStore";
import { useEffect, useState } from "react";
import { fetchCartTotal, fetchCategory, fetchMenus } from "../../api/fetchAPI";
import useCategoryStore from "../../store/useCategoryStore";
import MenuItem from "../../components/MenuItem";
import { priceFormate } from "../../lib/priceFuc";

export default function Menu() {
  const cartMenu = useCartStore((state) => state.cartMenu);
  const category = useCategoryStore((state) => state.category);
  const setCategory = useCategoryStore((state) => state.setCategory);
  const resetCartMenu = useCartStore((state) => state.resetCartMenu);

  const [menus, setMenus] = useState<Menus[]>([]);
  const [categories, setCategories] = useState<Categories[]>([]);
  const [cartTotalPrice, setCartTotalPrice] = useState(0);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [menuData, categoryData, priceData] = await Promise.all([
          fetchMenus(),
          fetchCategory(),
          fetchCartTotal(cartMenu),
        ]);

        setMenus(menuData);
        setCategories(categoryData);
        setCartTotalPrice(priceData.totalPrice);
      } catch (error) {
        console.error(error);
      }
    };

    fetchData();
  }, [cartMenu]);

  const filteredMenus = menus.filter((menu) => menu.category === category);
  return (
    <>
      <Header>
        <Link to="/" className="flex items-center gap-2">
          <CircleChevronLeft />
          <p>처음으로</p>
        </Link>
        <Link to="/cart" className="relative">
          {cartMenu.length > 0 && (
            <span className="w-4 h-4 rounded-full bg-(--accent) text-(--bg) text-xs absolute -top-2 -right-2 flex justify-center items-center">
              {cartMenu.length}
            </span>
          )}
          <ShoppingCart />
        </Link>
      </Header>

      {/* 카테고리 선택 */}
      <section className="bg-(--secondary) p-5 flex gap-2">
        {categories.map((ct) => (
          <button
            key={ct}
            type="button"
            className={`w-full py-3 font-bold ${ct === category ? "bg-(--accent) text-(--text)" : "bg-(--bg) text-(--text-sub)"}`}
            onClick={() => setCategory(ct)}>
            {ct}
          </button>
        ))}
      </section>

      <Wrap>
        {/* 메뉴 */}
        <section className="py-10">
          <ul className="grid grid-cols-[repeat(auto-fit,minmax(200px,1fr))] gap-4">
            {filteredMenus.map((menu) => (
              <li key={menu.id}>
                <Link to={`/menu/${menu.id}`}>
                  <MenuItem menu={menu} />
                </Link>
              </li>
            ))}
          </ul>
        </section>
      </Wrap>

      <Footer>
        <div className="flex gap-4">
          <div>
            <h3 className="text-(--text-disabled)">주문수량</h3>
            <strong className="text-lg">{cartMenu.length}</strong>
          </div>
          <div>
            <h3 className="text-(--text-disabled)">합계금액</h3>
            <strong className="text-lg">
              {priceFormate(cartTotalPrice)}원
            </strong>
          </div>
        </div>
        <div>
          <button
            type="button"
            className="border border-(--bg) bg-(--bg) text-(--cancel) py-2 px-4"
            onClick={resetCartMenu}>
            전체 취소
          </button>
          <button
            type="button"
            className="border border-(--bg) text-(--bg) py-2 px-4 ml-2">
            결제
          </button>
        </div>
      </Footer>
    </>
  );
}
