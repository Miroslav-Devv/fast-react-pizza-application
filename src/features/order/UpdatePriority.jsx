import { useFetcher } from "react-router-dom";
import Button from "../../ui/Button";
import { updateOrder } from "../../services/apiRestaurant";

function UpdatePriority() {
  const fetcher = useFetcher();

  return (
    <fetcher.Form method="PATCH">
      <Button type="primary">Make priority</Button>
    </fetcher.Form>
  );
}

export const updateOrderAction = async ({ request, params }) => {
  console.log(request);
  console.log(params);

  await updateOrder(params.orderId, { priority: true });

  return null;
};

export default UpdatePriority;
