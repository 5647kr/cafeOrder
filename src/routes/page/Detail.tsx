import { Link } from "react-router";
import { Header } from "../../components/Common";
import { CircleChevronLeft, ShoppingCart } from "lucide-react";
import useCartStore from "../../store/useCartStore";

export default function Detail() {
  const cartMenu = useCartStore((state) => state.cartMenu);
  return (
    <>
      <Header>
        <Link to="/menu" className="flex items-center gap-2">
          <CircleChevronLeft />
          <p>이전으로</p>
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
    </>
  );
}
