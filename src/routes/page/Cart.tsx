import { Link } from "react-router";
import { Header } from "../../components/Common";
import { CircleChevronLeft, ShoppingCart } from "lucide-react";
import useCartStore from "../../store/useCartStore";
import { CartItem } from "../../components/CartItem";
import OrderFooter from "../../components/OrderFooter";

export default function Cart() {
  const cartMenu = useCartStore((state) => state.cartMenu);

  return (
    <>
      <Header>
        <Link to="/menu" className="flex items-center gap-2">
          <CircleChevronLeft />
          <p>메뉴 더 담기</p>
        </Link>
        <p>장바구니</p>
      </Header>

      <main className="flex-1">
        {cartMenu.length > 0 ? (
          <section className="wrap py-5">
            <ul className="flex flex-col gap-2">
              {cartMenu.map((menu) => (
                <li key={menu.id}>
                  <CartItem key={menu.id} type="list" menu={menu} />
                </li>
              ))}
            </ul>
          </section>
        ) : (
          <section className="wrap mt-30">
            <div className="flex flex-col items-center">
              {/* 이모티콘 */}
              <div className="p-10 bg-(--bg-disabled) text-(--text-sub) rounded-full">
                <ShoppingCart size={100} />
              </div>

              <div className="text-center mt-5">
                <h1 className="text-lg font-bold">장바구니가 비어있습니다.</h1>
                <p className="text-(--text-sub) mt-4 mb-10">
                  원하는 메뉴를 담고 주문을 시작하세요.
                </p>
                <Link
                  to="/menu"
                  className="bg-(--secondary) p-4 text-(--bg) font-bold text-lg">
                  메뉴 보러 가기
                </Link>
              </div>
            </div>
          </section>
        )}
      </main>

      <OrderFooter />
    </>
  );
}
