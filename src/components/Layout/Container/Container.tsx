import { PropsWithChildren } from "react";
import classes from "./Container.module.css";

// Declare type of props:
// use `interface` if exporting so that consumers can extend
type ContainerProps = PropsWithChildren<{ className?: string }>;

const Container = ({ children }: ContainerProps): JSX.Element => {
  return <div className={classes.container}>{children}</div>;
};

// const Container: React.FC<ContainerProps> = ({ children }) => (
//   <div className={classes.container}>{children}</div>
// );

export default Container;
