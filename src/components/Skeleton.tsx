import { CakeSlice, Coffee, CupSoda, Minus, Plus } from "lucide-react";
import { Footer, Wrap } from "./Common";
export function DetailSkeleton({ category }: { category: string }) {
  return (
    <>
      <Wrap>
        <>
          {/* 기본 정보 */}
          <section className="py-5">
            <div>
              {category === "커피" && (
                <Coffee className="block w-60 h-60 mx-auto text-(--text-disabled)" />
              )}
              {category === "음료" && (
                <CupSoda className="block w-60 h-60 mx-auto text-(--text-disabled)" />
              )}
              {category === "디저트" && (
                <CakeSlice className="block w-60 h-60 mx-auto text-(--text-disabled)" />
              )}
            </div>

            {/* 기본 정보 */}
            <>
              <div className="bg-(--text-disabled) w-24 h-7 animate-pulse" />
              <div className="bg-(--text-disabled) w-100 h-6 animate-pulse mt-1" />
            </>

            <div className="flex justify-between items-center">
              <div className="bg-(--text-disabled) w-17 h-8 animate-pulse" />
              <div className="flex items-center gap-2 bg-(--bg-disabled) p-2">
                <div className="p-2 bg-(--bg)">
                  <Minus />
                </div>
                <p className="w-5 text-center">1</p>
                <div className="p-2 bg-(--bg)">
                  <Plus />
                </div>
              </div>
            </div>
          </section>

          {/* 옵션 정보 */}
          <section>
            {Array.from({ length: 4 }).map((_, index) => (
              <div key={index} className="py-5">
                <div className="flex justify-between items-center">
                  <div className="flex items-center gap-4">
                    <div className="bg-(--text-disabled) w-7 h-4.5 animate-pulse" />
                    <div className="w-8.5 h-7.5 border border-(--secondary) bg-(--secondary)" />
                  </div>
                </div>

                {/* 옵션 */}
                <ul className="grid grid-cols-[repeat(auto-fit,minmax(200px,1fr))] gap-4 mt-2">
                  <li>
                    <div className="w-full h-16.5 py-2 border border-(--border) bg-(--bg)" />
                  </li>
                  <li>
                    <div className="w-full h-16.5 py-2 border border-(--border) bg-(--bg)" />
                  </li>
                </ul>
              </div>
            ))}
          </section>
        </>
      </Wrap>

      <Footer>
        <>
          <div>
            <h3 className="text-(--text-disabled)">합계금액</h3>
            <strong className="text-lg">0원</strong>
          </div>
          <div className="flex items-center">
            <div className="border border-(--bg) bg-(--bg) text-(--cancel) py-2 px-4 text-center">
              취소
            </div>
            <div className="border border-(--bg) text-(--bg) py-2 px-4 ml-2 text-center">
              담기
            </div>
          </div>
        </>
      </Footer>
    </>
  );
}
