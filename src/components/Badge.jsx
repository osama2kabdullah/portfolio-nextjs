export default function Badge({ children, variant = "default", className = "" }) {
  const variants = {
    default:
      "bg-accent-light text-accent border border-accent-subtle",
    muted:
      "bg-section-alt text-muted border border-card-border",
    success:
      "bg-emerald-50 text-emerald-700 border border-emerald-200",
  };

  return (
    <span
      className={`inline-flex items-center px-3 py-1 rounded-none text-xs font-medium ${variants[variant]} ${className}`}
    >
      {children}
    </span>
  );
}
