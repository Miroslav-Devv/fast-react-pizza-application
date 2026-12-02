import Button from "./Button";
import { deleteItem } from "../features/cart/cartSlice";
import { useDispatch } from "react-redux";

function DeleteItem({ id }) {
  const dispatch = useDispatch();

  const handleDelete = () => {
    dispatch(deleteItem(id));
  };

  return (
    <Button type="small" onClick={handleDelete}>
      Delete
    </Button>
  );
}

export default DeleteItem;
