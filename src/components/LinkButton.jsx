function LinkButton({ href, icon, label, className = "project-button" }) {
  if (!href) {
    return (
      <span
        className="flex items-center gap-2 px-4 py-2 rounded-full border border-dashed border-slate-600 text-slate-500 text-sm cursor-not-allowed"
        title="Add this link in src/data/portfolio.js"
      >
        {icon}
        {label} (add link)
      </span>
    );
  }

  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className={className}>
      {icon}
      {label}
    </a>
  );
}

export default LinkButton;
