import { Link } from "react-router";
import { Header } from "../../components/Common";
import { CircleChevronLeft, ShoppingCart } from "lucide-react";
import useCartStore from "../../store/useCartStore";
import { useEffect, useState } from "react";
import { fetchCategory, fetchMenus } from "../../api/fetchAPI";
import useCategoryStore from "../../store/useCategoryStore";
import MenuItem from "../../components/MenuItem";
import OrderFooter from "../../components/OrderFooter";

export default function Menu() {
  const cartMenu = useCartStore((state) => state.cartMenu);
  const category = useCategoryStore((state) => state.category);
  const setCategory = useCategoryStore((state) => state.setCategory);

  const [menus, setMenus] = useState<Menus[]>([]);
  const [categories, setCategories] = useState<Categories[]>([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [menuData, categoryData] = await Promise.all([
          fetchMenus(),
          fetchCategory(),
        ]);

        setMenus(menuData);
        setCategories(categoryData);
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

      <main>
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

        {/* 메뉴 */}
        <section className="wrap py-10">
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
      </main>

      <OrderFooter />
    </>
  );
}
