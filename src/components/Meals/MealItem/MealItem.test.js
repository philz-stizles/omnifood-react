import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import MealItem from "./MealItem";

describe("MealItem Component", () => {
  test("renders meal name", () => {
    // Arrange.
    render(
      <MealItem
        id="m1"
        name="Burger"
        description="Beef, bread and sauce"
        price={12.99}
      />
    );

    // Assert.
    const labelElement = screen.getByText(/Burger/i);
    expect(labelElement).toBeInTheDocument();
  });

  test("renders meal description", () => {
    // Arrange.
    const description = 'Beef, bread and sauce'
    render(
      <MealItem
        id="m1"
        name="Burger"
        description={description}
        price={12.99}
      />
    );

    // Assert.
    const labelElement = screen.getByText(/Beef, bread and sauce/i);
    expect(labelElement).toBeInTheDocument();
  });

  test("renders, if the button was clicked", () => {
    // Arrange.
    render(
      <MealItem
        id="m1"
        name="Burger"
        description="Beef, bread and sauce"
        price={12.99}
      />
    );

    // Act.
    const buttonElement = screen.getByRole("button");
    userEvent.click(buttonElement);

    // Assert.
    const labelElement = screen.getByText(/Burger/i);
    expect(labelElement).toBeInTheDocument();
  });
});
