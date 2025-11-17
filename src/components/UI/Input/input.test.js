import { render, screen } from '@testing-library/react';
import Input from './Input';

describe('Input Component', () => {
    test("renders Input", () => {
        // Arrange.
      render(<Input label="Username" input={{}} />);
    
       // Act.
       // ... nothing
    
      // Assert.
      const labelElement = screen.getByText(/Username/i);
      expect(labelElement).toBeInTheDocument();
    });
})

