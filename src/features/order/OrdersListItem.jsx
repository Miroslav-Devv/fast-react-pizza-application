import LinkButton from "../../ui/LinkButton";
import { calcMinutesLeft, formatCurrency } from "../../utils/helpers";

function OrdersListItem({
  id,
  status,
  orderPrice,
  priorityPrice,
  priority,
  estimatedDelivery,
  cart,
}) {
  const deliveryIn = calcMinutesLeft(estimatedDelivery);
  const totalPrice = formatCurrency(orderPrice + priorityPrice);

  return (
    <div className="flex flex-col gap-1 border border-stone-200 bg-white p-5">
      <div className="flex w-full justify-between">
        <h3 className="text-base font-semibold">Order #{id}</h3>
        <div className="flex gap-2">
          {priority && (
            <span className="rounded-full bg-red-500 px-3 py-1 text-sm font-semibold text-red-50 uppercase">
              Priority
            </span>
          )}
          <span className="rounded-full bg-green-500 px-3 py-1 text-sm font-semibold text-green-50 uppercase">
            {status} order
          </span>
        </div>
      </div>
      <span className="text-sm text-stone-500 capitalize italic">
        {cart?.map(({ pizzaId, quantity, name }, i) => {
          return (
            <span className="px-1 text-sm" key={pizzaId}>
              {quantity}x {name}
              {cart.length - 1 === i ? "" : ","}
            </span>
          );
        })}
      </span>
      <hr className="my-2 border-stone-200" />
      <div className="flex justify-between">
        <p>
          {deliveryIn >= 0
            ? `Only ${deliveryIn} minutes left 😃`
            : "Should have arrived"}
        </p>
        <div className="flex items-center gap-4">
          <span className="font-semibold">{totalPrice}</span>
          <LinkButton to={`/order/${id}`}>Details →</LinkButton>
        </div>
      </div>
    </div>
  );
}

export default OrdersListItem;
