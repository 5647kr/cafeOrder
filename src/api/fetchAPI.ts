const BASEURL = "http://localhost:5173/api";

export async function fetchMenus(): Promise<Menus[]> {
  const response = await fetch(`${BASEURL}/menus`);

  if (!response.ok) throw new Error("Failed to Fetch Data");

  const data: Menus[] = await response.json();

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
