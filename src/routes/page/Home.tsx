import { ShoppingBag, Utensils } from "lucide-react";
import { Header, Wrap } from "../../components/Common";
import { useNavigate } from "react-router";
import useCartStore from "../../store/useCartStore";

export default function Home() {
  const navigate = useNavigate();
  const setOrderType = useCartStore((state) => state.setOrderType);
  return (
    <>
      <Header>
        <h1 className="font-bold text-xl">CaffeeOrder</h1>
      </Header>

      <Wrap>
        <div className="pt-20 pb-10">
          <p className="text-center text-2xl font-bold mb-4">
            주문 방법을 선택해주세요
          </p>
          <span className="block text-center text-(--text-sub) text-sm">
            Please select your order type
          </span>
        </div>
        <div className="w-full flex gap-5">
          <button
            type="button"
            className="bg-(--secondary) text-(--bg) w-full flex flex-col items-center justify-center aspect-video"
            onClick={() => {
              navigate("/menu");
              setOrderType("매장");
            }}>
            <Utensils size={80} />
            <p className="text-2xl font-bold py-4">매장</p>
            <span className="text-(--text-disabled)">Eat in</span>
          </button>
          <button
            type="button"
            className="bg-(--secondary) text-(--bg) w-full flex flex-col items-center justify-center aspect-video"
            onClick={() => {
              navigate("/menu");
              setOrderType("포장");
            }}>
            <ShoppingBag size={80} />
            <p className="text-2xl font-bold py-4">포장</p>
            <span className="text-(--text-disabled)">Take out</span>
          </button>
        </div>
      </Wrap>
    </>
  );
}
