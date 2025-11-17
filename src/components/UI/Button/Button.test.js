import { render, screen } from '@testing-library/react';
import Button from './Button';

test("renders learn react link", () => {
  render(<Button label="Cancel" />);
  const labelElement = screen.getByText(/Cancel/i);
  expect(labelElement).toBeInTheDocument();
});
