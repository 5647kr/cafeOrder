import { priceFormate } from "../lib/priceFormate";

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
      <div className="bg-(--bg-disabled) p-2 flex flex-col justify-center items-center gap-2">
        <h2 className="text-center text-(--text-sub)">{menu.title}</h2>
        <strong className="text-xl">
          {priceFormate(menu.price)}
        </strong>
      </div>
    </article>
  );
}
