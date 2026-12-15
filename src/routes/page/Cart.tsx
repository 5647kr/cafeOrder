import { Link } from "react-router";
import { Header } from "../../components/Common";
import { CircleChevronLeft } from "lucide-react";

export default function Cart() {
  return (
    <>
      <Header>
        <Link to="/menu" className="flex items-center gap-2">
          <CircleChevronLeft />
          <p>메뉴 더 담기</p>
        </Link>
        <p>장바구니</p>
      </Header>
    </>
  );
}
