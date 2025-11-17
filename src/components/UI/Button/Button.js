import React from "react";
import PropTypes from "prop-types";
import classes from "./Button.module.css";

const Button = (props) => {
  return (
    <button
    type={props.type || 'submit'}
      className={`${classes.button}${
        props.outlined ? ` ${classes.outlined}` : ""
      }`}
      onClick={props.onClick}
    >
      {props.label || props.children}
    </button>
  );
};

Button.propTypes = {
  label: PropTypes.string,
  type: PropTypes.string,
  onClick: PropTypes.func,
  outlined: PropTypes.bool,
};

export default React.memo(Button);
