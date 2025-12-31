import { Card, CardContent, CardTitle } from "@/components/ui/card";
import useGetProducts from "@/features/cart/hooks/use-get-products";
import {
  selectItems,
  useCartStore,
  type CartStoreItem,
} from "@/store/cart-store";

export const Cart = () => {
  const cartItem = useCartStore(selectItems) as CartStoreItem[];

  const cartItemIds = cartItem.map((item) => item.id);
  const { data: productsDB, isLoading, isError, error } = useGetProducts();

  const products = productsDB?.filter((product) =>
    cartItemIds.some((id) => product.id === id)
  );

  return (
    <Card>
      <CardTitle className="text-center text-3xl uppercase text-primary">
        Cart
      </CardTitle>
      <CardContent className="grid gap-5  xl:grid-cols-4 md:grid-cols-2">
        {loadingProducts()}
      </CardContent>
    </Card>
  );
};
