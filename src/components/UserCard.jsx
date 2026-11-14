import Card from "./Card";
import Avatar from "./Avatar";
import Badge from "./Badge";

// user: { name, email, role, src, status }
export default function UserCard({ user, onClick }) {
	return (
		<div
			onClick={() => onClick?.(user)}
			className={onClick ? "cursor-pointer" : ""}
		>
			<Card>
				<div className="flex items-center gap-3">
					<Avatar
						name={user.name}
						src={user.src}
						status={user.status}
						size="lg"
					/>
					<div className="min-w-0">
						<p className="font-semibold truncate">{user.name}</p>
						<p className="text-sm text-slate-500 truncate">
							{user.email}
						</p>
					</div>
					{user.role && (
						<span className="ml-auto">
							<Badge variant="info">{user.role}</Badge>
						</span>
					)}
				</div>
			</Card>
		</div>
	);
}
