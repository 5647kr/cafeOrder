# ☕ CafeOrder

> **React와 TypeScript, Hono를 활용한 카페 키오스크 주문 서비스입니다.**  
> 사용자는 매장 또는 포장 방식을 선택하고, 메뉴와 옵션을 직접 구성한 뒤 장바구니에서 주문을 접수할 수 있습니다.

<br />


## 📑 목차

1. [프로젝트 소개](#1-프로젝트-소개)
2. [기술 스택 및 도구](#2-기술-스택-및-도구)
3. [주요 기능](#3-주요-기능)
4. [트러블슈팅 및 성능 최적화](#4-트러블슈팅-및-성능-최적화)
5. [폴더 구조](#5-폴더-구조)

<br />

## 1. 프로젝트 소개

- **프로젝트명**: CafeOrder
- **개발 기간**: UI 제어 한계를 보완하기 위해 Store 단에서의 재고 상한선 Validation 추가.
- **참여 인원**: 1인 (개인 프로젝트)
- **담당 역할**: 기획, 디자인, 프론트엔드 개발, API 구현
- **프론트엔드**: React, TypeScript
- **백엔드**: Hono
- **상태관리**: Zustand
- **스타일링**: Tailwind CSS

<br />

### 프로젝트 목표
- 키오스크의 실제 주문 흐름을 고려한 사용자 인터페이스 구현
- 메뉴별 서로 다른 옵션을 선택하고 가격을 반영하는 기능 구현
- Zustand를 활용한 장바구니 상태 관리 및 데이터 유지
- Hono API를 통한 메뉴 조회, 금액 계산, 주문 접수 구

<br />

## 2. 기술 스택 및 도구

| 구분 | 기술 스택 |
| :--- | :--- |
| **Frontend** | <img src="https://img.shields.io/badge/React-61DAFB?style=flat-square&logo=React&logoColor=black"/> <img src="https://img.shields.io/badge/TypeScript-3178C6?style=flat-square&logo=TypeScript&logoColor=white"/> <img src="https://img.shields.io/badge/React_Router-CA4245?style=flat-square&logo=React-Router&logoColor=white"/> <img src="https://img.shields.io/badge/Tailwind_CSS-06B6D4?style=flat-square&logo=Tailwind-CSS&logoColor=white"/> |
| **State Management** | <img src="https://img.shields.io/badge/Zustand-2C51C1?style=flat-square&logo=zustand&logoColor=white"/> |
| **Backend & Database** | <img src="https://img.shields.io/badge/Hono-3ECF8E?style=flat-square&logo=Hono&logoColor=white"/> |
| **Tooling & IDE** | <img src="https://img.shields.io/badge/Git-F05032?style=flat-square&logo=Git&logoColor=white"/> <img src="https://img.shields.io/badge/GitHub-181717?style=flat-square&logo=GitHub&logoColor=white"/> <img src="https://img.shields.io/badge/VS_Code-007ACC?style=flat-square&logo=Visual-Studio-Code&logoColor=white"/> <img src="https://img.shields.io/badge/Figma-F24E1E?style=flat-square&logo=Figma&logoColor=white"/> |

<br />

### 아키텍처

```
Client (React + Vite)
│
├── Routing
│   └── React Router
│
├── State Management
│   ├── useState
│   └── Zustand + Persist
│
├── UI
│   └── Tailwind CSS / Lucide React
│
└── API Communication
    └── Fetch API
          │
          ▼
      Hono API
          │
          ├── GET  /api/categories
          ├── GET  /api/menus
          ├── GET  /api/menu/:id
          ├── GET  /api/options
          ├── POST /api/cart/total
          ├── POST /api/orders
          └── GET  /api/orders/:orderId
```

<br />

## 3. 주요 기능

### 주문 방식 선택
- 매장 또는 포장 중 주문 방식 선택
- 선택한 주문 방식은 Zustand 상태로 관리
- 메뉴 페이지로 이동하여 주문 진행

### 메뉴 탐색
- 커피, 음료, 디저트 카테고리 제공
- 카테고리별 메뉴 목록 조회
- 메뉴 상세 페이지에서 상품 정보 확인
- 데이터 로딩 중 Skeleton UI 제공

### 메뉴 옵션 선택
- 메뉴별 제공되는 옵션을 구분하여 표시
- 단일 선택 및 다중 선택 옵션 지원
- 옵션별 최대 선택 개수 제한
- 옵션 선택에 따른 추가 금액 계산
- 메뉴 수량 조절 및 장바구니 추가

### 장바구니
- 선택한 메뉴와 옵션 정보 저장
- 동일한 메뉴와 옵션 조합을 다시 담으면 수량만 증가
- 서로 다른 옵션 조합은 별도 항목으로 관리
- 개별 메뉴 삭제 및 수량 변경
- Zustand Persist를 이용한 새로고침 후 장바구니 상태 유지

### 주문 접수
- 장바구니 메뉴 데이터를 Hono API로 전달
- 서버에서 주문 총액 계산(함수로 구현)
- 주문 번호 및 고유 주문 ID 생성
- 주문 접수 결과 반환
- 주문 ID를 이용한 주문 정보 조회
- 주문 완료 화면에서 주문 내역 확인

<br />

## 4. 트러블슈팅 및 성능 최적화

### ISSUE 1. 메뉴 ID와 장바구니 ID의 역할 혼동
> **문제 상황**
> 초기에는 메뉴 ID를 장바구니 항목의 식별자로 사용했습니다. 하지만 동일한 메뉴라도 선택한 옵션이 다르면 별개의 장바구니 항목으로 관리해야했으나 메뉴 ID를 기준으로 삭제 대상을 구분하면서, 동일한 메뉴의 다른 옵션 조합까지 함께 영향을 받아 삭제되는 문제가 발생했습니다.

- **원인 분석**
  - 메뉴 ID: 상품 자체를 식별하는 값
  - 장바구니 ID: 장바구니에 담길 개별 항목을 식별하는 값
    서로 다른 목적의 식별자를 동일하게 사용한 것이 원인
- **해결 방안**
  - 메뉴 ID와 장바구니 항목의 ID를 분리했습니다.
  - 장바구니에 추가할 때마다 별도의 고유ID를 생성해 각 항목을 독립적으로 관리하도록 수정했습니다.

<br />

### ISSUE 2. 동일한 메뉴와 옵션 조합의 중복 추가 문제
> **문제 상황**
> 동일한 메뉴와 옵션 조합을 다시 장바구니에 추가했을 때, 기존 항목의 수량이 증가하지 않고 새로운 항목으로 추가되는 문제가 발생했습니다.

- **원인 분석**
  - 장바구니에 새로운 메뉴를 추가하기 전에 기존 항목과 동일한 메뉴 및 옵션 조합이 존재하는지 확인하는 과정이 필요했습니다.
- **해결 방안**
  - find()를 사용해 메뉴명과 선택 옵션 배열을 비교하고, 동일한 항목이 존재하는지 확인하도록 구현했습니다.
  - 동일한 항목이 존재하면 map()을 통해 해당 항목의 수량만 증가시키고, 존재하지 않으면 새로운 메뉴를 추가하도록 처리했습니다.
```
setCartMenu: (menu) => {
  set((state) => {
    const existedMenu = state.cartMenu.find(
      (item) =>
        item.title === menu.title &&
        JSON.stringify(item.selectOpt) === JSON.stringify(menu.selectOpt),
    );

    if (existedMenu) {
      return {
        cartMenu: state.cartMenu.map((item) =>
          item.id === existedMenu.id
            ? { ...item, amount: item.amount + menu.amount }
            : item,
        ),
      };
    }

    return {
      cartMenu: [...state.cartMenu, menu],
    };
  });
},
```

<br />

### ISSUE 3. 옵션 최대 선택 개수를 초과하는 문제
> **문제 상황**
> 다중 선택 옵션에서 지정된 최대 선택 개수를 초과하는 상황에 대한 처리가 필요했습니다.

- **원인 분석**
  - 옵션 선택 상태를 변경하기 전에 최대 선택 개수를 확인하는 조건 처리가 필요했습니다.
- **해결 방안**
  - 옵션별 최대 선택 개수를 기준으로 현재 선택 개수를 확인하고, 제한을 초과하는 경우 선택 상태가 변경되지 않도록 조건을 추가했습니다.

<br />

### ISSUE 4. 배열 길이를 이용한 ID 생성으로 인한 중복
> **문제 상황** <br />
> 초기에는 장바구니 배열의 길이를 이용해 항목 ID를 생성했습니다. <br />
> [cart-1, cart-2, cart-3] <br />
> 중간 항목을 삭제하면 배열 길이가 줄어들기 때문에, 신규 항목을 추가할 때 기존 ID와 중복되는 문제가 발생했습니다. <br />
> [cart-1, cart-3] <br />
> 이후 배열 길이를 기준으로 ID를 생성하면 기존 cart-3과 중복될 수 있었습니다. <br />
> [cart-1, cart-3, cart-3]

- **원인 분석**
  - 배열의 길이는 현재 항목의 개수를 나타내는 값이며, 고유한 식별자를 보장하지 않습니다
- **해결 방안**
  - 배열 길이를 이용한 ID 생성을 제거하고 crypto.randomUUID()를 사용하도록 변경했습니다.


<br />


## 5. 주문 데이터 처리

### 주문 처리 흐름
1. 사용자 메뉴 선택
2. 옵션 및 수량 설정
3. Zustand 장바구니 저장
4.  POST / api/orders
5.  Hono 서버에서 주문 금액 계산
6.  주문 ID 및 주문 번호 생성
7.  HTTP 201 Created
8.  주문 완료 페이지 이동
9.  GET /api/orders/:orderId
10.  주문 내역 조회

### 서버 측 주문 금액 계산
프론트엔드에서 전달한 총 금액을 사용하지 않고, Hono서버에서 주문 항목을 기준으로 총액을 다시 계산하도록 구현했습니다.

<br />

## 6. 폴더 구조

```
caffeeorder/
├── public/
│
├── src/
│   ├── api/
│   │   └── fetchAPI.ts
│   │
│   ├── components/
│   │   ├── CartItem.tsx
│   │   ├── Common.tsx
│   │   ├── MenuItem.tsx
│   │   ├── OrderFooter.tsx
│   │   └── Skeleton.tsx
│   │
│   ├── lib/
│   │   └── priceFuc.ts
│   │
│   ├── routes/
│   │   ├── layout/
│   │   │   └── Default.tsx
│   │   └── page/
│   │       ├── Home.tsx
│   │       ├── Menu.tsx
│   │       ├── Detail.tsx
│   │       ├── Cart.tsx
│   │       └── Order.tsx
│   │
│   ├── store/
│   │   ├── useCartStore.ts
│   │   └── useCategoryStore.ts
│   │
│   ├── style/
│   ├── types/
│   ├── App.tsx
│   └── main.tsx
│
├── server.mjs
├── vite.config.ts
└── package.json

```
<br />

## 6. 실행 방법

1. 프로젝트 클론

git clone https://github.com/5647kr/cafeOrder.git
 <br />
cd cafeorder

2. 패키지 설치

npm install

3. 개발 서버 실행

npm run dev

Vite 개발 서버에서 React와 Hono API를 함께 실행합니다.

<br />

## 6. 성장 포인트 및 회고
이번 프로젝트에서는 화면 구현뿐 아니라 사용자 입력에 따른 데이터 변화와 장바구니 상태 관리에 집중했습니다.

### 데이터 식별자의 역할 이해
메뉴 ID와 장바구니 ID를 분리하면서 데이터의 목적에 따라 식별자를 구분해야 한다는 점을 배웠습니다.

### 상태 변경 전 조건 검증
동일한 메뉴와 옵션 조합을 확인하고 옵션 최대 선택 개수를 제한하는 과정을 구현하면서, 상태를 변경하기 전에 조건을 검증하는 것이 중요하다는 점을 경험했습니다.

### 프론트엔드와 백엔드의 책임 분리
Hono API를 통해 메뉴 및 옵션 데이터를 제공하고, 주문 금액을 서버에서 계산하도록 구성하면서 클라이언트와 서버의 역할을 구분하는 경험을 했습니다.
