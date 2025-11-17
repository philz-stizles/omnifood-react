import React from "react";
import PropTypes from "prop-types";
import classes from "./IconButton.module.css";

const IconButton = (props) => {
  return (
    <button
      className={`${classes["icon-button"]}${
        props.outlined ? ` ${classes.outlined}` : ""
      }`}
      onClick={props.onClick}
    >
      {props.label || props.children}
    </button>
  );
};

IconButton.propTypes = {
  label: PropTypes.string,
  onClick: PropTypes.func,
  outlined: PropTypes.bool,
};

export default React.memo(IconButton);
