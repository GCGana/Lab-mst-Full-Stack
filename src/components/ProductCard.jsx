import { useDispatch, useSelector } from "react-redux";
import { addToCart } from "../features/cart/cartSlice";

function ProductCard({ product }) {

  const dispatch = useDispatch();

  const cartItems = useSelector(state => state.cart.items);

  const alreadyAdded = cartItems.find(
    item => item.id === product.id
  );

  return (

    <div style={{border:"1px solid gray", padding:"10px"}}>

      <img src={product.thumbnail} width="100%" />

      <h3>{product.title}</h3>

      <p>${product.price}</p>

      <button
        disabled={alreadyAdded}
        onClick={() => dispatch(addToCart(product))}
      >
        {alreadyAdded ? "Added" : "Add to Cart"}
      </button>

    </div>

  );
}

export default ProductCard;