import Header from "../components/Layout/Header/Header";
import { Fragment, useState } from "react";
import Meals from "../components/Meals/Meals";
import Cart from "../components/Cart/Cart/Cart";

const Home = () => {
  const [cartIsShowing, setCartIsShowing] = useState(false);

  const showCartHandler = () => {
    setCartIsShowing(true);
  };

  const hideCartHandler = () => {
    setCartIsShowing(false);
  };

  return (
    <Fragment>
      {cartIsShowing && <Cart onClose={hideCartHandler} />}
      <Header onShowCart={showCartHandler} />
      <main>
        <Meals />
      </main>
    </Fragment>
  );
};

export default Home;
