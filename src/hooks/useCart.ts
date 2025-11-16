import { useAppDispatch, useAppSelector } from "../store/hooks";
import { addToCart, removeFromCart, clearCart } from "../store/cartSlice";
import type { Product } from "../store/cartSlice";

export function useCart() {
  const items = useAppSelector((state) => state.cart.items);
  const dispatch = useAppDispatch();

  const totalItems = items.reduce((sum, item) => sum + item.quantity, 0);
  const totalPrice = items
    .reduce((sum, item) => sum + item.quantity * item.product.price, 0)
    .toFixed(2);

  return {
    items,
    totalItems,
    totalPrice,
    add: (product: Product) => dispatch(addToCart(product)),
    remove: (id: number) => dispatch(removeFromCart(id)),
    clear: () => dispatch(clearCart())
  };
}
