import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import CartButton from "./CartButton";

describe("CartButton Component", () => {
  test("renders CartButton", () => {
    // Arrange.
    render(<CartButton />);

    // Act.
    // ... nothing

    // Assert.
    const labelElement = screen.getByText(/Your Cart/i);
    expect(labelElement).toBeInTheDocument();
  });

  // test("renders, if the button was clicked", () => {
  //   // Arrange.
  //   render(<CartButton />);

  //   // Act.
  //   const buttonElement = screen.getByRole("button");
  //   userEvent.click(buttonElement);

  //   // Assert.
  //   const labelElement = screen.getByText(/Your Cart/i);
  //   expect(labelElement).toBeInTheDocument();
  // });
});
