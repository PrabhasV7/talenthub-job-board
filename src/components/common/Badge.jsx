const variants = {
  primary: "bg-blue-100 text-blue-700",
  success: "bg-emerald-100 text-emerald-700",
  gray: "bg-slate-100 text-slate-700",
};

const Badge = ({
  children,
  variant = "primary",
}) => {
  return (
    <span
      className={`inline-flex items-center rounded-full px-3 py-1 text-sm font-medium ${variants[variant]}`}
    >
      {children}
    </span>
  );
};

export default Badge;