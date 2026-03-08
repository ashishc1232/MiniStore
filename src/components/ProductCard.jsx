import { Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { addToCart } from "../features/cartSlice";
import toast from "react-hot-toast";

export default function ProductCard({ product }) {

  const dispatch = useDispatch();

  const items = useSelector(state => state.cart.items);

  const handleAdd = () => {

    const item = items.find(i => i.id === product.id);

    dispatch(addToCart(product));

    if (item) {
      toast.success("Quantity increased in cart");
    } else {
      toast.success("Product added to cart");
    }

  };

  return (

    <div className="border rounded-lg p-4 shadow hover:shadow-lg transition">

      <img
        src={product.thumbnail}
        className="h-40 mx-auto object-contain"
      />

      <h2 className="font-semibold mt-3">
        {product.title}
      </h2>

      <p className="text-gray-500">
        {product.brand}
      </p>

      <p className="text-green-600 font-bold">
        ₹ {product.price}
      </p>

      <div className="flex gap-2 mt-3">

        <Link
          to={`/product/${product.id}`}
          className="bg-gray-800 text-white px-3 py-2 flex-1 text-center"
        >
          Details
        </Link>

        <button
          onClick={handleAdd}
          className="bg-blue-500 text-white px-3 py-2 flex-1"
        >
          Add
        </button>

      </div>

    </div>

  );

}