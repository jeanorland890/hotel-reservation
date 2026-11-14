import React, { useState } from 'react';

const sizes = {
	sm: "w-8 h-8 text-xs",
	md: "w-10 h-10 text-sm",
	lg: "w-14 h-14 text-lg"
};
const dots = {
	online: "bg-green-500",
	offline: "bg-slate-400",
	busy: "bg-red-500"
};

export default function Avatar({ name = "", src, size = "md", status }) {
	const [broken, setBroken] = useState(false);
	const initials = name
		.split(" ")
		.filter(Boolean)
		.slice(0, 2)
		.map(w => w[0].toUpperCase())
		.join("");
	return (
		<span className={`relative inline-flex shrink-0 ${sizes[size]}`}>
			{src && !broken ? (
				<img
					src={src}
					alt={name}
					onError={() => setBroken(true)}
					className="w-full h-full rounded-full object-cover"
				/>
			) : (
				<span className="w-full h-full rounded-full bg-indigo-100 text-indigo-700 font-semibold flex items-center justify-center">
					{initials || "?"}
				</span>
			)}
			{status && (
				<span
					className={`absolute bottom-0 right-0 w-2.5 h-2.5 rounded-full ring-2 ring-white ${dots[status]}`}
				/>
			)}
		</span>
	);
}
