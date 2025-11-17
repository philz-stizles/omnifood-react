import React, { Fragment } from "react";
import PropTypes from "prop-types";
import classes from "./Modal.module.css";
import { createPortal } from "react-dom";
import Backdrop from "../Backdrop/Backdrop";

const portalElement = document.getElementById("modal");

const Modal = (props) => {
  return (
    <Fragment>
      {createPortal(<Backdrop onClose={props.onClose} />, portalElement)}
      {createPortal(
        <div className={classes.modal}>
          <div className={classes.content}>{props.children}</div>
        </div>,
        portalElement
      )}
    </Fragment>
  );
};

Modal.propTypes = {
  children: PropTypes.node,
  onClose: PropTypes.func,
};

export default Modal;
