import { create } from 'zustand';
import { persist } from "zustand/middleware";

type CartStoreItem = { id: number, qty: number };
type CartStoreState = {
    items: CartStoreItem[],
    totalPrice: number,
    addItem: (data: CartStoreItem) => void,
    removeItem: (id: number) => void,
    increaseQty: (id: number) => void,
    decreaseQty: (id: number) => void,
    cleareCart: () => void,
}

export const useCartStore = create<CartStoreState>()(
    persist(
        (set) => ({
            items: [],
            totalPrice: 0,
            addItem(data) {
                set(state => ({ items: [...state.items as CartStoreItem[], data] }))
            },
            removeItem(id) {
                set(state => ({ items: state.items?.filter(item => item.id !== id) }))
            },
            increaseQty(id) {
                set(state => ({
                    items: state.items?.map(item => {
                        if (item.id !== id) return item;
                        const cloneItem = item
                        item.qty += 1
                        return cloneItem
                    })
                }))
            },
            decreaseQty(id) {
                set(state => ({
                    items: state.items?.map(item => {
                        if (item.id !== id) return item;
                        const cloneItem = item
                        item.qty -= 1
                        return cloneItem
                    })
                }))
            },
            cleareCart() {
                set({ items: [] })
            }
        }),
        {
            name: 'cart',
        }
    )
)
// increaseQty(id) {
//     set(state => {
//         // state.items?.find(item => item.id === id)?.qty += 1;
//         const items = state.items;
//         items?.find(item => item.id === id)?.qty += 1;
//         return { items: items }
//     })
// },