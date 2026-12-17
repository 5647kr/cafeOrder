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

export function calculateTotalPrice(cartMenu: CartMenu[]) {
  const totalPrice = cartMenu.reduce((total, menu) => {
    // 선택 옵션 가격 합계
    const optionPrice = menu.selectOpt.reduce((sum, opt) => {
      return sum + opt.prices.reduce((priceSum, price) => priceSum + price, 0);
    }, 0);

    // (상품 가격 + 옵션 가격) × 수량
    const menuTotal = (menu.price + optionPrice) * menu.amount;

    return total + menuTotal;
  }, 0);

  return totalPrice;
}
