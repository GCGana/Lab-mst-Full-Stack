import { useState, useEffect } from "react";
import axios from "axios";

import ProductCard from "./components/ProductCard";
import CartPanel from "./components/CartPanel";

function App() {

  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {

    axios
      .get("https://dummyjson.com/products")
      .then(res => {
        setProducts(res.data.products);
        setLoading(false);
      });

  }, []);

  if (loading) return <h2>Loading...</h2>;

  return (

    <div>

      <h1>Product Store</h1>

      <CartPanel />

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(3,1fr)",
          gap: "20px"
        }}
      >

        {products.map(product => (

          <ProductCard
            key={product.id}
            product={product}
          />

        ))}

      </div>

    </div>

  );
}

export default App;