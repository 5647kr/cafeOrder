export function priceFormate(price: number) {
  return price.toLocaleString("ko-KR");
}

export function priceCalculate(
  basicPrice: number,
  amount: number,
  opts: InitOpts[],
) {
  const optPrice = opts.flatMap((opt) => opt.prices).reduce((a, b) => a + b, 0);
  
  return (basicPrice + optPrice) * amount;
}
