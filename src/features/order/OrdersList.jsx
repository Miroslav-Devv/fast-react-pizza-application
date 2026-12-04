import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useLoaderData } from "react-router-dom";
import OrdersListItem from "./OrdersListItem";
import LinkButton from "../../ui/LinkButton";
import { getOrders, updateOrders } from "../user/userSlice";
import { getOrder } from "../../services/apiRestaurant";
import store from "../../store";

function OrdersList() {
  const dispatch = useDispatch();
  const orders = useSelector(getOrders);
  const updatedOrders = useLoaderData();

  useEffect(() => {
    dispatch(updateOrders(updatedOrders));
  }, [updatedOrders, dispatch]);

  if (!orders.length) {
    return (
      <div className="px-4 py-6">
        <LinkButton to="/menu">&larr; Back to menu</LinkButton>
        <p className="mt-4 text-2xl font-semibold">No orders yet</p>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-4 px-4 py-6">
      <h2 className="text-xl font-semibold">Your orders</h2>
      <div className="flex flex-col gap-4">
        {orders.map((item) => (
          <OrdersListItem
            key={item.id}
            id={item.id}
            status={item.status}
            priority={item.priority}
            orderPrice={item.orderPrice}
            priorityPrice={item.priorityPrice}
            estimatedDelivery={item.estimatedDelivery}
            cart={item.cart}
          />
        ))}
      </div>
    </div>
  );
}

export default OrdersList;

export const ordersListLoader = async () => {
  const orders = store.getState().user.orders;

  return Promise.all(
    orders.map(async (order) => {
      if (order.status !== "preparing") return order;

      try {
        const updatedOrder = await getOrder(order.id);

        return {
          ...order,
          status: updatedOrder.status,
          priority: updatedOrder.priority,
          orderPrice: updatedOrder.orderPrice,
          priorityPrice: updatedOrder.priorityPrice,
          estimatedDelivery: updatedOrder.estimatedDelivery,
        };
      } catch {
        return order;
      }
    }),
  );
};
