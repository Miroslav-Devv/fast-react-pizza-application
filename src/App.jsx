import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Home from "./ui/Home";
import Menu from "./features/menu/Menu";
import Cart from "./features/cart/Cart";
import CreateOrder from "./features/order/CreateOrder";
import Order, { orderLoader } from "./features/order/Order";
import AppLayout from "./ui/AppLayout";
import { menuLoader } from "./features/menu/Menu";
import Error from "./ui/Error";
import { postOrderAction } from "./features/order/CreateOrder";
import { updateOrderAction } from "./features/order/UpdatePriority";
import OrdersList, { ordersListLoader } from "./features/order/OrdersList";

const router = createBrowserRouter([
  {
    element: <AppLayout />,
    errorElement: <Error />,
    children: [
      {
        errorElement: <Error />,
        children: [
          { path: "/", element: <Home /> },
          { path: "/menu", element: <Menu />, loader: menuLoader },
          { path: "/cart", element: <Cart /> },
          {
            path: "/orders",
            element: <OrdersList />,
            loader: ordersListLoader,
          },
          {
            path: "/order/new",
            element: <CreateOrder />,
            action: postOrderAction,
          },
          {
            path: "/order/:orderId",
            element: <Order />,
            loader: orderLoader,
            action: updateOrderAction,
          },
        ],
      },
    ],
  },
]);

function App() {
  return <RouterProvider router={router} />;
}

export default App;
