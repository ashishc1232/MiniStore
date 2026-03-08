import { useSelector, useDispatch } from "react-redux";
import {
  removeFromCart,
  increaseQty,
  decreaseQty
} from "../features/cartSlice";

export default function Cart() {

  const items = useSelector(state => state.cart.items);

  const dispatch = useDispatch();

  const total = items.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  return (

    <div className="p-10">

      <h1 className="text-2xl mb-6">
        Shopping Cart
      </h1>

      {items.map(item => (

        <div
          key={item.id}
          className="flex justify-between border p-4 mb-3"
        >

          <div>

            <h2>{item.title}</h2>

            <p>₹ {item.price}</p>

          </div>

          <div className="flex gap-2 items-center">

            <button
              onClick={() => {
                dispatch(decreaseQty(item.id));
                toast("Quantity decreased");
              }}
              className="px-3 bg-gray-200"
            >
              -
            </button>

            {item.quantity}

            <button
              onClick={() => {
                dispatch(increaseQty(item.id));
                toast.success("Quantity increased");
              }}
              className="px-3 bg-gray-200"
            >
              +
            </button>

            <button
              onClick={() => {
                dispatch(removeFromCart(item.id));
                toast.error("Item removed from cart");
              }}
              className="bg-red-500 text-white px-3"
            >
              Remove
            </button>

          </div>

        </div>

      ))}

      <h2 className="text-xl mt-6">
        Total: ₹ {total}
      </h2>

    </div>

  );

}