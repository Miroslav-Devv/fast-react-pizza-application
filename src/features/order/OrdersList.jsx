import { useDispatch, useSelector } from "react-redux";
import OrdersListItem from "./OrdersListItem";
import { getOrders } from "../user/userSlice";
import { getOrder } from "../../services/apiRestaurant";
import { useLoaderData } from "react-router-dom";
import { useEffect } from "react";
import { updateOrders } from "../user/userSlice";
import store from "../../store";

function OrdersList() {
  const dispatch = useDispatch();
  const orders = useSelector(getOrders);
  const updatedOrders = useLoaderData();

  useEffect(() => {
    dispatch(updateOrders(updatedOrders));
  }, [updatedOrders, dispatch]);

  return (
    <div className="mt-6 flex flex-col gap-3">
      <h2 className="text-2xl font-bold">
        {orders.length ? "Your orders" : "You do not have any orders yet ("}
      </h2>
      <div className="flex flex-col gap-4">
        {orders.map((item) => {
          return (
            <OrdersListItem
              id={item.id}
              status={item.status}
              priority={item.priority}
              pizzas={item.pizzas}
              orderPrice={item.orderPrice}
              priorityPrice={item.priorityPrice}
              estimatedDelivery={item.estimatedDelivery}
              cart={item.cart}
              key={item.id}
            />
          );
        })}
      </div>
    </div>
  );
}

export default OrdersList;

export const ordersListLoader = async () => {
  const orders = store.getState().user.orders;

  return Promise.all(
    orders.map(async (order) => {
      if (order.status === "preparing") {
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
      } else {
        return order;
      }
    }),
  );
};

/*
{
    "status": "success",
    "data": {
        "customer": "123",
        "status": "delivered",
        "priority": true,
        "cart": [
            {
                "pizzaId": 1,
                "name": "Margherita",
                "quantity": 4,
                "unitPrice": 12,
                "totalPrice": 48,
                "addIngredients": [],
                "removeIngredients": []
            }
        ],
        "id": "KFXNIS",
        "estimatedDelivery": "2026-12-02T13:54:46.199Z",
        "orderPrice": 48,
        "priorityPrice": 10
    }
}
*/
