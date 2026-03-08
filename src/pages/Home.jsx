import { useEffect, useState } from "react";
;
import ProductCard from "../components/ProductCard";
import Loader from "../components/Loader";
import { fetchProducts } from "../services/ProductApi";

export default function Home() {

  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {

    fetchProducts().then(data => {

      setProducts(data);
      setLoading(false);

    });

  }, []);

  if (loading) return <Loader />;

  return (

    <div className="p-6 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">

      {products.map(product => (

        <ProductCard
          key={product.id}
          product={product}
        />

      ))}

    </div>

  );

}