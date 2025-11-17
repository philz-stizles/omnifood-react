import React, { useEffect, useState } from "react";
import classes from "./MealList.module.css";
import MealItem from "../MealItem/MealItem";
import Card from "../../UI/Card/Card.js";

const MealList = (props) => {
  const [meals, setMeals] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      const response = await fetch(
        `${process.env.REACT_APP_BASE_URL}/meals.json`
      );

      if (!response.ok) {
        throw new Error("Something went wrong");
      }

      const data = response.json;
      const transformedData = Object.keys(data).map((key) => {
        return {
          id: key,
          name: data[key].name,
          description: data[key].description,
          price: data[key].price,
        };
      });
      setMeals(transformedData);
      setIsLoading(false);
    };

     
      // fetchData().catch(error => {
      //   setIsLoading(false);
      //   setError(error && error.message ? error.message : "");
      // });
     
  }, []);

  if (isLoading) {
    return (
      <section className={classes.loading}>
        <p>Loading...</p>
      </section>
    );
  }

  if (error) {
    return (
      <section className={classes.error}>
        <p>{error}</p>
      </section>
    );
  }

  const mealList =DUMMY_MEALS.map((meal) => {
    return (
      <MealItem
        key={meal.id}
        id={meal.id}
        name={meal.name}
        description={meal.description}
        price={meal.price}
      />
    );
  });

  return (
    <section className={classes["meal-list"]}>
      <Card>
        <ul>{mealList}</ul>
      </Card>
    </section>
  );
};

const DUMMY_MEALS = [
  {
    id: "m1",
    name: "Sushi",
    description: "Finest fish and veggies",
    price: 22.99,
  },
  {
    id: "m2",
    name: "Schnitzel",
    description: "A german specialty!",
    price: 16.5,
  },
  {
    id: "m3",
    name: "Barbecue Burger",
    description: "American, raw, meaty",
    price: 12.99,
  },
  {
    id: "m4",
    name: "Green Bowl",
    description: "Healthy...and green...",
    price: 18.99,
  },
];

export default MealList;
