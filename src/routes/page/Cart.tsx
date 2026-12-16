import { Link } from "react-router";
import { Header, Wrap, Footer } from "../../components/Common";
import { CircleChevronLeft, ShoppingCart } from "lucide-react";
import useCartStore from "../../store/useCartStore";
import { CartItem } from "../../components/CartItem";
import { useEffect, useState } from "react";
import { priceFormate } from "../../lib/priceFuc";
import { fetchCartTotal } from "../../api/fetchAPI";

export default function Cart() {
  const cartMenu = useCartStore((state) => state.cartMenu);
  const resetCartMenu = useCartStore((state) => state.resetCartMenu);
  const [cartTotalPrice, setCartTotalPrice] = useState(0);

  useEffect(() => {
    const fetchCartPrice = async () => {
      try {
        const data = await fetchCartTotal(cartMenu);

        setCartTotalPrice(data.totalPrice);
      } catch (error) {
        console.error(error);
      }
    };
    fetchCartPrice();
  }, [cartMenu]);

  console.log(cartMenu)

  return (
    <>
      <Header>
        <Link to="/menu" className="flex items-center gap-2">
          <CircleChevronLeft />
          <p>메뉴 더 담기</p>
        </Link>
        <p>장바구니</p>
      </Header>

      <Wrap>
        {cartMenu.length > 0 ? (
          <section className="py-5">
            <ul className="flex flex-col gap-2">
              {cartMenu.map((menu) => (
                <li key={menu.id}>
                  <CartItem key={menu.id} type="list" menu={menu} />
                </li>
              ))}
            </ul>
          </section>
        ) : (
          <section className="mt-30">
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
