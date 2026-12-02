import { useDispatch } from "react-redux";
import Button from "../../ui/Button";
import { decreaseItemQuantity, increaseItemQuantity } from "./cartSlice";

function UpdateItemQuantity({ id, quantity }) {
  const dispatch = useDispatch();

  const handleDecrease = () => {
    dispatch(decreaseItemQuantity(id));
  };

  const handleIncrease = () => {
    dispatch(increaseItemQuantity(id));
  };

  return (
    <div className="flex gap-1">
      <Button type="round" onClick={handleDecrease}>
        -
      </Button>
      <p>{quantity}</p>
      <Button type="round" onClick={handleIncrease}>
        +
      </Button>
    </div>
  );
}

export default UpdateItemQuantity;
