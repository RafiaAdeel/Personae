const Button = ({
  children,
  onClick,
  showArrow = false,
  arrowIcon = null,          
  iconPosition = "right",   
  fullWidth = false,
  type = "button",
  ariaLabel,
  className = "",
}) => {
  return (
    <button
      type={type}
      onClick={onClick}
      aria-label={ariaLabel}
      className={`
        btn group text-white font-semibold rounded-lg
        bg-linear-to-r from-[#3F3934] to-[#6B645D]
        hover:from-[#4A4037] hover:to-[#7C736A]
        transition-all duration-300
        ${fullWidth ? "w-full" : "md:w-auto"}
        ${className}
      `}  >
      <span className="flex items-center gap-2">
        {iconPosition === "left" && arrowIcon}
        {children}
        {iconPosition === "right" && arrowIcon}
        {showArrow && !arrowIcon && (
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth="2.5"
            stroke="currentColor"
            className="w-5 h-5 transition-transform duration-300 group-hover:translate-x-2"
            aria-hidden="true" >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M17 8l4 4m0 0l-4 4m4-4H3"  />
          </svg>
        )}
      </span>
    </button>
  );
};
export default Button;

