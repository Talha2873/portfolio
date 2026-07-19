export function Card({ children, className = "", hover = true }) {
  return (
    <div
      className={`glass-panel p-6 ${
        hover ? "transition-colors duration-200 hover:border-accent/40" : ""
      } ${className}`}
    >
      {children}
    </div>
  );
}
