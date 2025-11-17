import React, { forwardRef } from "react";
import PropTypes from "prop-types";
import classes from "./Input.module.css";

const Input = forwardRef((props, ref) => {
  return (
    <div
      className={`${classes.input}${
        props.className ? ` ${props.className}` : ""
      }`}
    >
      <label
        className={`${!props.valid ? classes.error : ""}`}
        htmlFor={props.id}
      >
        {props.label}
      </label>
      <input
        type={props.type || "text"}
        ref={ref}
        id={props.id}
        {...props.input}
      />
      {props.valid && !props.valid && (
        <small className={classes.error}>Please enter a valid input</small>
      )}
    </div>
  );
});

Input.propTypes = {
  id: PropTypes.string,
  valid: PropTypes.bool,
  type: PropTypes.string,
  label: PropTypes.string.isRequired,
};

export default Input;
