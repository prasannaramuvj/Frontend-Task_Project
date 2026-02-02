import { useSelector } from "react-redux";

function Navbar() {
  const cart = useSelector((state) => state.cart);
  return <p>Cart: {cart.length}</p>;
}

export default Navbar;
