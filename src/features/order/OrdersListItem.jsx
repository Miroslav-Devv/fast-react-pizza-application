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
  const isDelivered = status === "delivered";
  const deliveryIn = calcMinutesLeft(estimatedDelivery);
  const totalPrice = formatCurrency(orderPrice + priorityPrice);
  const items = (cart ?? [])
    .map(({ quantity, name }) => `${quantity}× ${name}`)
    .join(", ");

  let deliveryText = "Delivered";
  if (!isDelivered) {
    deliveryText =
      deliveryIn >= 0
        ? `Only ${deliveryIn} minutes left 😃`
        : "Should have arrived";
  }

  return (
    <div className="flex flex-col gap-1 border border-stone-200 bg-white p-5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h3 className="text-base font-semibold">Order #{id}</h3>
        <div className="flex gap-2">
          {priority && (
            <span className="rounded-full bg-red-500 px-3 py-1 text-sm font-semibold text-red-50 uppercase">
              Priority
            </span>
          )}
          <span
            className={`rounded-full px-3 py-1 text-sm font-semibold uppercase ${
              isDelivered
                ? "bg-stone-500 text-stone-50"
                : "bg-green-500 text-green-50"
            }`}
          >
            {status} order
          </span>
        </div>
      </div>

      <p className="text-sm text-stone-500 capitalize italic">{items}</p>

      <hr className="my-2 border-stone-200" />

      <div className="flex flex-wrap items-center justify-between gap-2">
        <p>{deliveryText}</p>
        <div className="flex items-center gap-4">
          <span className="font-semibold">{totalPrice}</span>
          <LinkButton to={`/order/${id}`}>Details →</LinkButton>
        </div>
      </div>
    </div>
  );
}

export default OrdersListItem;
