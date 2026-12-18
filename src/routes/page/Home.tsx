import { ChevronRight, Coffee, ShoppingBag, Utensils } from "lucide-react";
import { Header } from "../../components/Common";
import { useNavigate } from "react-router";
import useCartStore from "../../store/useCartStore";
import { useEffect, useState } from "react";
import { fetchMenu } from "../../api/fetchAPI";
import { priceFormate } from "../../lib/priceFuc";
import useCategoryStore from "../../store/useCategoryStore";

export default function Home() {
  const navigate = useNavigate();
  const setOrderType = useCartStore((state) => state.setOrderType);
  const setCategory = useCategoryStore((state) => state.setCategory);
  const [todayMenu, setTodayMenu] = useState<Menu | null>(null);

  useEffect(() => {
    const randumId = Math.floor(Math.random() * 20 + 1) + "";
    setCategory("커피")

    const fetchData = async () => {
      try {
        const data = await fetchMenu(randumId);

        setTodayMenu(data);
      } catch (error) {
        console.error(error);
      }
    };
    fetchData();
  }, []);
  return (
    <>
      <Header>
        <h1 className="font-bold text-xl flex items-center gap-2">
          <Coffee className="text-(--accent)" />
          CaffeeOrder
        </h1>
      </Header>

      <main>
        {/* today Pick */}
        <section className="bg-(--secondary)">
          <div className="wrap text-(--bg) p-5 flex">
            {/* 기본 정보 */}
            <div className="flex-5">
              <span className="p-2 bg-(--accent-sub) text-(--bg)">
                TODAY'S PICK
              </span>
              <h1 className="my-4 font-bold text-3xl">
                오늘의 추천
                <br />
                {todayMenu?.title}
              </h1>
              <p className="text-(--text-disabled) text-sm">
                {todayMenu?.description}
              </p>
              <strong className="block text-(--accent) text-3xl mt-4">
                {priceFormate(todayMenu?.price ?? 0)}원
              </strong>
            </div>
            {/* 이미지 */}
            <div className="flex-1 bg-(--bg) border-b-8 border-(--accent-sub)">
              <img
                src={todayMenu?.iconImg}
                alt={todayMenu?.title}
                className="aspect-square object-contain"
              />
            </div>
          </div>
        </section>

        <section className="wrap py-5">
          {/* Select orderType */}
          <div className="py-10">
            <p className="text-center text-2xl font-bold mb-4">
              주문 방법을 선택해주세요
            </p>
            <span className="block text-center text-(--text-sub) text-sm">
              Please select your order type
            </span>
          </div>
          <div className="w-full flex gap-4">
            <button
              type="button"
              className="
              border border-(--border) bg-(--bg) w-full p-5 flex flex-col items-start gap-2
              "
              onClick={() => {
                navigate("/menu");
                setOrderType("매장");
              }}>
              <div className="p-4 bg-(--accent)  rounded-full">
                <Utensils size={40} />
              </div>
              <p className="text-2xl font-bold mt-2">매장</p>
              <span className="text-(--text-disabled)">Eat in</span>
              <p className="text-(--text-disabled) text-sm">
                자리에 앉아 편하게 즐겨보세요
              </p>
              <div className="p-4 bg-(--frame) text-(--bg) rounded-full ml-auto">
                <ChevronRight />
              </div>
            </button>
            <button
              type="button"
              className="
              border border-(--border) bg-(--bg) w-full p-5 flex flex-col items-start gap-2
              "
              onClick={() => {
                navigate("/menu");
                setOrderType("포장");
              }}>
              <div className="p-4 bg-(--accent)  rounded-full">
                <ShoppingBag size={40} />
              </div>
              <p className="text-2xl font-bold mt-2">포장</p>
              <span className="text-(--text-disabled)">Take out</span>
              <p className="text-(--text-disabled) text-sm">
                가져가기 편하게 담아드려요
              </p>
              <div className="p-4 bg-(--frame) text-(--bg) rounded-full ml-auto">
                <ChevronRight />
              </div>
            </button>
          </div>
        </section>
      </main>
    </>
  );
}
