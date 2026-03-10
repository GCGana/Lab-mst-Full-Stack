import { useSelector, useDispatch } from "react-redux";
import { removeFromCart, updateQuantity } from "../features/cart/cartSlice";

function CartPanel() {

  const items = useSelector(state => state.cart.items);

  const dispatch = useDispatch();

  const total = items.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  return (

    <div style={{border:"2px solid black", padding:"10px", margin:"20px"}}>

      <h2>Cart</h2>

      {items.map(item => (

        <div key={item.id}>

          <h4>{item.title}</h4>

          <p>${item.price}</p>

          <button
            onClick={() =>
              dispatch(updateQuantity({
                id: item.id,
                quantity: item.quantity - 1
              }))
            }
          >
            -
          </button>

          {item.quantity}

          <button
            onClick={() =>
              dispatch(updateQuantity({
                id: item.id,
                quantity: item.quantity + 1
              }))
            }
          >
            +
          </button>

          <button
            onClick={() => dispatch(removeFromCart(item.id))}
          >
            Remove
          </button>

        </div>

      ))}

      <h3>Total: ${total}</h3>

    </div>

  );
}

export default CartPanel;