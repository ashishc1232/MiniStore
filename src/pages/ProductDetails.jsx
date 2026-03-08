import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";

import { useDispatch } from "react-redux";
import { addToCart } from "../features/cartSlice";
import { fetchProductById } from "../services/ProductApi";

export default function ProductDetails() {

  const { id } = useParams();

  const [product, setProduct] = useState(null);

  const dispatch = useDispatch();

  useEffect(() => {

    fetchProductById(id).then(data => {
      setProduct(data);
    });

  }, [id]);

  if (!product) return <p className="p-10">Loading...</p>;

  return (

    <div className="p-10 flex gap-10">

      <img
        src={product.thumbnail}
        className="h-64"
      />

      <div>

        <h1 className="text-2xl font-bold">
          {product.title}
        </h1>

        <p className="mt-2">
          {product.description}
        </p>

        <p className="text-green-600 text-xl mt-4">
          ₹ {product.price}
        </p>

        <button
          onClick={() => dispatch(addToCart(product))}
          className="bg-black text-white px-6 py-3 mt-4"
        >
          Add to Cart
        </button>

      </div>

    </div>

  );

}