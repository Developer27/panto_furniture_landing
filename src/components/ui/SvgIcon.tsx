import { cn } from "@/utils/cn";
import { SVGProps } from "react";

export interface SvgIconProps extends SVGProps<SVGSVGElement> {
  size?: number | string;
}

const SvgIcon = ({
  width,
  height,
  size,
  viewBox,
  children,
  className,
  ...props
}: SvgIconProps) => {
  return (
    <svg
      width={size || width || 20}
      height={size || height || 20}
      viewBox={viewBox || "0 0 20 20"}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={cn("block shrink-0", className)}
      {...props}
    >
      {children}
    </svg>
  );
};

export default SvgIcon;
