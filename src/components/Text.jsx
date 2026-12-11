const styles = {
	h1: ["h1", "text-3xl font-extrabold text-slate-900"],
	h2: ["h2", "text-2xl font-semibold text-slate-900"],
	h3: ["h3", "text-lg font-bold text-slate-900"],
	body: ["p", "text-base text-slate-700"],
	muted: ["p", "text-sm text-slate-500"],
	label: [
		"span",
		"text-xs font-medium uppercase tracking-wide text-slate-500"
	],
	error: ["p", "text-sm text-red-600"]
};

export default function Text({ variant = "body", className = "", children }) {
	const [Tag, cls] = styles[variant];
	return <Tag className={`${cls} ${className}`}>{children}</Tag>;
}
