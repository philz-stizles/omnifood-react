import React from "react";
import {
  ADD_TO_CART,
  CLEAR_CART,
  HIDE_CART,
  REMOVE_FROM_CART,
  SHOW_CART,
} from "./actions";

export interface ICartItem {
  id: string;
  amount: number;
  price: number;
}

type CartContextType = {
  cartIsShowing: boolean;
  items: ICartItem[];
  totalAmount: number;
  addItem: (item: ICartItem) => void;
  removeItem: (id: string) => void;
  clearCart: () => void;
  showCart: () => void;
  hideCart: () => void;
};

const CartContext = React.createContext<CartContextType>({
  cartIsShowing: false,
  items: [],
  totalAmount: 0,
  addItem: (item) => {},
  removeItem: (id) => {},
  clearCart: () => {},
  showCart: () => {},
  hideCart: () => {},
});

// An interface for our actions
interface ICartAction {
  type: string;
  payload?: any;
}

// An interface for our state
interface ICartState {
  cartIsShowing: boolean;
  items: ICartItem[];
  totalAmount: number;
}

const initialState = {
  cartIsShowing: false,
  items: [],
  totalAmount: 0,
};

const cartReducer = (state: ICartState, action: ICartAction) => {
  const { payload, type } = action;
  switch (type) {
    case SHOW_CART:
      return { ...state, cartIsShowing: true };
    case HIDE_CART:
      return { ...state, cartIsShowing: false };
    case ADD_TO_CART: {
      console.log(payload);
      const updatedTotalAmount =
        state.totalAmount + payload.price * payload.amount;
      const existingItemIndex = state.items.findIndex(
        (item: ICartItem) => item.id === payload.id
      );

      const existingItem = state.items[existingItemIndex];
      let updatedItems;

      if (existingItem) {
        const updatedItem = {
          ...existingItem,
          amount: existingItem.amount + payload.amount,
        };
        updatedItems = [...state.items];
        updatedItems[existingItemIndex] = updatedItem;
      } else {
        updatedItems = state.items.concat(payload);
      }

      return { ...state, items: updatedItems, totalAmount: updatedTotalAmount };
    }
    case REMOVE_FROM_CART: {
      const existingItemIndex = state.items.findIndex(
        (item: ICartItem) => item.id === payload
      );
      const existingItem = state.items[existingItemIndex];
      const updatedTotalAmount = state.totalAmount - existingItem.price;
      let updatedItems;
      if (existingItem.amount === 1) {
        updatedItems = state.items.filter(
          (item: ICartItem) => item.id !== payload
        );
      } else {
        const updatedItem = {
          ...existingItem,
          amount: existingItem.amount - 1,
        };
        updatedItems = [...state.items];
        updatedItems[existingItemIndex] = updatedItem;
      }
      return { ...state, items: updatedItems, totalAmount: updatedTotalAmount };
    }
    case CLEAR_CART:
      return { ...state, items: [], totalAmount: 0 };
    default:
      return state;
  }
};

type CartProviderProps = {
  children: React.ReactNode
}

export const CartProvider = ({children}: CartProviderProps) => {
  const [cart, dispatch] = React.useReducer(cartReducer, initialState);

  const showCartHandler = () => {
    dispatch({ type: SHOW_CART });
  };

  const hideCartHandler = () => {
    dispatch({ type: HIDE_CART });
  };

  const addItemToCartHandler = (item: ICartItem) => {
    dispatch({ type: ADD_TO_CART, payload: item });
  };

  const removeItemFromCartHandler = (id: string) => {
    dispatch({ type: REMOVE_FROM_CART, payload: id });
  };

  const clearCartHandler = () => {
    dispatch({ type: CLEAR_CART });
  };

  return;

  <CartContext.Provider
    value={{
      cartIsShowing: cart.cartIsShowing,
      items: cart.items,
      totalAmount: cart.totalAmount,
      showCart: showCartHandler,
      hideCart: hideCartHandler,
      addItem: addItemToCartHandler,
      removeItem: removeItemFromCartHandler,
      clearCart: clearCartHandler,
    }}
  >
    {children}
  </CartContext.Provider>;
};

export default CartContext;
