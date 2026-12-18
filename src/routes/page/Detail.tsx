import { Link, useNavigate, useParams } from "react-router";
import { Header } from "../../components/Common";
import {
  Check,
  CircleChevronLeft,
  Minus,
  Plus,
  ShoppingCart,
} from "lucide-react";
import useCartStore from "../../store/useCartStore";
import { useEffect, useState } from "react";
import { fetchMenu, fetchOptions } from "../../api/fetchAPI";
import { priceCalculate, priceFormate } from "../../lib/priceFuc";
import { DetailSkeleton } from "../../components/Skeleton";

export default function Detail() {
  const { id } = useParams();
  const navigate = useNavigate();

  const cartMenu = useCartStore((state) => state.cartMenu);
  const setCartMenu = useCartStore((state) => state.setCartMenu);

  const [menu, setMenu] = useState<Menu | null>(null);
  const [amount, setAmount] = useState(1);
  // 화면 출력용 opts
  const [defaultOpts, setDefaultOpts] = useState<Options[]>([]);
  // 선택할 opts 초기 설정
  const [initOpts, setInitOpts] = useState<InitOpts[]>([]);
  // 선택한 opts
  const [selectedOpts, setSelectedOpts] = useState<InitOpts[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [showPopup, setShowPopup] = useState(false);

  useEffect(() => {
    if (!id) {
      navigate("/menu");
      return;
    }

    const fetchData = async () => {
      try {
        const [menuData, optionData] = await Promise.all([
          fetchMenu(id),
          fetchOptions(),
        ]);

        // 메뉴에 해당하는 옵션 배열
        const menuOptions = optionData.filter((opt) =>
          menuData.optionIds.includes(opt.id),
        );

        // 선택할 옵션 기본 설정
        const selectInitOpt = menuOptions.map((opt) => {
          const defaultIdx = opt.labels.indexOf(opt.default);
          const defaultLabel = opt.default;
          const defaultPrice = opt.prices[defaultIdx];

          return {
            id: opt.id,
            name: opt.name,
            labels: defaultLabel === "" ? [] : [defaultLabel],
            prices: defaultLabel === "" ? [] : [defaultPrice],
          };
        });

        setMenu(menuData);
        setDefaultOpts(menuOptions);
        setInitOpts(selectInitOpt);
        setSelectedOpts(selectInitOpt);
      } catch (error) {
        console.error(error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchData();
  }, [id, navigate]);

  // 수량 조절 함수
  const handleIncreaseAmount = () => {
    setAmount((prev) => prev + 1);
  };

  const handleDecreaseAmount = () => {
    setAmount((prev) => prev - 1);
  };

  // 옵션 선택 함수
  const handleSelectOpts = (
    id: number,
    label: string,
    maxSelect: number,
    price: number,
  ) => {
    setSelectedOpts((prev) =>
      prev.map((option) => {
        if (option.id !== id) return option;

        // 이미 선택된 옵션인지 확인
        const isSelected = option.labels.includes(label);
        // 이미 선택한 옵션의 index 번호 찾기
        const selectedIdx = option.labels.indexOf(label);
        // 선택한거 보다 더 많이 있는지
        const isMaxSelected = option.labels.length >= maxSelect;

        if (maxSelect === 1) {
          return {
            ...option,
            labels: [label],
            prices: [price],
          };
        }

        if (!isSelected && isMaxSelected) return option;

        return {
          ...option,
          // 이미 선택된 옵션이면 제거
          labels: isSelected
            ? option.labels.filter((item) => item !== label)
            : [...option.labels, label],
          prices: isSelected
            ? option.prices.filter((_, index) => index !== selectedIdx)
            : [...option.prices, price],
        };
      }),
    );
  };

  const handleAddCart = () => {
    if (menu) {
      const addMenu = {
        id: crypto.randomUUID(),
        title: menu.title,
        price: menu.price,
        amount: amount,
        iconImg: menu.iconImg,
        selectOpt: selectedOpts,
      };

      setCartMenu(addMenu);
    }

    setSelectedOpts(initOpts);
    setShowPopup(true);

    setTimeout(() => {
      setShowPopup(false);
    }, 3000);
  };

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

      {isLoading || !menu ? (
        <DetailSkeleton category={menu?.category ?? "커피"} />
      ) : (
        <main className="flex-1 flex flex-col md:flex-row relative">
          {/* 이미지 */}
          <section className="flex-1 p-5 bg-(--frame) flex flex-col">
            <div className="w-1/2 mx-auto rounded-full p-2 border-5 border-(--accent)">
              <div className="bg-(--bg) rounded-full p-5">
                <img
                  src={menu.iconImg}
                  alt={menu.title}
                  className="aspect-square object-contain"
                />
              </div>
            </div>

            <div className="py-5">
              <h1 className="text-3xl font-bold text-(--bg)">{menu.title}</h1>
              <p className="mt-2 text-sm text-(--text-sub)">
                {menu.description}
              </p>
            </div>

            <div className="mt-auto flex justify-between items-center">
              <strong className="text-3xl text-(--accent)">
                {priceFormate(menu.price)}원
              </strong>
              <div className="flex items-center gap-2 bg-(--secondary) p-2 text-(--bg)">
                <button
                  type="button"
                  className="p-2 bg-(--frame)"
                  disabled={amount <= 1}
                  onClick={handleDecreaseAmount}>
                  <Minus />
                </button>
                <p className="w-5 text-center font-bold">{amount}</p>
                <button
                  type="button"
                  className="p-2 bg-(--frame)"
                  disabled={amount >= 99}
                  onClick={handleIncreaseAmount}>
                  <Plus />
                </button>
              </div>
            </div>
          </section>
          {/* 옵션 */}
          <section className="flex-1 p-5 flex flex-col">
            {/* 옵션 title */}
            <div>
              <h2 className="text-2xl font-bold">옵션을 선택해주세요.</h2>
            </div>

            {/* 옵션 */}
            {defaultOpts.map((option) => (
              <div key={option.id} className="py-2">
                <div className="flex justify-between items-center">
                  <div className="flex items-center gap-2">
                    <h2>{option.name}</h2>
                    <span
                      className={`text-sm p-1 ${option.require ? "border border-(--secondary) bg-(--secondary) text-(--bg)" : "border border-(--secondary) bg-(--bg) text-(--text)"}`}>
                      {option.require ? "필수" : "선택"}
                    </span>
                  </div>
                  {option.maxSelect > 1 && (
                    <p className="text-sm text-(--accent) font-bold">
                      최대 {option.maxSelect}개 선택
                    </p>
                  )}
                </div>

                {/* 옵션 */}
                <ul className="grid grid-cols-[repeat(auto-fit,minmax(160px,1fr))] gap-2 mt-2">
                  {option.labels.map((label, index) => {
                    const price = option.prices[index];
                    const selectedOPt = selectedOpts.find(
                      (opt) => opt.id === option.id,
                    );
                    return (
                      <li key={index}>
                        <button
                          type="button"
                          className={`w-full py-2 border ${selectedOPt?.labels.includes(label) ? "border-(--accent) bg-(--accent)" : "border-(--border) bg-(--bg)"}`}
                          onClick={() =>
                            handleSelectOpts(
                              option.id,
                              label,
                              option.maxSelect,
                              price,
                            )
                          }>
                          <p>{label}</p>
                          <strong>
                            {option.prices[index] > 0
                              ? `+ ${priceFormate(option.prices[index])}`
                              : "0"}
                            원
                          </strong>
                        </button>
                      </li>
                    );
                  })}
                </ul>
              </div>
            ))}

            {/* 메뉴 금액 */}
            <div className="bg-(--bg) mt-auto flex justify-between items-center py-2">
              <div>
                <h3 className="text-(--text-disabled)">합계금액</h3>
                <strong className="text-lg">
                  {priceFormate(
                    priceCalculate(menu.price, amount, selectedOpts),
                  )}
                  원
                </strong>
              </div>
              <div>
                <button
                  type="button"
                  className="border border-(--border) text-(--cancel) py-2 px-4"
                  onClick={() => {
                    navigate("/menu");
                  }}>
                  취소
                </button>
                <button
                  type="button"
                  className="border border-(--frame) bg-(--frame) text-(--bg) py-2 px-4 ml-2"
                  onClick={handleAddCart}>
                  담기
                </button>
              </div>
            </div>
          </section>
        </main>
      )}
      {/* 장바구니 팝업 */}
      {showPopup && (
        <article className="absolute w-80 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-(--bg) p-4 flex flex-col items-center border border-(--border)">
          <div className="p-4 rounded-full bg-(--accent)">
            <Check />
          </div>
          <h3 className="text-lg font-bold text-center mt-4">
            {menu?.title}
            <br />
            장바구니에 담았습니다.
          </h3>
        </article>
      )}
    </>
  );
}
