import React from "react";
import MealList from "./MealList/MealList";
import MealsSummary from "./MealsSummary/MealsSummary";

const Meals = () => {
  return (
    <div>
      <MealsSummary />
      <MealList />
    </div>
  );
};

export default Meals;
