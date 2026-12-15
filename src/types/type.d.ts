type Categories = string[];

interface Menus {
  id: number;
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
  lables: string[];
  prices: number[];
}
