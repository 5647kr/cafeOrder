import { Link, useLocation, useNavigate } from "react-router";
import { Footer, Header } from "../../components/Common";
import { useEffect, useState } from "react";
import { fetchOrder } from "../../api/fetchAPI";
import useCartStore from "../../store/useCartStore";
import { ShoppingBag, Utensils } from "lucide-react";
import { priceCalculate, priceFormate } from "../../lib/priceFuc";
import { OrderSkeleton } from "../../components/Skeleton";

export default function Order() {
  const navigate = useNavigate();
  const { search } = useLocation();
  const orderId = search.split("=")[1];
  const [order, setOrder] = useState<OrderMenu | null>(null);
  const orderType = useCartStore((state) => state.orderType);
  const [leftTime, setLeftTime] = useState(10);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const data = await fetchOrder(orderId);

        setOrder(data);
      } catch (error) {
        console.error(error);
      }
    };

    fetchData();
  }, [orderId]);

  useEffect(() => {
    const intervalTime = setInterval(() => {
      setLeftTime((prev) => {
        if (prev <= 1) {
          clearInterval(intervalTime);
          navigate("/");
          return 0;
        }

        return prev - 1;
      });
    }, 1000);

    return () => {
      clearInterval(intervalTime);
    };
  }, []);

  if (!order) return <OrderSkeleton />;

  return (
    <>
      <Header>
        <p>주문 완료</p>
      </Header>

      <main className="flex-1">
        <section className="wrap py-5 w-1/2 flex flex-col items-center mx-auto gap-4">
          <strong className="text-3xl">주문이 완료되었습니다.</strong>

          {/* 주요 정보 */}
          <div className="w-full bg-(--secondary) text-(--bg) p-5 flex flex-col items-center gap-2">
            {/* 매장 or 포장 */}
            <div className="bg-(--accent-sub) py-2 px-4 text-(--text) w-fit flex items-center gap-4">
              {orderType === "매장" ? (
                <Utensils strokeWidth={2} />
              ) : (
                <ShoppingBag strokeWidth={2} />
              )}
              <p className="text-xl font-bold">
                {orderType === "매장" ? "매장" : "포장"}
              </p>
            </div>
            <h1>주문번호</h1>
            <strong className="text-3xl">Order-{order.orderNumber}</strong>
            예상 대기시간 약 5분
          </div>

          {/* 주문 내역 */}
          <div className="w-full border border-(--border) p-5">
            {/* 이용방법 */}
            <div className="flex justify-between items-center py-2">
              <h2 className="text-(--text-sub)">이용방법</h2>
              <p className="text-lg font-bold">
                {orderType === "매장" ? "매장" : "포장"}
              </p>
            </div>
            {/* 주문 내역 */}
            <div className="border-t border-b-2 border-(--border) py-2">
              <ul className="flex flex-col gap-2">
                {order.items.map((item) => (
                  <li
                    key={item.id}
                    className="flex justify-between items-center">
                    <h2>
                      {item.title} X {item.amount}
                    </h2>
                    <strong className="text-lg">
                      {priceFormate(
                        priceCalculate(item.price, item.amount, item.selectOpt),
                      )}
                      원
                    </strong>
                  </li>
                ))}
              </ul>
            </div>
            {/* 총 결제 금액 */}
            <div className="py-2 flex justify-between items-center">
              <h2 className="text-xl font-bold">합계금액</h2>
              <strong className="text-2xl">
                {priceFormate(order.totalPrice)}원
              </strong>
            </div>
          </div>

          {/* 안내문 */}
          <div>
            <p className="text-(--text-sub) text-sm text-center">
              번호가 호출되면 픽업대에서 받아가세요.
            </p>
            <p className="text-(--text-sub) text-sm text-center">
              {leftTime}초 후 처음 화면으로 돌아갑니다.
            </p>
          </div>
        </section>
      </main>

      <Footer>
        <Link
          to="/"
          className="border border-(--bg) text-(--bg) py-2 px-4 ml-auto">
          처음으로
        </Link>
      </Footer>
    </>
  );
}
