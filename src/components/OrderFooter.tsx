import { useEffect, useState } from "react";
import { priceFormate } from "../lib/priceFuc";
import useCartStore from "../store/useCartStore";
import { Footer } from "./Common";
import { fetchCartTotal, requestOrder } from "../api/fetchAPI";
import { useNavigate } from "react-router";

export default function OrderFooter() {
  const navigate = useNavigate();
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

  const submitOrder = async (
    e: React.MouseEvent<HTMLButtonElement, MouseEvent>,
  ) => {
    e.preventDefault();

    try {
      const data = await requestOrder(cartMenu);

      if (data.status === 201) {
        navigate(`/order?orderId=${data.data.order.orderId}`);
        resetCartMenu();
      }
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <Footer>
      <div className="flex gap-4">
        <div>
          <h3 className="text-(--text-disabled)">주문수량</h3>
          <strong className="text-lg">{cartMenu.length}</strong>
        </div>
        <div>
          <h3 className="text-(--text-disabled)">합계금액</h3>
          <strong className="text-lg">{priceFormate(cartTotalPrice)}원</strong>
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
          type="submit"
          onClick={(e) => submitOrder(e)}
          disabled={cartMenu.length === 0}
          className="border border-(--bg) text-(--bg) py-2 px-4 ml-2">
          결제
        </button>
      </div>
    </Footer>
  );
}
