import { priceFormate } from "../lib/priceFuc";

export default function MenuItem({ menu }: { menu: Menus }) {
  return (
    <article className="border border-(--border)">
      <div className="p-2 flex justify-center items-center">
        <img
          src={menu.iconImg}
          alt={menu.title}
          className="aspect-square object-contain"
        />
      </div>
      <div className="border-t border-(--border) py-2 px-4 text-center">
        <div>
          <h2 className="text-center text-(--text-sub) mb-2">{menu.title}</h2>
          <strong className="text-xl">{priceFormate(menu.price)}원</strong>
        </div>
      </div>
    </article>
  );
}
