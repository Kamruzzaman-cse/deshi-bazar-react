import { useDispatch } from "react-redux";
import { addToCart } from "./store/cartSlice";
import { showToast } from "./store/uiSlice";

export function useAddToCart() {
  const dispatch = useDispatch();
  return (product, quantity = 1) => {
    for (let i = 0; i < quantity; i++) dispatch(addToCart(product));
    dispatch(showToast({ message: `${product.name} added to cart`, image: product.image }));
  };
}
