const BASEURL = "http://localhost:5173/api";

export async function fetchMenus(): Promise<Menus[]> {
  const response = await fetch(`${BASEURL}/menus`);

  if (!response.ok) throw new Error("Failed to Fetch Data");

  const data: Menus[] = await response.json();

  return data;
}

export async function fetchMenu(id: string): Promise<Menu> {
  const response = await fetch(`${BASEURL}/menu/${id}`);

  if (!response.ok) throw new Error("Failed to Fetch Data");

  const data: Menu = await response.json();

  return data;
}

export async function fetchCategory(): Promise<Categories[]> {
  const response = await fetch(`${BASEURL}/categories`);

  if (!response.ok) throw new Error("Failed to Fetch Data");

  const data: Categories[] = await response.json();

  return data;
}

export async function fetchOptions(): Promise<Options[]> {
  const response = await fetch(`${BASEURL}/options`);

  if (!response.ok) throw new Error("Failed to Fetch Data");

  const data: Options[] = await response.json();

  return data;
}

export async function fetchCartTotal(cartMenu: CartMenu[]) {
  const response = await fetch("/api/cart/total", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ cartMenu }),
  });

  if (!response.ok) {
    throw new Error("총 금액 계산 실패");
  }

  return response.json();
}

export async function requestOrder(order: CartMenu[]): Promise<Order> {
  console.log(order);
  const response = await fetch(`${BASEURL}/orders`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      items: order,
    }),
  });

  if (!response.ok) {
    throw new Error("주문에 실패했습니다.");
  }

  const data = await response.json();

  return {
    status: response.status,
    data,
  };
}

export async function fetchOrder(orderId: string) {
  const response = await fetch(`${BASEURL}/orders/${orderId}`);

  if (!response.ok) throw new Error("Failed to Fetch OrderData");

  const data = await response.json();

  return data;
}
