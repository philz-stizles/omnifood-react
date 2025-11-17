import PropTypes from "prop-types";
import classes from "./CartItem.module.css";
import IconButton from "../../UI/IconButton/IconButton";

const CartItem = (props) => {
  const price = `$${props.price}`;
  return (
    <li className={classes["cart-item"]}>
      <div>
        <h2>{props.name}</h2>
        <div className={classes.summary}>
          <span className={classes.price}>{price}</span>
          <span className={classes.amount}>x {props.amount}</span>
        </div>
      </div>

      <div className={classes.actions}>
        <IconButton label="-" onClick={props.onRemove} outlined />
        <IconButton label="+" onClick={props.onAdd} outlined />
      </div>
    </li>
  );
};

CartItem.protoTypes = {
  price: PropTypes.string.isRequired,
  amount: PropTypes.string.isRequired,
  onRemove: PropTypes.func.isRequired,
  onAdd: PropTypes.func.isRequired,
};

export default CartItem;
