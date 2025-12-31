import { Card } from '@/components/ui/card'
import useGetProducts from '@/features/cart/hooks/use-get-products'
import { useParams } from 'react-router'
import { Navigate } from 'react-router-dom'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button';
import { Link } from 'react-router';
import { ROUTES } from '@/router';
import RateStars from '@/components/RateStars'
import ItemBtns from '@/components/ItemBtns'

export const PDP = () => {
    const { data: products, isLoading } = useGetProducts()
    const { 'product-id': paramId } = useParams()
    const id = Number(paramId)

    if (isLoading) return (
        <Card>
            <h1 className='text-center text-4xl uppercase text-destructive'>Loading...</h1>
        </Card>
    )

    const product = products?.find(product => Number(product.id) === id);

    if (!product) return <Navigate to="/" replace />

    const {
        name,
        title,
        description,
        price,
        discount,
        finalPrice,
        rate,
        rateCount,
        brand,
        status,
        options,
        images
    } = product

    return (
        <Card>
            <div className='grid justify-items-center px-4 gap-y-7'>
                <div>
                    <img src={images[0]} alt={brand} className='rounded-lg h-60' />
                </div>
                <div className='text-left space-y-2 w-4/5'>
                    {discount === 0
                        ? (
                            <>
                                <h1>{title}</h1>
                                <p>Price: {price} $</p>
                            </>
                        ) : (
                            <>
                                <h1 className='space-x-1'>
                                    <Badge variant='destructive'>{discount}%</Badge>
                                    <span className='text-destructive underline'>{title}</span>
                                </h1>

                                <div className='space-x-1.5'>
                                    <span>Price:</span>
                                    <span className='text-destructive line-through'>{price} $</span>
                                    <span>{finalPrice} $</span>
                                </div>
                            </>
                        )
                    }
                    <div className='flex items-center gap-1'>
                        <p>Rate:</p>
                        <RateStars number={rate} />
                        <Badge variant='outline'>{rateCount}</Badge>
                    </div>
                    <div className='space-y-1'>
                        <div className='space-x-1'>
                            <Badge className='text-[10px] '>Color</Badge>
                            {options.colors.map((clr, i) => (
                                <Badge variant='outline' key={i} className='text-[9px]'>{clr}</Badge>
                            ))}
                        </div>
                        <div className='space-x-1'>
                            <Badge className='text-[10px] '>Storage</Badge>
                            {options.storage.map((str, i) => (
                                <Badge variant='outline' className='text-[9px]' key={i}>{str}</Badge>
                            ))}
                        </div>
                    </div>
                </div>
                <div className='space-x-2'>
                    <ItemBtns id={id} />
                    <Link to={ROUTES.main.PLP}>
                        <Button>Back</Button>
                    </Link>
                </div>
            </div>
        </Card>
    )
}
