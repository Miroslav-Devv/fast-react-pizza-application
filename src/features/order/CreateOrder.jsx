import { useState } from "react";
import { Form, redirect, useActionData, useNavigation } from "react-router-dom";
import { createOrder } from "../../services/apiRestaurant";
import Button from "../../ui/Button";
import { useDispatch, useSelector } from "react-redux";
import { clearCart, getCart, getTotalCartPrice } from "../cart/cartSlice";
import EmptyCart from "../cart/EmptyCart";
import store from "../../store";
import { formatCurrency, PRIORITY_RATE } from "../../utils/helpers";
import { addOrders, fetchAddress } from "../user/userSlice";

const isValidPhone = (str) =>
  /^\+?\d{1,4}?[-.\s]?\(?\d{1,3}?\)?[-.\s]?\d{1,4}[-.\s]?\d{1,4}[-.\s]?\d{1,9}$/.test(
    str,
  );

function CreateOrder() {
  const [withPriority, setWithPriority] = useState(false);
  const [addressInput, setAddressInput] = useState(null);
  const dispatch = useDispatch();
  const formState = useNavigation();
  const actionError = useActionData();
  const { status, username, address, error, position } = useSelector(
    (state) => state.user,
  );

  const displayedAddress = addressInput ?? address;

  const isSubmitting = formState.state !== "idle";

  const cart = useSelector(getCart);
  const totalCartPrice = useSelector(getTotalCartPrice);
  const priorityPrice = withPriority ? totalCartPrice * PRIORITY_RATE : 0;
  const totalPrice = totalCartPrice + priorityPrice;
  const isLoadingAddress = status === "loading";

  if (!cart.length && !isSubmitting) {
    return <EmptyCart />;
  }

  return (
    <div className="px-4 py-6">
      <h2 className="mb-8 text-xl font-semibold">
        Ready to order? Let&apos;s go!
      </h2>

      <Form method="POST">
        <div className="mb-5 flex flex-col gap-2 sm:flex-row sm:items-center">
          <label htmlFor="customer" className="sm:basis-40">
            First Name
          </label>
          <input
            id="customer"
            className="input grow"
            type="text"
            name="customer"
            required
            defaultValue={username}
          />
        </div>

        <div className="mb-5 flex flex-col gap-2 sm:flex-row sm:items-center">
          <label htmlFor="phone" className="sm:basis-40">
            Phone number
          </label>
          <div className="grow">
            <input
              id="phone"
              className="input w-full"
              type="tel"
              name="phone"
              required
            />
            {actionError?.phoneError && (
              <p className="mt-2 rounded-md bg-red-100 p-2 text-xs text-red-700">
                {actionError.phoneError}
              </p>
            )}
          </div>
        </div>

        <div className="mb-5 flex flex-col gap-2 sm:flex-row sm:items-center">
          <label htmlFor="address" className="sm:basis-40">
            Address
          </label>
          <div className="relative grow">
            <input
              id="address"
              disabled={isLoadingAddress}
              onChange={(e) => {
                setAddressInput(e.target.value);
              }}
              className={`input w-full ${isLoadingAddress ? "bg-gray-100 transition-none" : ""}`}
              type="text"
              name="address"
              required
              value={displayedAddress}
            />
            <input
              type="hidden"
              name="position"
              value={
                position ? `${position.latitude}, ${position.longitude}` : ""
              }
            />
            {error ? (
              <p className="mt-2 rounded-md bg-red-100 p-2 text-xs text-red-700">
                {error}
              </p>
            ) : null}
          </div>
        </div>
        <div className="flex justify-center">
          <Button
            disabled={isLoadingAddress}
            type="small"
            onClick={(e) => {
              e.preventDefault();
              setAddressInput(null);
              dispatch(fetchAddress());
            }}
          >
            Get position
          </Button>
        </div>
        <div className="mt-5 mb-12 flex items-center gap-5">
          <input
            className="h-6 w-6 accent-yellow-400 focus:ring focus:ring-yellow-400 focus:ring-offset-2 focus:outline-none"
            type="checkbox"
            name="priority"
            id="priority"
            value={withPriority}
            onChange={(e) => setWithPriority(e.target.checked)}
          />
          <label className="font-medium" htmlFor="priority">
            Want to give your order priority?
          </label>
        </div>

        {actionError?.formError && (
          <p className="mb-4 rounded-md bg-red-100 p-2 text-xs text-red-700">
            {actionError.formError}
          </p>
        )}

        <div>
          <Button disabled={isSubmitting || isLoadingAddress} type="primary">
            {isSubmitting
              ? "Placing order..."
              : `Order now from ${formatCurrency(totalPrice)}`}
          </Button>
        </div>
        <input type="hidden" name="cart" value={JSON.stringify(cart)} />
      </Form>
    </div>
  );
}

export const postOrderAction = async ({ request }) => {
  const formData = await request.formData();
  const data = Object.fromEntries(formData);

  const order = {
    ...data,
    cart: JSON.parse(data.cart),
    priority: data.priority === "true",
  };

  const errors = {};

  if (!isValidPhone(order.phone)) {
    errors.phoneError = "Please enter a valid phone number.";
  }
  if (!order.cart.length) {
    errors.formError = "Your cart is empty.";
  }
  if (Object.keys(errors).length > 0) return errors;

  let newOrder;
  try {
    newOrder = await createOrder(order);
  } catch {
    return { formError: "We couldn't place your order. Please try again." };
  }

  store.dispatch(
    addOrders({
      id: newOrder.id,
      status: newOrder.status ?? "preparing",
      priority: newOrder.priority,
      orderPrice: newOrder.orderPrice,
      priorityPrice: newOrder.priorityPrice,
      estimatedDelivery: newOrder.estimatedDelivery,
      cart: newOrder.cart.map(({ pizzaId, name, quantity }) => ({
        pizzaId,
        name,
        quantity,
      })),
    }),
  );

  store.dispatch(clearCart());
  return redirect(`/order/${newOrder.id}`);
};

export default CreateOrder;
