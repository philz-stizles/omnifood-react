import React, { useRef, useState } from "react";
import PropTypes from "prop-types";
import Input from "../../UI/Input/Input";
import Button from "../../UI/Button/Button";
import { isEmpty, isXChars } from "./../../../helpers/validation-helpers";
import classes from "./Checkout.module.css";

const Checkout = (props) => {
  const [formValidity, setFormValidity] = useState({
    name: true,
    street: true,
    postal: true,
    city: true,
  });
  const nameInputRef = useRef();
  const streetInputRef = useRef();
  const postalInputRef = useRef();
  const cityInputRef = useRef();

  const confirmHandler = (e) => {
    e.preventDefault();

    const name = nameInputRef.current.value;
    const nameIsValid = !isEmpty(name);

    const street = streetInputRef.current.value;
    const streetIsValid = !isEmpty(street);

    const postal = postalInputRef.current.value;
    const postalIsValid = isXChars(postal, 5);

    const city = cityInputRef.current.value;
    const cityIsValid = !isEmpty(city);

    const formIsValid =
      nameIsValid && streetIsValid && cityIsValid && postalIsValid;

    if (!formIsValid) {
      return;
    }
    props.onConfirm({
      name,
      street,
      postal,
      city,
    });
  };
  return (
    <form className={classes.checkout} onSubmit={confirmHandler}>
      <Input
        id="name"
        ref={nameInputRef}
        label="Your Name"
        valid={!formValidity.name}
      />
      <Input
        id="street"
        ref={streetInputRef}
        label="Street"
        valid={!formValidity.street}
      />
      <Input
        id="postal"
        ref={postalInputRef}
        label="Postal Code"
        valid={!formValidity.postal}
      />
      <Input
        id="city"
        ref={cityInputRef}
        label="City"
        valid={!formValidity.city}
      />
      <div className={classes.actions}>
        <Button type="button" label="Cancel" outlined onClick={props.onCancel} />
        <Button label="Confirm" />
      </div>
    </form>
  );
};

Checkout.propTypes = {
  onCancel: PropTypes.func.isRequired,
  onConfirm: PropTypes.func.isRequired,
};

export default Checkout;
