import { useState } from "react";

const useFetch = () => {
  const [name, setName] = useState("");
  const [nameIsTouched, setNameIsTouched] = useState(false);
  const nameIsInvalid = name.trim() == "" && nameIsTouched;
};
