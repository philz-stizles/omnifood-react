import React, { useContext, useRef, useState } from "react";
import PropTypes from "prop-types";
import Button from "../../UI/Button/Button";
import Input from "../../UI/Input/Input";

import classes from "./MealItem.module.css";
import CartContext from "../../../store/context/cart-context";

const MealItem = (props) => {
  const [amountIsValid, setAmountIsValid] = useState(true);
  const cartContext = useContext(CartContext);
  const amountInputRef = useRef();

  const price = `${props.price.toFixed(2)}`;

  const submitHandler = (e) => {
    e.preventDefault();
    const amount = +amountInputRef.current.value;
    if (amount < 1 || amount > 5) {
      setAmountIsValid(false);
      return;
    }
    cartContext.addItem({ id: props.id, name: props.name, price, amount });
  };

  return (
    <li className={classes["meal-item"]}>
      <div>
        <h4 className={classes.name}>{props.name}</h4>
        <div className={classes.description}>{props.description}</div>
        <div className={classes.price}>{price}</div>
      </div>
      <form onSubmit={submitHandler}>
        <Input
          ref={amountInputRef}
          label="Amount"
          input={{
            id: "amount_" + props.id,
            type: "number",
            min: "1",
            max: "5",
            step: "1",
            defaultValue: "1",
          }}
        />
        <Button label="+ Add" />
        {!amountIsValid && <p>Please enter a valid amount (1 to 5)</p>}
      </form>
    </li>
  );
};

MealItem.propTypes = {
  id: PropTypes.string.isRequired,
  name: PropTypes.string.isRequired,
  description: PropTypes.string.isRequired,
  price: PropTypes.number.isRequired,
};

export default MealItem;
