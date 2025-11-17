import React, { Fragment } from "react";
import ctaImage from "./../../../assets/meals.jpeg";
import CardButton from "../../Cart/CartButton/CartButton";

import classes from "./Header.module.css";

const Header = (props) => {
  return (
    <Fragment>
      <header className={classes.header}>
        <h1>ChopSticks</h1>
        <CardButton onClick={props.onShowCart} />
      </header>
      <div className={classes["cta-image"]}><img src={ctaImage} alt="cta" /></div>
    </Fragment>
  );
};

export default Header;
