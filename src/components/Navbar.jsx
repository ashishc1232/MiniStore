import { Link } from "react-router-dom";
import { useSelector } from "react-redux";

export default function Navbar() {

  const items = useSelector(state => state.cart.items);

  const totalQty = items.reduce(
    (sum, item) => sum + item.quantity,
    0
  );

  return (

    <div className="flex justify-between items-center px-6 py-4 bg-black text-white">

      <Link to="/" className="text-xl font-bold">
        MiniStore
      </Link>

      <Link to="/cart" className="relative">

        Cart

        {totalQty > 0 && (

          <span
            className="absolute -top-2 -right-4 bg-red-500 text-xs px-2 py-0.5 rounded-full"
          >
            {totalQty}
          </span>

        )}

      </Link>

    </div>

  );

}