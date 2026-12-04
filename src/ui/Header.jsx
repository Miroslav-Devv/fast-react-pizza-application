import { Link } from "react-router-dom";
import SearchOrder from "../features/order/SearchOrder";
import Username from "../features/user/Username";
import LinkButton from "./LinkButton";
import { useSelector } from "react-redux";
import { getOrders } from "../features/user/userSlice";

function Header() {
  const orders = useSelector(getOrders);

  return (
    <header className="flex items-center justify-between border-b border-stone-200 bg-yellow-500 px-4 py-3 uppercase sm:px-6">
      <Link to="/" className="tracking-widest">
        Fast React Pizza Co.
      </Link>
      <SearchOrder />
      <div className="flex gap-2">
        {orders.length ? (
          <LinkButton
            to="/orders"
            customClassName="text-sm font-semibold tracking-wide hover:underline"
          >
            My orders
          </LinkButton>
        ) : (
          ""
        )}

        <Username />
      </div>
    </header>
  );
}

export default Header;
