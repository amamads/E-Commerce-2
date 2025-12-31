import { Card, CardContent, CardTitle } from '@/components/ui/card'
import useGetProducts from '@/features/cart/hooks/use-get-products'
import React from 'react'
import Item from './Item';

export const PLP = () => {
    const { data: products, isLoading, isError, error } = useGetProducts();

    function LoadingProducts() {
        if (isLoading) return <h1 className='text-center text-2xl font-bold'>Loading...</h1>
        if (isError) return <h1 className='text-center text-2xl font-bold'>{error.message}</h1>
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
            <CardTitle className="text-center text-3xl uppercase text-primary">Product list</CardTitle>
            <CardContent className='grid gap-5 xl:grid-cols-4 md:grid-cols-2'>
                <LoadingProducts />
            </CardContent>
        </Card>
    )
}
