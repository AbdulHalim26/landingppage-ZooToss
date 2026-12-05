import type { ForwardRefExoticComponent, RefAttributes } from "react";
import type { ClickSparkHandle, ClickSparkProps } from "./types";

declare const ClickSpark: ForwardRefExoticComponent<
  Omit<ClickSparkProps, "ref"> & RefAttributes<ClickSparkHandle>
>;
export default ClickSpark;
