import { createContext, useEffect, useState } from "react";
import { food_list } from '../assets/assets'
export const StoreContext = createContext(null);

const StoreContextProvider = (props) => {

    // create staet variable for each food ptoduct
    const [cartItems, setCatrItem] = useState({});

    const addToCart = (itemId) => {
        if (!cartItems[itemId]) {
            setCatrItem((prev) => ({ ...prev, [itemId]: 1 }))
        } else {
            setCatrItem((prev) => ({ ...prev, [itemId]: prev[itemId] + 1 }))
        }
    }


    const removeFromCart = (itemId) => {
        setCatrItem((prev) => ({ ...prev, [itemId]: prev[itemId] - 1 }))
    }

    const getTotalCart = () => {
        let totalCartAmount = 0;
        for (const item in cartItems) {//return key of object b.c we use 'in'
            if (cartItems[item] > 0) {
                let itemInfo = food_list.find((product) => product._id === item);
                totalCartAmount += itemInfo.price * cartItems[item]
            }
        }
        return totalCartAmount
    }
    const contexValue = {
        food_list,
        cartItems,
        setCatrItem,
        addToCart,
        removeFromCart,
        getTotalCart
    }
    return (
        <StoreContext.Provider value={contexValue}>
            {props.children}
        </StoreContext.Provider>
    )
}
export default StoreContextProvider;