import React from "react";
import classes from "./LoginForm.module.css";

type LoginData = {
  username:  string,
  password: string
}

type LoginFormProps = {
  onSubmit:  (data: LoginData) => void
}

const LoginForm = ({onSubmit}: LoginFormProps) => {
  const usernameInputRef = React.useRef<HTMLInputElement>(null);
  const passwordInputRef = React.useRef<HTMLInputElement>(null);

  const submitHandler = (event: React.FormEvent) => {
    event.preventDefault()
    onSubmit({
      username: usernameInputRef.current!.value,
      password: passwordInputRef.current!.value
    })
  };

  return (
    <form className={classes["login-form"]} onSubmit={submitHandler}>
      <div>
        <label>Username</label>
        <input type="text" ref={usernameInputRef} />
      </div>

      <div>
        <label>Password</label>
        <input type="text" ref={passwordInputRef} />
      </div>
    </form>
  );
};

export default LoginForm;
