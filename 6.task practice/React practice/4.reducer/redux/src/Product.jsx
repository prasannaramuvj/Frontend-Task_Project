import { useDispatch } from "react-redux";

function Product() {
  const dispatch = useDispatch();
  return (
    <button onClick={() => dispatch({ type: "ADD_ITEM", payload: "Shoes" })}>
      Add to Cart
    </button>
  );
}

export default Product;
