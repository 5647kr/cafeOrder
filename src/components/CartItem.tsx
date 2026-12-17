import { Minus, Plus, X } from "lucide-react";
import useCartStore from "../store/useCartStore";
import { priceCalculate, priceFormate } from "../lib/priceFuc";

export function CartItem({ type, menu }: { type: string; menu: CartMenu }) {
  const removeCartMenu = useCartStore((state) => state.removeCartMenu);
  const setIncreaseAmount = useCartStore((state) => state.setIncreaseAmount);
  const setDecreaseAmount = useCartStore((state) => state.setDecreaseAmount);
  return (
    <article
      className={`border border-(--border) flex gap-4 relative ${type === "list" ? "p-2 bg-(--bg) flex-row items-center" : "p-0 bg-(--secondary) flex-col items-start"}`}>
      {/* 이미지 */}
      <div>
        <img
          src={menu.iconImg}
          alt={menu.title}
          className="w-30 aspect-square object-contain"
        />
      </div>

      {/* 기본 정보 및 옵션 정보 */}
      <div className="flex flex-col justify-center gap-4 flex-1">
        <h1 className="text-xl font-bold">{menu.title}</h1>
        {/* 선택한 옵션 */}
        <ul className="flex items-center gap-2 flex-wrap">
          {menu.selectOpt.map((opts) =>
            opts.labels.length > 0 ? (
              <li key={opts.id} className="flex items-center gap-2">
                {opts.labels.map((label) => (
                  <div
                    key={label}
                    className="flex items-center gap-2  p-2 bg-(--bg-disabled)">
                    <p className="text-xs font-bold">{opts.name}</p>
                    <span className="text-sm">{label}</span>
                  </div>
                ))}
              </li>
            ) : null,
          )}
        </ul>
      </div>

      {/* 수량 조정 */}
      <div>
        <div className="flex items-center gap-2 bg-(--bg-disabled) p-2">
          <button
            type="button"
            className="p-2 bg-(--bg)"
            disabled={menu.amount <= 1}
            onClick={() => setDecreaseAmount(menu.id)}>
            <Minus />
          </button>
          <p className="w-5 text-center">{menu.amount}</p>
          <button
            type="button"
            className="p-2 bg-(--bg)"
            disabled={menu.amount >= 99}
            onClick={() => setIncreaseAmount(menu.id)}>
            <Plus />
          </button>
        </div>
      </div>

      {/* 금액 */}
      <div>
        <strong className="text-lg">
          {priceFormate(
            priceCalculate(menu.price, menu.amount, menu.selectOpt),
          )}
          원
        </strong>
      </div>

      {/* 카트 메뉴 삭제 */}
      <button
        type="button"
        className="p-2 text-(--cancel)"
        onClick={() => removeCartMenu(menu.id)}>
        <X />
      </button>
    </article>
  );
}
