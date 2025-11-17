import React, { useContext, useRef, useState } from "react";
import PropTypes from "prop-types";
import Button from "../../UI/Button/Button";
import Input from "../../UI/Input/Input";

import classes from "./MealAdd.module.css";

const MealAdd = (props) => {
  // Name
  const [name, setName] = useState("");
  const [nameIsTouched, setNameIsTouched] = useState(false);
  const nameIsInvalid = name.trim() == "" && nameIsTouched;
  const nameClasses = nameIsInvalid ? "form-control" : "form-control invalid";

  // Price
  const [price, setPrice] = useState("");
  const [priceIsTouched, setPriceIsTouched] = useState(false);
  const priceIsInvalid = price.trim() == "" && priceIsTouched;

  // Description
  const descriptionRef = useRef();

  const formIsValid = nameIsInvalid || priceIsInvalid ? false : true;

  // const [formIsValid, setFormIsValid] = useState(false);

  // useEffect(() => {
  //   if (nameIsInvalid || priceIsInvalid) {
  //     setFormIsValid(false);
  //   } else {
  //     setFormIsValid(true);
  //   }
  // }, [nameIsInvalid, priceIsInvalid]);

  const nameChangeHandler = (e) => {
    setName(e.target.value);
  };

  const nameBlurHandler = () => {
    setNameIsTouched(true);
  };

  const priceChangeHandler = async (e) => {
    setPrice(e.target.value);
  };

  const priceBlurHandler = async () => {
    setPriceIsTouched(true);
  };

  const submitHandler = async (e) => {
    e.preventDefault();
    const amount = +amountInputRef.current.value;
    if (amount < 1 || amount > 5) {
      setAmountIsValid(false);
      return;
    }

    const response = await fetch();
    const data = await response.json();

    resetForm();
  };

  const resetForm = () => {
    setName("");
    setNameIsTouched(false);
    setPrice("");
    setPriceIsTouched(false);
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
          classes={nameClasses}
          label="Name"
          input={{
            id: "name_" + props.id,
            type: "text",
          }}
          valid={nameIsInvalid}
          onChange={nameChangeHandler}
          onBlur={nameBlurHandler}
        />
        <Input
          ref={descriptionRef}
          label="Description"
          input={{
            id: "description_" + props.id,
            type: "text",
          }}
        />
        <Input
          label="Price"
          input={{
            id: "price_" + props.id,
            type: "number",
            min: "1",
            step: "0.5",
            defaultValue: "10",
          }}
          onChange={priceChangeHandler}
          onBlur={priceBlurHandler}
        />
        <Button disabled={formIsValid} label="+ Add" />
        {!amountIsValid && <p>Please enter a valid amount (1 to 5)</p>}
      </form>
    </li>
  );
};

MealAdd.propTypes = {
  id: PropTypes.string.isRequired,
  name: PropTypes.string.isRequired,
  description: PropTypes.string.isRequired,
  price: PropTypes.number.isRequired,
};

export default MealAdd;
