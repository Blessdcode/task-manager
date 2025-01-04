/* eslint-disable react/prop-types */
import { cn } from "@/utils/helper";
import { AiOutlineLoading3Quarters } from "react-icons/ai";
const Button = ({
  children,
  variant = "primary",
  size = "md",
  isLoading = false,
  disabled = false,
  className = "",
  onClick,
  ...props
}) => {
  const variants = {
    primary:
      "bg-green text-white transition-all duration-300 hover:bg-lightgreen",
    secondary: "bg-green text-white ",
    danger: "bg-pink text-white hover:bg-pinkDark",
    outline:
      "border border-primary text-dark hover:bg-primary hover:text-white",
  };

  const sizes = {
    sm: "px-3 py-1 text-sm",
    md: "px-4 py-2 text-base",
    lg: "px-6 py-3 text-lg",
  };

  const disabledStyles = "opacity-50 cursor-not-allowed";

  return (
    <button
      onClick={onClick}
      disabled={isLoading || disabled}
      className={cn(
        "inline-flex items-center justify-center font-medium rounded-md transition-colors duration-300",
        variants[variant],
        sizes[size],
        (isLoading || disabled) && disabledStyles,
        className
      )}
      {...props}>
      {isLoading ? (
        <AiOutlineLoading3Quarters className="animate-spin mr-2" size={18} />
      ) : null}
      {children}
    </button>
  );
};

export default Button;
