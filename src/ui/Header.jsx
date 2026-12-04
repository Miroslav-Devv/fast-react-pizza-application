import { Link } from "react-router-dom";
import { useSelector } from "react-redux";
import SearchOrder from "../features/order/SearchOrder";
import Username from "../features/user/Username";
import LinkButton from "./LinkButton";
import { getOrders } from "../features/user/userSlice";

function Header() {
  const orders = useSelector(getOrders);

  return (
    <header className="flex items-center justify-between border-b border-stone-200 bg-yellow-500 px-4 py-3 uppercase sm:px-6">
      <Link to="/" className="text-xs sm:text-base md:tracking-widest">
        Fast React Pizza Co.
      </Link>
      <SearchOrder />
      <div className="flex gap-2">
        {orders.length > 0 && (
          <LinkButton
            to="/orders"
            customClassName="text-xs font-semibold hover:underline sm:text-sm"
          >
            My orders
          </LinkButton>
        )}

        <Username />
      </div>
    </header>
  );
}

export default Header;
