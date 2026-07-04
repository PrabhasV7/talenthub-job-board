const Input = ({
  className = "",
  ...props
}) => {
  return (
    <input
      className={`
        w-full
        rounded-xl
        border
        border-slate-300
        px-4
        py-3
        outline-none
        transition
        focus:border-blue-600
        ${className}
      `}
      {...props}
    />
  );
};

export default Input;