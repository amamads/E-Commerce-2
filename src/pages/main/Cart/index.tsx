import { Card, CardContent, CardTitle } from '@/components/ui/card'
import useGetProducts from '@/hooks/use-get-products'
import React from 'react'
import Item from './Item';
import { selectCleareCart, selectItems, useCartStore, type CartStoreItem } from '@/store/cart-store';

export const Cart = () => {
    const cartItem = useCartStore(selectItems) as CartStoreItem[]

    const cartItemIds = cartItem.map(item => item.id);
    const { data: productsDB, isLoading, isError, error } = useGetProducts();

    const products = productsDB?.filter(
        product => cartItemIds.some(id => product.id === id)
    )

    function LoadingProducts() {
        if (isLoading) return <h1 className='text-center text-2xl font-bold'>Loading...</h1>
        if (isError) return <h1 className='text-center text-2xl font-bold'>{error.message}</h1>
        if (products?.length === 0) return <h1 className='text-center text-2xl font-bold'>Cart is empty</h1>
        return (
            <>
                {products?.map((product) => (
                    <Item key={product.id} product={product} />
                ))}
            </>
        )
    }
    return (
        <Card>
            <CardTitle className="text-center text-3xl uppercase text-primary">Cart</CardTitle>
            <CardContent className='grid gap-5  xl:grid-cols-4 md:grid-cols-2'>
            <LoadingProducts />
        </CardContent>
        </Card >
    )
}
