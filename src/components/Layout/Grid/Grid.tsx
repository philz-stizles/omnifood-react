import { PropsWithChildren } from "react";
import classes from "./Grid.module.css";

// Declare type of props:
// use `interface` if exporting so that consumers can extend
type GridProps = { className?: string };

const Grid = ({ children }: PropsWithChildren<GridProps>): JSX.Element => {
  return <div className={classes.grid}>{children}</div>;
};

export default Grid;
