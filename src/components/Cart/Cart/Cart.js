import React, { Fragment, useContext, useState } from "react";
import PropTypes from "prop-types";
import Modal from "../../UI/Modal/Modal";
import classes from "./Cart.module.css";
import Button from "../../UI/Button/Button";
import CartContext from "../../../store/context/cart-context";
import CartItem from "../CartItem/CartItem";
import Checkout from "../Checkout/Checkout";
import { baseUrl } from "../../../helpers/api-helpers";

const Cart = (props) => {
  const [isCheckout, setIsCheckout] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [didSubmit, setDidSubmit] = useState(false);
  const cartContext = useContext(CartContext);

  const hasItems = cartContext.items.length > 0;

  const addItemHandler = (item) => {
    cartContext.addItem(item);
  };

  const removeItemHandler = (id) => {
    cartContext.removeItem(id);
  };

  const orderHandler = () => {
    setIsCheckout(true);
  };

  const submitOrderHandler = async (user) => {
    try {
      setIsSubmitting(true);
      const response = await fetch(`${baseUrl}/orders.json`, {
        method: "POST",
        body: JSON.stringify({
          user,
          order: cartContext.items,
        }),
      });

      if (!response.ok) {
        throw new Error();
      }

      setDidSubmit(true);
      cartContext.clearCart();
    } catch (error) {
      setDidSubmit(false);
    }

    setIsSubmitting(false);
  };

  const cartItems = (
    <ul className={classes["cart-items"]}>
      {cartContext.items.map((item, i) => (
        <CartItem
          key={item.id}
          name={item.name}
          price={item.price}
          amount={item.amount}
          onAdd={addItemHandler.bind(null, item)}
          onRemove={removeItemHandler.bind(null, item.id)}
        />
      ))}
    </ul>
  );

  const cartActions = (
    <div className={classes.actions}>
      <Button type="button" label="Close" outlined onClick={props.onClose} />
      {hasItems && <Button label="Order" onClick={orderHandler} />}
    </div>
  );

  const modalContent = (
    <Fragment>
      {cartItems}
      <div className={classes.total}>
        <span>Total Amount</span>
        <span>{cartContext.totalAmount.toFixed(2)}</span>
      </div>
      {isCheckout && (
        <Checkout onConfirm={submitOrderHandler} onCancel={props.onClose} />
      )}
      {!isCheckout && cartActions}
    </Fragment>
  );

  const isSubmittingContent = <p>Sending order data...</p>;

  const didSubmitContent = <p>Successfully sent the order!</p>;

  return (
    <Modal onClose={props.onClose}>
      {!isSubmitting && !didSubmit && modalContent}
      {isSubmitting && isSubmittingContent}
      {!isSubmitting && didSubmit && didSubmitContent}
    </Modal>
  );
};

Cart.protoTypes = {
  onClose: PropTypes.func.isRequired,
};

export default Cart;
