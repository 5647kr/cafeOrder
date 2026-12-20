import { CakeSlice, Coffee, CupSoda, Minus, Plus } from "lucide-react";
import { Footer, Wrap } from "./Common";
export function DetailSkeleton({ category }: { category: string }) {
  return (
    <>
      <main className="flex-1 flex flex-col md:flex-row relative">
        {/* 이미지 */}
        <section className="flex-1 p-5 bg-(--frame) flex flex-col">
          <div className="w-1/2 mx-auto rounded-full p-2 border-5 border-(--accent)">
            <div className="bg-(--bg) rounded-full p-5">
              {category === "커피" && (
                <Coffee className="block w-60 h-66 mx-auto text-(--text-disabled)" />
              )}
              {category === "음료" && (
                <CupSoda className="block w-60 h-66 mx-auto text-(--text-disabled)" />
              )}
              {category === "디저트" && (
                <CakeSlice className="block w-60 h-66 mx-auto text-(--text-disabled)" />
              )}
            </div>
          </div>

          <div className="py-5">
            <div className="bg-(--text-disabled) w-24 h-7 animate-pulse" />
            <div className="bg-(--text-disabled) w-100 h-6 animate-pulse mt-1" />
          </div>

          <div className="mt-auto flex justify-between items-center">
            <strong className="text-3xl text-(--accent)">0원</strong>
            <div className="flex items-center gap-2 bg-(--secondary) p-2 text-(--bg)">
              <button type="button" className="p-2 bg-(--frame)">
                <Minus />
              </button>
              <p className="w-5 text-center font-bold">1</p>
              <button type="button" className="p-2 bg-(--frame)">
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
          {Array.from({ length: 4 }).map((_, index) => (
            <div key={index} className="py-5">
              <div className="flex justify-between items-center">
                <div className="flex items-center gap-4">
                  <div className="bg-(--text-disabled) w-7 h-4.5 animate-pulse" />
                  <div className="w-8.5 h-7.5 border border-(--secondary) bg-(--secondary)" />
                </div>
              </div>

              {/* 옵션 */}
              <ul className="grid grid-cols-[repeat(auto-fit,minmax(160px,1fr))] gap-4 mt-2">
                <li>
                  <div className="w-full h-16.5 py-2 border border-(--border) bg-(--bg)" />
                </li>
                <li>
                  <div className="w-full h-16.5 py-2 border border-(--border) bg-(--bg)" />
                </li>
              </ul>
            </div>
          ))}

          {/* 메뉴 금액 */}
          <div className="bg-(--bg) mt-auto flex justify-between items-center py-2">
            <div>
              <h3 className="text-(--text-disabled)">합계금액</h3>
              <strong className="text-lg">0 원</strong>
            </div>
            <div className="flex">
              <div className="border border-(--border) text-(--cancel) py-2 px-4">
                취소
              </div>
              <div className="border border-(--frame) bg-(--frame) text-(--bg) py-2 px-4 ml-2">
                담기
              </div>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}

export function OrderSkeleton() {
  return (
    <>
      <Wrap>
        <section className="py-5 w-1/2 flex flex-col items-center mx-auto gap-4">
          <strong className="text-3xl">주문이 완료되었습니다.</strong>

          {/* 주요 정보 */}
          <div className="w-full bg-(--secondary) text-(--bg) p-5 flex flex-col items-center gap-2">
            {/* 매장 or 포장 */}
            <div className="bg-(--accent-sub) w-26.5 h-11" />
            <h1>주문번호</h1>
            <strong className="text-3xl">Order-000</strong>
            예상 대기시간 약 5분
          </div>

          {/* 주문 내역 */}
          <div className="w-full border border-(--border) p-5">
            {/* 이용방법 */}
            <div className="flex justify-between items-center py-2">
              <h2 className="text-(--text-sub)">이용방법</h2>
              <div className="bg-(--text-disabled) w-7.5 h-7 animate-pulse" />
            </div>
            {/* 주문 내역 */}
            <div className="border-t border-b-2 border-(--border) py-2">
              <ul className="flex flex-col gap-2">
                {Array.from({ length: 3 }).map((_, index) => (
                  <li key={index} className="flex justify-between items-center">
                    <div className="bg-(--text-disabled) w-25 h-6 animate-pulse" />
                    <div className="bg-(--text-disabled) w-25 h-7 animate-pulse" />
                  </li>
                ))}
              </ul>
            </div>
            {/* 총 결제 금액 */}
            <div className="py-2 flex justify-between items-center">
              <h2 className="text-xl font-bold">합계금액</h2>
              <div className="bg-(--text-disabled) w-25 h-8 animate-pulse" />
            </div>
          </div>

          {/* 안내문 */}
          <div>
            <p className="text-(--text-sub) text-sm text-center">
              번호가 호출되면 픽업대에서 받아가세요.
            </p>
            <p className="text-(--text-sub) text-sm text-center">
              10초 후 처음 화면으로 돌아갑니다.
            </p>
          </div>
        </section>
      </Wrap>

      <Footer>
        <div className="border border-(--bg) text-(--bg) py-2 px-4 ml-auto">
          처음으로
        </div>
      </Footer>
    </>
  );
}
