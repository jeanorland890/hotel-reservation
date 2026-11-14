import React from "react";
import {
	LayoutDashboard,
	CalendarDays,
	Users,
	BedDouble,
	Calendar,
	BookmarkCheck,
	CreditCard,
	Settings,
	LogOut,
	Bell,
	Search,
	Plus,
	TrendingUp,
	MoreVertical,
	ChevronDown
} from "lucide-react";
import Chart from "./components/Chart"; // Utilise le composant Recharts créé précédemment

export default function App() {
	const weeklyData = [
		{ label: "Lun", value: 550 },
		{ label: "Mar", value: 480 },
		{ label: "Mer", value: 620 },
		{ label: "Jeu", value: 450 },
		{ label: "Ven", value: 600 },
		{ label: "Sam", value: 620 },
		{ label: "Dim", value: 780 }
	];

	return (
		<div className="flex h-screen bg-[#F8FAFC] text-slate-800 font-sans overflow-hidden">
			{/* 1. SIDEBAR */}
			<aside className="w-64 bg-[#0B0E14] text-slate-300 flex flex-col justify-between p-6 border-r border-slate-800">
				<div>
					{/* Logo */}
					<div className="flex items-center space-x-3 mb-10">
						<div className="bg-blue-600 p-2 rounded-xl text-white">
							<BedDouble size={24} />
						</div>
						<div>
							<h1 className="text-lg font-bold text-white tracking-wide">
								HotelMan
							</h1>
							<p className="text-[10px] text-slate-400">
								Gestion Hôtel & Réservations
							</p>
						</div>
					</div>

					{/* Navigation Links */}
					<nav className="space-y-1 text-sm">
						<a
							href="#"
							className="flex items-center space-x-3 py-3 px-4 rounded-xl bg-gradient-to-r from-blue-600 to-blue-700 text-white font-medium shadow-lg shadow-blue-600/30"
						>
							<LayoutDashboard size={18} />
							<span>Dashboard</span>
						</a>
						<a
							href="#"
							className="flex items-center space-x-3 py-3 px-4 rounded-xl hover:bg-slate-800/60 text-slate-400 hover:text-white transition-colors"
						>
							<CalendarDays size={18} />
							<span>Disponibilité</span>
						</a>
						<a
							href="#"
							className="flex items-center space-x-3 py-3 px-4 rounded-xl hover:bg-slate-800/60 text-slate-400 hover:text-white transition-colors"
						>
							<Users size={18} />
							<span>Clients</span>
						</a>
						<a
							href="#"
							className="flex items-center space-x-3 py-3 px-4 rounded-xl hover:bg-slate-800/60 text-slate-400 hover:text-white transition-colors"
						>
							<BedDouble size={18} />
							<span>Chambres</span>
						</a>
						<a
							href="#"
							className="flex items-center space-x-3 py-3 px-4 rounded-xl hover:bg-slate-800/60 text-slate-400 hover:text-white transition-colors"
						>
							<Calendar size={18} />
							<span>Planning</span>
						</a>
						<a
							href="#"
							className="flex items-center space-x-3 py-3 px-4 rounded-xl hover:bg-slate-800/60 text-slate-400 hover:text-white transition-colors"
						>
							<BookmarkCheck size={18} />
							<span>Réservation</span>
						</a>
						<a
							href="#"
							className="flex items-center space-x-3 py-3 px-4 rounded-xl hover:bg-slate-800/60 text-slate-400 hover:text-white transition-colors"
						>
							<CreditCard size={18} />
							<span>Paiement</span>
						</a>
						<a
							href="#"
							className="flex items-center space-x-3 py-3 px-4 rounded-xl hover:bg-slate-800/60 text-slate-400 hover:text-white transition-colors"
						>
							<Settings size={18} />
							<span>Paramètres</span>
						</a>
					</nav>
				</div>

				{/* Logout */}
				<div>
					<a
						href="#"
						className="flex items-center space-x-3 py-3 px-4 rounded-xl hover:bg-red-500/10 text-slate-400 hover:text-red-400 transition-colors"
					>
						<LogOut size={18} />
						<span>Déconnexion</span>
					</a>
				</div>
			</aside>

			{/* 2. MAIN CONTENT AREA */}
			<main className="flex-1 flex flex-col overflow-y-auto">
				{/* Top Header */}
				<header className="flex justify-between items-center px-8 py-6 bg-white border-b border-slate-100">
					<div>
						<h2 className="text-2xl font-bold text-slate-900">
							Tableau de bord
						</h2>
						<p className="text-xs text-slate-500">
							Vue d'ensemble de votre hôtel
						</p>
					</div>

					<div className="flex items-center space-x-4">
						{/* Notification Bell */}
						<button className="relative p-2 rounded-full bg-slate-50 hover:bg-slate-100 text-slate-600 transition-colors">
							<Bell size={20} />
							<span className="absolute top-1.5 right-1.5 w-2 h-2 bg-blue-600 rounded-full"></span>
						</button>

						{/* User Profile */}
						<div className="flex items-center space-x-3 pl-2 border-l border-slate-200">
							<img
								src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=faces"
								alt="John Doe"
								className="w-10 h-10 rounded-full object-cover"
							/>
							<div className="text-left">
								<p className="text-sm font-semibold text-slate-800 leading-none">
									John Doe
								</p>
								<p className="text-[11px] text-slate-500 mt-1">
									Administrateur
								</p>
							</div>
							<ChevronDown size={14} className="text-slate-400" />
						</div>
					</div>
				</header>

				{/* Dashboard Body */}
				<div className="p-8 space-y-6">
					{/* KPI CARDS GRID */}
					<div className="grid grid-cols-4 gap-6">
						{/* Card 1 */}
						<div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 flex flex-col justify-between">
							<div className="flex justify-between items-start">
								<div>
									<p className="text-xs font-medium text-slate-500">
										Arrivées
									</p>
									<p className="text-[11px] text-slate-400">
										Cette semaine
									</p>
								</div>
								<div className="p-2.5 bg-blue-50 text-blue-600 rounded-xl">
									<Calendar size={20} />
								</div>
							</div>
							<div className="flex items-baseline justify-between mt-4">
								<h3 className="text-3xl font-bold text-slate-900">
									54
								</h3>
								<span className="flex items-center text-xs font-semibold text-emerald-600 bg-emerald-50 px-2 py-1 rounded-lg">
									<TrendingUp size={12} className="mr-1" />{" "}
									+12%
								</span>
							</div>
						</div>

						{/* Card 2 */}
						<div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 flex flex-col justify-between">
							<div className="flex justify-between items-start">
								<div>
									<p className="text-xs font-medium text-slate-500">
										Départs
									</p>
									<p className="text-[11px] text-slate-400">
										Cette semaine
									</p>
								</div>
								<div className="p-2.5 bg-emerald-50 text-emerald-600 rounded-xl">
									<CalendarDays size={20} />
								</div>
							</div>
							<div className="flex items-baseline justify-between mt-4">
								<h3 className="text-3xl font-bold text-slate-900">
									12
								</h3>
								<span className="flex items-center text-xs font-semibold text-emerald-600 bg-emerald-50 px-2 py-1 rounded-lg">
									<TrendingUp size={12} className="mr-1" />{" "}
									+8%
								</span>
							</div>
						</div>

						{/* Card 3 */}
						<div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 flex flex-col justify-between">
							<div className="flex justify-between items-start">
								<div>
									<p className="text-xs font-medium text-slate-500">
										Chambres occupées
									</p>
								</div>
								<div className="p-2.5 bg-indigo-50 text-indigo-900 rounded-xl">
									<BedDouble size={20} />
								</div>
							</div>
							<div className="flex items-center justify-between mt-4">
								<div>
									<h3 className="text-3xl font-bold text-slate-900">
										50
									</h3>
									<p className="text-xs text-slate-400">
										sur 80
									</p>
								</div>
								{/* Simple Progress Ring simulation */}
								<div className="relative w-12 h-12 flex items-center justify-center rounded-full bg-blue-50 text-blue-600 font-bold text-xs">
									62%
								</div>
							</div>
						</div>

						{/* Card 4 */}
						<div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 flex flex-col justify-between">
							<div className="flex justify-between items-start">
								<div>
									<p className="text-xs font-medium text-slate-500">
										Revenus aujourd'hui
									</p>
								</div>
								<div className="p-2.5 bg-amber-50 text-amber-600 rounded-xl">
									<CreditCard size={20} />
								</div>
							</div>
							<div className="flex items-baseline justify-between mt-4">
								<h3 className="text-3xl font-bold text-slate-900">
									$967
								</h3>
								<span className="flex items-center text-xs font-semibold text-emerald-600 bg-emerald-50 px-2 py-1 rounded-lg">
									<TrendingUp size={12} className="mr-1" />{" "}
									+15%
								</span>
							</div>
						</div>
					</div>

					{/* LOWER SECTION: TABLES & SIDE PANELS */}
					<div className="grid grid-cols-3 gap-6">
						{/* Left 2 Columns: Reservations Table */}
						<div className="col-span-2 bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
							{/* Header & Search */}
							<div className="flex justify-between items-center mb-6">
								<div className="flex items-center space-x-3">
									<div className="p-2 bg-slate-100 rounded-lg text-slate-700">
										<CalendarDays size={18} />
									</div>
									<h3 className="text-base font-bold text-slate-900">
										Réservations
									</h3>
								</div>

								<div className="flex items-center space-x-3">
									<div className="relative">
										<span className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none text-slate-400">
											<Search size={14} />
										</span>
										<input
											type="text"
											placeholder="Rechercher un nom, une chambre, un ID..."
											className="pl-9 pr-4 py-2 text-xs bg-slate-50 border border-slate-200 rounded-xl outline-none focus:border-blue-500 w-64"
										/>
									</div>
									<button className="flex items-center space-x-1.5 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-xl text-xs font-medium shadow-md shadow-blue-600/20 transition-all">
										<Plus size={14} />
										<span>Ajouter</span>
									</button>
								</div>
							</div>

							{/* Tabs */}
							<div className="flex space-x-6 border-b border-slate-100 text-xs font-medium mb-4">
								<button className="pb-3 text-blue-600 border-b-2 border-blue-600">
									Arrivées
								</button>
								<button className="pb-3 text-slate-400 hover:text-slate-600">
									Départs
								</button>
								<button className="pb-3 text-slate-400 hover:text-slate-600">
									Séjour
								</button>
								<button className="pb-3 text-slate-400 hover:text-slate-600">
									En cours
								</button>
							</div>

							{/* Table */}
							<div className="overflow-x-auto">
								<table className="w-full text-left border-collapse">
									<thead>
										<tr className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider border-b border-slate-100">
											<th className="pb-3">ID</th>
											<th className="pb-3">Client</th>
											<th className="pb-3">Chambre</th>
											<th className="pb-3">
												Date d'arrivée
											</th>
											<th className="pb-3">Statut</th>
											<th className="pb-3 text-right">
												Actions
											</th>
										</tr>
									</thead>
									<tbody className="divide-y divide-slate-50 text-xs">
										<tr>
											<td className="py-3.5 font-medium text-slate-700">
												#1245
											</td>
											<td className="py-3.5 font-semibold text-slate-900">
												Mariska Venus
											</td>
											<td className="py-3.5 text-slate-600">
												28
											</td>
											<td className="py-3.5 text-slate-600">
												31 juil. 2019
											</td>
											<td className="py-3.5">
												<span className="px-2.5 py-1 rounded-full text-[10px] font-medium bg-emerald-50 text-emerald-600">
													Arrivée
												</span>
											</td>
											<td className="py-3.5 text-right text-slate-400">
												<button className="hover:text-slate-600">
													<MoreVertical size={14} />
												</button>
											</td>
										</tr>

										<tr>
											<td className="py-3.5 font-medium text-slate-700">
												#1244
											</td>
											<td className="py-3.5 font-semibold text-slate-900">
												Jean Dupont
											</td>
											<td className="py-3.5 text-slate-600">
												15
											</td>
											<td className="py-3.5 text-slate-600">
												31 juil. 2019
											</td>
											<td className="py-3.5">
												<span className="px-2.5 py-1 rounded-full text-[10px] font-medium bg-blue-50 text-blue-600">
													Réservée
												</span>
											</td>
											<td className="py-3.5 text-right text-slate-400">
												<button className="hover:text-slate-600">
													<MoreVertical size={14} />
												</button>
											</td>
										</tr>

										<tr>
											<td className="py-3.5 font-medium text-slate-700">
												#1243
											</td>
											<td className="py-3.5 font-semibold text-slate-900">
												Sophie Martin
											</td>
											<td className="py-3.5 text-slate-600">
												22
											</td>
											<td className="py-3.5 text-slate-600">
												30 juil. 2019
											</td>
											<td className="py-3.5">
												<span className="px-2.5 py-1 rounded-full text-[10px] font-medium bg-emerald-50 text-emerald-600">
													Arrivée
												</span>
											</td>
											<td className="py-3.5 text-right text-slate-400">
												<button className="hover:text-slate-600">
													<MoreVertical size={14} />
												</button>
											</td>
										</tr>

										<tr>
											<td className="py-3.5 font-medium text-slate-700">
												#1242
											</td>
											<td className="py-3.5 font-semibold text-slate-900">
												Thomas Leroy
											</td>
											<td className="py-3.5 text-slate-600">
												12
											</td>
											<td className="py-3.5 text-slate-600">
												30 juil. 2019
											</td>
											<td className="py-3.5">
												<span className="px-2.5 py-1 rounded-full text-[10px] font-medium bg-amber-50 text-amber-600">
													En cours
												</span>
											</td>
											<td className="py-3.5 text-right text-slate-400">
												<button className="hover:text-slate-600">
													<MoreVertical size={14} />
												</button>
											</td>
										</tr>

										<tr>
											<td className="py-3.5 font-medium text-slate-700">
												#1241
											</td>
											<td className="py-3.5 font-semibold text-slate-900">
												Claire Bernard
											</td>
											<td className="py-3.5 text-slate-600">
												07
											</td>
											<td className="py-3.5 text-slate-600">
												29 juil. 2019
											</td>
											<td className="py-3.5">
												<span className="px-2.5 py-1 rounded-full text-[10px] font-medium bg-rose-50 text-rose-600">
													Départ
												</span>
											</td>
											<td className="py-3.5 text-right text-slate-400">
												<button className="hover:text-slate-600">
													<MoreVertical size={14} />
												</button>
											</td>
										</tr>
									</tbody>
								</table>
							</div>
						</div>

						{/* Right Column: Activities & Weekly Stats */}
						<div className="space-y-6">
							{/* Activités du jour */}
							<div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
								<div className="flex items-center space-x-2 mb-4">
									<TrendingUp
										size={16}
										className="text-blue-600"
									/>
									<h3 className="text-sm font-bold text-slate-900">
										Activités du jour
									</h3>
								</div>

								<div className="grid grid-cols-3 gap-2 text-center">
									<div className="bg-slate-50 p-3 rounded-xl">
										<p className="text-lg font-bold text-blue-600">
											5
										</p>
										<p className="text-[10px] text-slate-400 mt-0.5 leading-tight">
											Réservations aujourd'hui
										</p>
									</div>
									<div className="bg-slate-50 p-3 rounded-xl">
										<p className="text-lg font-bold text-emerald-600">
											22
										</p>
										<p className="text-[10px] text-slate-400 mt-0.5 leading-tight">
											Clients aujourd'hui
										</p>
									</div>
									<div className="bg-slate-50 p-3 rounded-xl">
										<p className="text-lg font-bold text-slate-800">
											$967
										</p>
										<p className="text-[10px] text-slate-400 mt-0.5 leading-tight">
											Revenus aujourd'hui
										</p>
									</div>
								</div>
							</div>

							{/* Statistiques hebdomadaires (Recharts) */}
							<div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
								<div className="flex justify-between items-center mb-4">
									<h3 className="text-sm font-bold text-slate-900">
										Statistiques hebdomadaires
									</h3>
									<button className="flex items-center text-xs text-slate-500 font-medium">
										<span>Revenus</span>
										<ChevronDown
											size={12}
											className="ml-1"
										/>
									</button>
								</div>

								{/* Intégration du composant Chart Recharts */}
								<Chart
									data={weeklyData}
									type="bar"
									height={160}
									color="#1E3A8A"
								/>
							</div>
						</div>
					</div>
				</div>
			</main>
		</div>
	);
}
