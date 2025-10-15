import React, { createContext, useReducer, useContext } from 'react';

// Estado inicial del carrito
const initialState = { items: [], total: 0 };

// Tipos de acción
const actionTypes = {
  ADD_ITEM: 'ADD_ITEM',
  REMOVE_ITEM: 'REMOVE_ITEM',
  CLEAR_CART: 'CLEAR_CART',
};

// Reducer para manejar el estado del carrito
function cartReducer(state, action) {
  switch (action.type) {
    case actionTypes.ADD_ITEM: {
      const existing = state.items.find(i => i.id === action.payload.id);
      let newItems;
      if (existing) {
        newItems = state.items.map(i => i.id === action.payload.id ? { ...i, qty: i.qty + 1 } : i);
      } else {
        newItems = [...state.items, { ...action.payload, qty: 1 }];
      }
      const newTotal = newItems.reduce((s, it) => s + it.price * it.qty, 0);
      return { ...state, items: newItems, total: newTotal };
    }
    case actionTypes.REMOVE_ITEM: {
      const newItems = state.items.filter(i => i.id !== action.payload.id);
      const newTotal = newItems.reduce((s, it) => s + it.price * it.qty, 0);
      return { ...state, items: newItems, total: newTotal };
    }
    case actionTypes.CLEAR_CART:
      return initialState;
    default:
      return state;
  }
}

const CartContext = createContext();

export function CartProvider({ children }) {
  const [state, dispatch] = useReducer(cartReducer, initialState);

  const addItem = item => dispatch({ type: actionTypes.ADD_ITEM, payload: item });
  const removeItem = id => dispatch({ type: actionTypes.REMOVE_ITEM, payload: { id } });
  const clearCart = () => dispatch({ type: actionTypes.CLEAR_CART });

  return (
    <CartContext.Provider value={{ state, addItem, removeItem, clearCart }}>
      {children}
    </CartContext.Provider>
  );
}

export const useCart = () => useContext(CartContext);
