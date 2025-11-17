import React from "react";

export const useInput = (validate: (value: string) => {}) => {
  const [value, setValue] = React.useState("");
  const [isTouched, setIsTouched] = React.useState(false);
  const isValid = validate(value);
  const hasError = !isValid && isTouched;

  const valueChangeHandler = (event: React.FormEvent<HTMLInputElement>) => {
    setValue(event.currentTarget.value);
  };

  const inputBlurHandler = (_: React.FormEvent<HTMLInputElement>) => {
    setIsTouched(true);
  };

  const reset = () => {
    setValue("");
    setIsTouched(false);
  };

  return { value, hasError, valueChangeHandler, inputBlurHandler, reset };
};
