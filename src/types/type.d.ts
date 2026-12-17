type Categories = string;

interface Menus {
  id: string;
  category: string;
  title: string;
  price: number;
  iconImg: string;
}

interface Menu extends Menus {
  description: string;
  optionIds: number[];
}

interface Options {
  id: number;
  name: string;
  labels: string[];
  prices: number[];
  require: boolean;
  maxSelect: number;
  default: string;
}

interface InitOpts {
  id: number;
  name: string;
  labels: string[];
  prices: number[];
}

interface CartMenu {
  id: string;
  title: string;
  price: number;
  amount: number;
  iconImg: string;
  selectOpt: SelectOpts[];
}

interface SelectOpts {
  id: number;
  name: string;
  labels: string[];
  prices: number[];
}

interface Order {
  status: number;
  data: {
    message: string;
    order: OrderMenu;
  };
}

interface OrderMenu {
  orderId: string;
  orderNumber: string;
  totalPrice: number;
  items: CartMenu[];
  createdAt: string;
}
