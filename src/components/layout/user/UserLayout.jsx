// import { NavLink, useNavigate } from "react-router-dom";

// import { useAuth } from "../../../context/AuthContext";

// export default function UserLayout({ children }) {
//   const { logout, user } = useAuth();
//   const navigate = useNavigate();

//   const handleLogout = () => {
//     logout();
//     navigate("/login");
//   };

//   return (
//     <div className="min-h-screen bg-slate-100 flex flex-col">
//       {/* ================= HEADER ================= */}
//       <header className="bg-white shadow-sm">
//         <div className="max-w-5xl mx-auto px-6 h-16 flex items-center justify-between">
//           {/* BRAND */}
//           <div className="flex items-center gap-3">
//             <div className="w-9 h-9 rounded-xl bg-indigo-600 flex items-center justify-center text-white font-bold">
//               A
//             </div>
//             <span className="font-semibold text-slate-800">Digital Card</span>
//           </div>

//           {/* NAV */}
//           <nav className="flex items-center gap-6 text-sm">
//             <NavLink
//               to="/user/my-card"
//               className={({ isActive }) =>
//                 `font-medium transition ${
//                   isActive
//                     ? "text-indigo-600"
//                     : "text-slate-600 hover:text-indigo-600"
//                 }`
//               }
//             >
//               👤 My Card
//             </NavLink>

//             <NavLink
//               to="/user/edit-card"
//               className={({ isActive }) =>
//                 `font-medium transition ${
//                   isActive
//                     ? "text-indigo-600"
//                     : "text-slate-600 hover:text-indigo-600"
//                 }`
//               }
//             >
//               ✏️ Edit Card
//             </NavLink>

//             <button
//               onClick={handleLogout}
//               className="text-slate-500 hover:text-red-500 transition"
//             >
//               🚪 Logout
//             </button>
//           </nav>
//         </div>
//       </header>

//       {/* ================= CONTENT ================= */}
//       <main className="flex-1">
//         <div className="max-w-5xl mx-auto px-6 py-8">{children}</div>
//       </main>

//       {/* ================= FOOTER ================= */}
//       <footer className="text-center text-xs text-slate-400 py-4">
//         © {new Date().getFullYear()} Digital Card Platform
//       </footer>
//     </div>
//   );
// }


// //src/components/layout/user/UserLayout.jsx
// import { NavLink, useNavigate } from "react-router-dom";
// import { useState } from "react";
// import { Menu, X } from "lucide-react";
// import { useAuth } from "../../../context/AuthContext";

// export default function UserLayout({ children }) {
//   const { logout, user } = useAuth();
//   const navigate = useNavigate();
//   const [sidebarOpen, setSidebarOpen] = useState(false);

//   const handleLogout = () => {
//     logout();
//     navigate("/login");
//   };

//   const menu = [
//     { name: "My Card", path: "/user/my-card", icon: "👤" },
//     { name: "Edit Card", path: "/user/edit-card", icon: "✏️" },

//     { name: "Calendar", path: "/my-calender", icon: "📅" },

//     { name: "Contact", path: "/user/save-card", icon: "👤" },
//   ];

//   return (
//     <div className="min-h-screen flex bg-slate-100">
//       {/* ================= MOBILE OVERLAY ================= */}
//       {sidebarOpen && (
//         <div
//           className="fixed inset-0 bg-black/40 z-40 lg:hidden"
//           onClick={() => setSidebarOpen(false)}
//         />
//       )}

//       {/* ================= SIDEBAR ================= */}
//       <aside
//         className={`fixed inset-y-0 left-0 w-64 bg-gradient-to-b
//         from-slate-900 to-slate-800 text-white shadow-2xl z-50
//         transform transition-transform duration-300
//         ${sidebarOpen ? "translate-x-0" : "-translate-x-full"}
//         lg:translate-x-0`}
//       >
//         <div className="h-full flex flex-col">
//           {/* BRAND */}
//           <div className="px-6 py-5 border-b border-white/10 flex items-center justify-between">
//             <div>
//               <h1 className="text-2xl font-extrabold tracking-wide">
//                 Digital<span className="text-indigo-400">Card</span>
//               </h1>
//               <p className="text-xs text-white/60 mt-1">User Panel</p>
//             </div>

//             {/* CLOSE (MOBILE) */}
//             <button
//               className="lg:hidden text-white/70"
//               onClick={() => setSidebarOpen(false)}
//             >
//               <X size={22} />
//             </button>
//           </div>

//           {/* MENU */}
//           <nav className="flex-1 px-4 py-6 space-y-2 overflow-y-auto">
//             {menu.map((item) => (
//               <NavLink
//                 key={item.path}
//                 to={item.path}
//                 onClick={() => setSidebarOpen(false)}
//                 className={({ isActive }) =>
//                   `flex items-center gap-3 px-4 py-3 rounded-xl transition-all
//                   ${
//                     isActive
//                       ? "bg-gradient-to-r from-indigo-500 to-purple-500 shadow-lg"
//                       : "hover:bg-white/10"
//                   }`
//                 }
//               >
//                 <span className="text-lg">{item.icon}</span>
//                 <span className="font-medium">{item.name}</span>
//               </NavLink>
//             ))}
//           </nav>

//           {/* USER INFO */}
//           <div className="px-6 py-4 border-t border-white/10">
//             <div className="flex items-center gap-3 mb-3">
//               <div className="w-9 h-9 rounded-full bg-indigo-600 flex items-center justify-center font-bold">
//                 {user?.name?.[0] || "U"}
//               </div>
//               <div>
//                 <p className="text-sm font-medium">{user?.name || "User"}</p>
//                 <p className="text-xs text-white/60">User</p>
//               </div>
//             </div>

//             <button
//               onClick={handleLogout}
//               className="w-full text-sm text-left px-4 py-2 rounded-lg
//                          bg-white/10 hover:bg-red-500/20 text-red-300 transition"
//             >
//               🚪 Logout
//             </button>
//           </div>
//         </div>
//       </aside>

//       {/* ================= MAIN ================= */}
//       <div className="flex-1 lg:ml-64 flex flex-col">
//         {/* HEADER */}
//         <header className="h-16 bg-white shadow-sm flex items-center justify-between px-4 lg:px-6">
//           {/* MOBILE MENU BUTTON */}
//           <button
//             className="lg:hidden text-slate-700"
//             onClick={() => setSidebarOpen(true)}
//           >
//             <Menu size={22} />
//           </button>

//           <h2 className="text-lg font-semibold text-slate-800">
//             Welcome, {user?.name || "User"}
//           </h2>

//           <span className="hidden sm:block text-sm text-slate-500">
//             User Dashboard
//           </span>
//         </header>

//         {/* CONTENT */}
//         <main className="flex-1 p-4 lg:p-6">{children}</main>

//         {/* FOOTER */}
//         <footer className="text-center text-xs text-slate-400 py-4">
//           © {new Date().getFullYear()} OneDesk
//         </footer>
//       </div>
//     </div>
//   );
// }


// // src/components/layout/user/UserLayout.jsx
// import { NavLink, useNavigate } from "react-router-dom";
// import { useState } from "react";
// import { Menu, X } from "lucide-react";
// import { useAuth } from "../../../context/AuthContext";

// export default function UserLayout({ children }) {
//   const { logout, user } = useAuth();
//   const navigate = useNavigate();
//   const [sidebarOpen, setSidebarOpen] = useState(false);

//   const handleLogout = () => {
//     logout();
//     navigate("/login");
//   };

//   const menu = [
//     { name: "My Card", path: "/user/my-card", icon: "👤" },
//     { name: "Edit Card", path: "/user/edit-card", icon: "✏️" },
//     { name: "Calendar", path: "/my-calender", icon: "📅" },
//     { name: "Contact", path: "/user/save-card", icon: "👤" },
//   ];

//   return (
//     <div className="min-h-screen flex bg-[hsl(var(--bg-primary))] text-[hsl(var(--text-primary))]">
//       {/* MOBILE OVERLAY */}
//       {sidebarOpen && (
//         <div
//           className="fixed inset-0 bg-black/60 z-40 lg:hidden backdrop-blur-sm"
//           onClick={() => setSidebarOpen(false)}
//         />
//       )}

//       {/* SIDEBAR */}
//       <aside
//         className={`fixed inset-y-0 left-0 w-64 bg-[hsl(var(--card-bg))] border-r border-[hsl(var(--border))]
//           shadow-2xl z-50 transform transition-transform duration-300 ease-in-out
//           ${sidebarOpen ? "translate-x-0" : "-translate-x-full"}
//           lg:translate-x-0`}
//       >
//         <div className="h-full flex flex-col">
//           {/* BRAND */}
//           <div className="px-6 py-5 border-b border-[hsl(var(--border))] flex items-center justify-between">
//             <div>
//               <h1 className="text-2xl font-extrabold tracking-wide">
//                 Digital<span className="text-[hsl(var(--accent))]">Card</span>
//               </h1>
//               <p className="text-xs text-[hsl(var(--text-muted))] mt-1">User Panel</p>
//             </div>

//             {/* CLOSE (MOBILE) */}
//             <button
//               className="lg:hidden text-[hsl(var(--text-secondary))] hover:text-[hsl(var(--accent))]"
//               onClick={() => setSidebarOpen(false)}
//             >
//               <X size={22} />
//             </button>
//           </div>

//           {/* MENU */}
//           <nav className="flex-1 px-4 py-6 space-y-2 overflow-y-auto">
//             {menu.map((item) => (
//               <NavLink
//                 key={item.path}
//                 to={item.path}
//                 onClick={() => setSidebarOpen(false)}
//                 className={({ isActive }) =>
//                   `flex items-center gap-3 px-5 py-3.5 rounded-xl transition-all duration-200 font-medium
//                   ${
//                     isActive
//                       ? "bg-[hsl(var(--accent))] text-white shadow-md"
//                       : "text-[hsl(var(--text-secondary))] hover:bg-[hsl(var(--accent)/0.12)] hover:text-[hsl(var(--accent))]"
//                   }`
//                 }
//               >
//                 <span className="text-xl opacity-90">{item.icon}</span>
//                 <span>{item.name}</span>
//               </NavLink>
//             ))}
//           </nav>

//           {/* USER INFO + LOGOUT */}
//           <div className="px-6 py-5 border-t border-[hsl(var(--border))] mt-auto">
//             <div className="flex items-center gap-3 mb-4">
//               <div className="w-10 h-10 rounded-full bg-[hsl(var(--accent))] flex items-center justify-center font-bold text-white shadow-md">
//                 {user?.name?.[0]?.toUpperCase() || "U"}
//               </div>
//               <div className="min-w-0">
//                 <p className="text-sm font-medium truncate">{user?.name || "User"}</p>
//                 <p className="text-xs text-[hsl(var(--text-muted))]">User</p>
//               </div>
//             </div>

//             <button
//               onClick={handleLogout}
//               className="w-full text-sm text-left px-4 py-2.5 rounded-xl
//                          bg-[hsl(var(--accent)/0.1)] hover:bg-[hsl(var(--accent)/0.2)]
//                          text-[hsl(var(--accent))] transition-all flex items-center gap-2"
//             >
//               <span>Logout</span>
//               <span className="text-lg">🚪</span>
//             </button>
//           </div>
//         </div>
//       </aside>

//       {/* MAIN CONTENT AREA */}
//       <div className="flex-1 lg:ml-64 flex flex-col min-h-screen">
//         {/* HEADER */}
//         <header className="h-16 bg-[hsl(var(--card-bg))] border-b border-[hsl(var(--border))] flex items-center justify-between px-4 lg:px-6 shadow-sm">
//           {/* MOBILE MENU BUTTON */}
//           <button
//             className="lg:hidden text-[hsl(var(--text-secondary))] hover:text-[hsl(var(--accent))]"
//             onClick={() => setSidebarOpen(true)}
//           >
//             <Menu size={24} />
//           </button>

//           <h2 className="text-lg font-semibold text-[hsl(var(--text-primary))]">
//             Welcome, {user?.name || "User"}
//           </h2>

//           <span className="hidden sm:block text-sm text-[hsl(var(--text-muted))]">
//             User Dashboard
//           </span>
//         </header>

//         {/* CONTENT */}
//         <main className="flex-1 p-4 lg:p-6 overflow-auto">
//           {children}
//         </main>

//         {/* FOOTER */}
//         <footer className="text-center text-xs text-[hsl(var(--text-muted))] py-4 border-t border-[hsl(var(--border))]">
//           © {new Date().getFullYear()} OneDesk Digital
//         </footer>
//       </div>
//     </div>
//   );
// }

// // src/components/layout/user/UserLayout.jsx
// import { NavLink, useNavigate } from "react-router-dom";
// import { useState } from "react";
// import { Menu, X, IdCard, Edit, Calendar, Save } from "lucide-react";
// import { useAuth } from "../../../context/AuthContext";

// export default function UserLayout({ children }) {
//   const { logout, user } = useAuth();
//   const navigate = useNavigate();
//   const [sidebarOpen, setSidebarOpen] = useState(false);

//   const handleLogout = () => {
//     logout();
//     navigate("/login");
//   };

//   const menu = [
//     { name: "My Card", path: "/user/my-card", icon: IdCard },
//     { name: "Edit Card", path: "/user/edit-card", icon: Edit },
//     { name: "Calendar", path: "/my-calender", icon: Calendar },
//     { name: "Contact", path: "/user/save-card", icon: Save },
//   ];

//   return (
//     <div className="min-h-screen flex bg-[hsl(var(--bg-primary))] text-[hsl(var(--text-primary))]">
//       {/* MOBILE OVERLAY */}
//       {sidebarOpen && (
//         <div
//           className="fixed inset-0 bg-black/60 z-40 lg:hidden backdrop-blur-sm"
//           onClick={() => setSidebarOpen(false)}
//         />
//       )}

//       {/* SIDEBAR */}
//       <aside
//         className={`fixed inset-y-0 left-0 w-64 bg-[hsl(var(--card-bg))] border-r border-[hsl(var(--border))]
//           shadow-2xl z-50 transform transition-transform duration-300 ease-in-out
//           ${sidebarOpen ? "translate-x-0" : "-translate-x-full"}
//           lg:translate-x-0`}
//       >
//         <div className="h-full flex flex-col">
//           {/* BRAND */}
//           <div className="px-6 py-5 border-b border-[hsl(var(--border))] flex items-center justify-between">
//             <div>
//               <h1 className="text-2xl font-extrabold tracking-wide">
//                 Digital<span className="text-[hsl(var(--accent))]">Card</span>
//               </h1>
//               <p className="text-xs text-[hsl(var(--text-muted))] mt-1">User Panel</p>
//             </div>

//             {/* CLOSE (MOBILE) */}
//             <button
//               className="lg:hidden text-[hsl(var(--text-secondary))] hover:text-[hsl(var(--accent))]"
//               onClick={() => setSidebarOpen(false)}
//             >
//               <X size={22} />
//             </button>
//           </div>

//           {/* MENU */}
//           <nav className="flex-1 px-4 py-6 space-y-2 overflow-y-auto">
//             {menu.map((item) => (
//               <NavLink
//                 key={item.path}
//                 to={item.path}
//                 onClick={() => setSidebarOpen(false)}
//                 className={({ isActive }) =>
//                   `flex items-center gap-3.5 px-5 py-3.5 rounded-xl transition-all duration-200 font-medium
//                   ${
//                     isActive
//                       ? "bg-[hsl(var(--accent))] text-white shadow-md"
//                       : "text-[hsl(var(--text-secondary))] hover:bg-[hsl(var(--accent)/0.12)] hover:text-[hsl(var(--accent))]"
//                   }`
//                 }
//               >
//                 <item.icon
//                   size={22}
//                   strokeWidth={2.2}
//                   className="opacity-90 group-hover:opacity-100 transition-opacity flex-shrink-0"
//                 />
//                 <span className="truncate">{item.name}</span>
//               </NavLink>
//             ))}
//           </nav>

//           {/* USER INFO + LOGOUT */}
//           <div className="px-6 py-5 border-t border-[hsl(var(--border))] mt-auto">
//             <div className="flex items-center gap-3 mb-4">
//               <div className="w-10 h-10 rounded-full bg-[hsl(var(--accent))] flex items-center justify-center font-bold text-white shadow-md">
//                 {user?.name?.[0]?.toUpperCase() || "U"}
//               </div>
//               <div className="min-w-0">
//                 <p className="text-sm font-medium truncate">{user?.name || "User"}</p>
//                 <p className="text-xs text-[hsl(var(--text-muted))]">User</p>
//               </div>
//             </div>

//             <button
//               onClick={handleLogout}
//               className="w-full text-sm text-left px-4 py-2.5 rounded-xl
//                          bg-[hsl(var(--accent)/0.1)] hover:bg-[hsl(var(--accent)/0.2)]
//                          text-[hsl(var(--accent))] transition-all flex items-center gap-2.5"
//             >
//               <span>Logout</span>
//               <X size={18} className="rotate-45" />
//             </button>
//           </div>
//         </div>
//       </aside>

//       {/* MAIN CONTENT AREA */}
//       <div className="flex-1 lg:ml-64 flex flex-col min-h-screen">
//         {/* HEADER */}
//         <header className="h-16 bg-[hsl(var(--card-bg))] border-b border-[hsl(var(--border))] flex items-center justify-between px-4 lg:px-6 shadow-sm">
//           {/* MOBILE MENU BUTTON */}
//           <button
//             className="lg:hidden text-[hsl(var(--text-secondary))] hover:text-[hsl(var(--accent))]"
//             onClick={() => setSidebarOpen(true)}
//           >
//             <Menu size={24} />
//           </button>

//           <h2 className="text-lg font-semibold text-[hsl(var(--text-primary))]">
//             Welcome, {user?.name || "User"}
//           </h2>

//           <span className="hidden sm:block text-sm text-[hsl(var(--text-muted))]">
//             User Dashboard
//           </span>
//         </header>

//         {/* CONTENT */}
//         <main className="flex-1 p-4 lg:p-6 overflow-auto">
//           {children}
//         </main>

//         {/* FOOTER */}
//         <footer className="text-center text-xs text-[hsl(var(--text-muted))] py-4 border-t border-[hsl(var(--border))]">
//           © {new Date().getFullYear()} OneDesk Digital
//         </footer>
//       </div>
//     </div>
//   );
// }

// // src/components/layout/user/UserLayout.jsx
// import { NavLink, useNavigate } from "react-router-dom";
// import { useState } from "react";
// import { Menu, X, IdCard, Edit, Calendar, Save } from "lucide-react";
// import { useAuth } from "../../../context/AuthContext";

// export default function UserLayout({ children }) {
//   const { logout, user, brand } = useAuth(); // ← Added brand from context
//   const navigate = useNavigate();
//   const [sidebarOpen, setSidebarOpen] = useState(false);

//   const handleLogout = () => {
//     logout();
//     navigate("/login");
//   };

//   const menu = [
//     { name: "My Card", path: "/user/my-card", icon: IdCard },
//     { name: "Edit Card", path: "/user/edit-card", icon: Edit },
//     { name: "Calendar", path: "/my-calender", icon: Calendar },
//     { name: "Contact", path: "/user/save-card", icon: Save },
//   ];

//   // Logo logic (same as Sidebar)
//   const orgLogo = brand?.logo_url || "/assets/logo1.jpeg"; // fallback
//   const orgName = brand?.brand_name || user?.organization_name || user?.name || "One Desk Digital";
//   const orgInitial = orgName.charAt(0).toUpperCase();

//   return (
//     <div className="min-h-screen flex bg-[hsl(var(--bg-primary))] text-[hsl(var(--text-primary))]">
//       {/* MOBILE OVERLAY */}
//       {sidebarOpen && (
//         <div
//           className="fixed inset-0 bg-black/60 z-40 lg:hidden backdrop-blur-sm"
//           onClick={() => setSidebarOpen(false)}
//         />
//       )}

//       {/* SIDEBAR */}
//       <aside
//         className={`fixed inset-y-0 left-0 w-64 bg-[hsl(var(--card-bg))] border-r border-[hsl(var(--border))]
//           shadow-2xl z-50 transform transition-transform duration-300 ease-in-out
//           ${sidebarOpen ? "translate-x-0" : "-translate-x-full"}
//           lg:translate-x-0`}
//       >
//         <div className="h-full flex flex-col">
//           {/* BRAND LOGO – same as Sidebar */}
//           <div className="px-6 py-5 border-b border-[hsl(var(--border))] flex items-center justify-center">
//             <div className="h-20 border-b border-[hsl(var(--border))] bg-[hsl(var(--bg-secondary)/0.6)] flex items-center justify-center px-22 py-4">
//               {orgLogo ? (
//                 <img
//                   src={orgLogo}
//                   alt={orgName}
//                   className="w-20 h-20 object-contain"
//                   onError={(e) => {
//                     e.currentTarget.style.display = "none";
//                     e.currentTarget.parentNode.innerHTML = orgInitial;
//                   }}
//                 />
//               ) : (
//                 orgInitial
//               )}
//             </div>
//           </div>

//           {/* MENU */}
//           <nav className="flex-1 px-4 py-6 space-y-2 overflow-y-auto">
//             {menu.map((item) => (
//               <NavLink
//                 key={item.path}
//                 to={item.path}
//                 onClick={() => setSidebarOpen(false)}
//                 className={({ isActive }) =>
//                   `flex items-center gap-3.5 px-5 py-3.5 rounded-xl transition-all duration-200 font-medium
//                   ${
//                     isActive
//                       ? "bg-[hsl(var(--accent))] text-white shadow-md"
//                       : "text-[hsl(var(--text-secondary))] hover:bg-[hsl(var(--accent)/0.12)] hover:text-[hsl(var(--accent))]"
//                   }`
//                 }
//               >
//                 <item.icon
//                   size={22}
//                   strokeWidth={2.2}
//                   className="opacity-90 group-hover:opacity-100 transition-opacity flex-shrink-0"
//                 />
//                 <span className="truncate">{item.name}</span>
//               </NavLink>
//             ))}
//           </nav>

//           {/* USER INFO + LOGOUT */}
//           <div className="px-6 py-5 border-t border-[hsl(var(--border))] mt-auto">
//             <div className="flex items-center gap-3 mb-4">
//               <div className="w-10 h-10 rounded-full bg-[hsl(var(--accent))] flex items-center justify-center font-bold text-white shadow-md">
//                 {user?.name?.[0]?.toUpperCase() || "U"}
//               </div>
//               <div className="min-w-0">
//                 <p className="text-sm font-medium truncate">{user?.name || "User"}</p>
//                 <p className="text-xs text-[hsl(var(--text-muted))]">User</p>
//               </div>
//             </div>

//             <button
//               onClick={handleLogout}
//               className="w-full text-sm text-left px-20 py-2.5 rounded-xl
//                          bg-[hsl(var(--accent)/0.1)] hover:bg-[hsl(var(--accent)/0.2)]
//                          text-[hsl(var(--accent))] transition-all flex items-center gap-2.5"
//             >
//               <span>Logout</span>
             
//             </button>
//           </div>
//         </div>
//       </aside>

//       {/* MAIN CONTENT AREA */}
//       <div className="flex-1 lg:ml-64 flex flex-col min-h-screen">
//         {/* HEADER */}
//         <header className="h-16 bg-[hsl(var(--card-bg))] border-b border-[hsl(var(--border))] flex items-center justify-between px-4 lg:px-6 shadow-sm">
//           {/* MOBILE MENU BUTTON */}
//           <button
//             className="lg:hidden text-[hsl(var(--text-secondary))] hover:text-[hsl(var(--accent))]"
//             onClick={() => setSidebarOpen(true)}
//           >
//             <Menu size={24} />
//           </button>

//           <h2 className="text-lg font-semibold text-[hsl(var(--text-primary))]">
//             Welcome, {user?.name || "User"}
//           </h2>

//           <span className="hidden sm:block text-sm text-[hsl(var(--text-muted))]">
//             User Dashboard
//           </span>
//         </header>

//         {/* CONTENT */}
//         <main className="flex-1 p-4 lg:p-6 overflow-auto">
//           {children}
//         </main>

//         {/* FOOTER */}
//         <footer className="text-center text-xs text-[hsl(var(--text-muted))] py-4 border-t border-[hsl(var(--border))]">
//           © {new Date().getFullYear()} {orgName}
//         </footer>
//       </div>
//     </div>
//   );
// }

// // src/components/layout/user/UserLayout.jsx
// import { NavLink, useNavigate } from "react-router-dom";
// import { useState, useEffect } from "react";
// import { Menu, X, IdCard, Edit, Calendar, Save, LogOut } from "lucide-react";
// import { useAuth } from "../../../context/AuthContext";

// export default function UserLayout({ children }) {
//   const { logout, user, brand } = useAuth();
//   const navigate = useNavigate();
//   const [sidebarOpen, setSidebarOpen] = useState(false);

//   // Force Light Mode when User Dashboard loads
//   useEffect(() => {
//     document.documentElement.classList.remove("dark");
//     localStorage.setItem("theme", "light");
//   }, []);

//   const handleLogout = () => {
//     logout();
//     navigate("/login");
//   };

//   const menu = [
//     { name: "My Card", path: "/user/my-card", icon: IdCard },
//     { name: "Edit Card", path: "/user/edit-card", icon: Edit },
//     { name: "Calendar", path: "/my-calender", icon: Calendar },
//     { name: "Contact", path: "/user/save-card", icon: Save },
//   ];

//   const orgLogo = brand?.logo_url || "/assets/logo1.jpeg";
//   const orgName = brand?.brand_name || user?.organization_name || user?.name || "One Desk Digital";
//   const orgInitial = orgName.charAt(0).toUpperCase();

//   return (
//     <div className="min-h-screen flex bg-gray-50 text-gray-900">
//       {/* MOBILE OVERLAY */}
//       {sidebarOpen && (
//         <div
//           className="fixed inset-0 bg-black/60 z-40 lg:hidden backdrop-blur-sm"
//           onClick={() => setSidebarOpen(false)}
//         />
//       )}

//       {/* SIDEBAR */}
//       <aside
//         className={`fixed inset-y-0 left-0 w-64 bg-white border-r border-gray-200
//           shadow-xl z-50 transform transition-transform duration-300 ease-in-out
//           ${sidebarOpen ? "translate-x-0" : "-translate-x-full"} lg:translate-x-0`}
//       >
//         <div className="h-full flex flex-col">
//           {/* BRAND LOGO */}
//           <div className="px-6 py-6 border-b border-gray-200 flex items-center justify-center bg-gray-50">
//             <div className="flex flex-col items-center">
//               {orgLogo ? (
//                 <img
//                   src={orgLogo}
//                   alt={orgName}
//                   className="w-20 h-20 object-contain rounded-lg shadow-sm"
//                   onError={(e) => {
//                     e.currentTarget.style.display = "none";
//                     e.currentTarget.parentNode.innerHTML = `
//                       <div class="w-20 h-20 rounded-lg bg-orange-600 flex items-center justify-center text-white text-3xl font-bold">
//                         ${orgInitial}
//                       </div>`;
//                   }}
//                 />
//               ) : (
//                 <div className="w-20 h-20 rounded-lg bg-orange-600 flex items-center justify-center text-white text-3xl font-bold">
//                   {orgInitial}
//                 </div>
//               )}
//               <p className="mt-3 font-semibold text-gray-800 text-center">{orgName}</p>
//             </div>
//           </div>

//           {/* MENU */}
//           <nav className="flex-1 px-4 py-6 space-y-1.5 overflow-y-auto">
//             {menu.map((item) => (
//               <NavLink
//                 key={item.path}
//                 to={item.path}
//                 onClick={() => setSidebarOpen(false)}
//                 className={({ isActive }) =>
//                   `flex items-center gap-3 px-5 py-3.5 rounded-2xl transition-all duration-200 font-medium
//                   ${
//                     isActive
//                       ? "bg-orange-600 text-white shadow-md"
//                       : "text-gray-700 hover:bg-gray-100 hover:text-gray-900"
//                   }`
//                 }
//               >
//                 <item.icon size={22} strokeWidth={2.2} />
//                 <span className="truncate">{item.name}</span>
//               </NavLink>
//             ))}
//           </nav>

//           {/* USER INFO + LOGOUT */}
//           <div className="px-6 py-6 border-t border-gray-200 mt-auto bg-gray-50">
//             <div className="flex items-center gap-3 mb-5">
//               <div className="w-11 h-11 rounded-full bg-orange-600 flex items-center justify-center font-bold text-white shadow">
//                 {user?.name?.[0]?.toUpperCase() || "U"}
//               </div>
//               <div className="min-w-0">
//                 <p className="font-medium text-gray-900 truncate">{user?.name || "User"}</p>
//                 <p className="text-xs text-gray-500">User Account</p>
//               </div>
//             </div>

//             <button
//               onClick={handleLogout}
//               className="w-full flex items-center justify-center gap-2 py-3 rounded-2xl
//                          bg-red-50 hover:bg-red-100 text-red-600 font-medium transition-all"
//             >
//               <LogOut size={18} />
//               Logout
//             </button>
//           </div>
//         </div>
//       </aside>

//       {/* MAIN CONTENT AREA */}
//       <div className="flex-1 lg:ml-64 flex flex-col min-h-screen">
//         {/* HEADER */}
//         <header className="h-16 bg-white border-b border-gray-200 flex items-center justify-between px-4 lg:px-8 shadow-sm">
//           <button
//             className="lg:hidden text-gray-600 hover:text-gray-900"
//             onClick={() => setSidebarOpen(true)}
//           >
//             <Menu size={26} />
//           </button>

//           <h2 className="text-xl font-semibold text-gray-800">
//             Welcome, {user?.name?.split(" ")[0] || "User"}
//           </h2>

//           <div className="text-sm text-gray-500 hidden sm:block">
//             User Dashboard
//           </div>
//         </header>

//         {/* CONTENT */}
//         <main className="flex-1 p-4 lg:p-8 bg-gray-50 overflow-auto">
//           {children}
//         </main>

//         {/* FOOTER */}
//         <footer className="text-center text-xs text-gray-500 py-5 border-t border-gray-200 bg-white">
//           © {new Date().getFullYear()} {orgName} • All Rights Reserved
//         </footer>
//       </div>
//     </div>
//   );
// }

// src/components/layout/user/UserLayout.jsx
import { NavLink, useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import { Menu, X, IdCard, Edit, Calendar, Save, LogOut } from "lucide-react";
import { useAuth } from "../../../context/AuthContext";

export default function UserLayout({ children }) {
  const { logout, user, brand } = useAuth();
  const navigate = useNavigate();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  useEffect(() => {
    document.documentElement.classList.remove("dark");
    localStorage.setItem("theme", "light");
  }, []);

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  const menu = [
    { name: "My Card", path: "/user/my-card", icon: IdCard },
    { name: "Edit Card", path: "/user/edit-card", icon: Edit },
    { name: "Calendar", path: "/my-calender", icon: Calendar },
    { name: "Contact", path: "/user/save-card", icon: Save },
  ];

  const orgLogo = brand?.logo_url || "/assets/logo1new.jpeg";
  const orgName =
    brand?.brand_name || user?.organization_name || user?.name || "MI PROFILE";
  const orgInitial = orgName.charAt(0).toUpperCase();

  return (
    <div className="min-h-screen flex bg-[#E8EDF2] text-[#007979]">
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-[#007979]/60 z-40 lg:hidden backdrop-blur-sm"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      <aside
        className={`fixed inset-y-0 left-0 w-64 bg-white border-r border-[#E8EDF2]
          shadow-xl z-50 transform transition-transform duration-300 ease-in-out
          ${sidebarOpen ? "translate-x-0" : "-translate-x-full"} lg:translate-x-0`}
      >
        <div className="h-full flex flex-col">
          <div className="px-6 py-6 border-b border-[#E8EDF2] flex items-center justify-center bg-[#fff]">
            <div className="flex flex-col items-center">
              {orgLogo ? (
                <img
                  src={orgLogo}
                  alt={orgName}
                  className="w-20 h-20 object-contain rounded-lg shadow-sm"
                  onError={(e) => {
                    e.currentTarget.style.display = "none";
                    e.currentTarget.parentNode.innerHTML = `
                      <div class="w-20 h-20 rounded-lg bg-[#007979] flex items-center justify-center text-white text-3xl font-bold">
                        ${orgInitial}
                      </div>`;
                  }}
                />
              ) : (
                <div className="w-20 h-20 rounded-lg bg-[#007979] flex items-center justify-center text-white text-3xl font-bold">
                  {orgInitial}
                </div>
              )}

              <p className="mt-3 font-semibold text-[#007979] text-center">
                {orgName}
              </p>
            </div>
          </div>

          <nav className="flex-1 px-4 py-6 space-y-1.5 overflow-y-auto">
            {menu.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                onClick={() => setSidebarOpen(false)}
                className={({ isActive }) =>
                  `flex items-center gap-3 px-5 py-3.5 rounded-2xl transition-all duration-200 font-medium
                  ${
                    isActive
                      ? "bg-[#007979] text-white shadow-md"
                      : "text-[#007979] hover:bg-[#E8EDF2] hover:text-[#007979]"
                  }`
                }
              >
                <item.icon size={22} strokeWidth={2.2} />
                <span className="truncate">{item.name}</span>
              </NavLink>
            ))}
          </nav>

          <div className="px-6 py-6 border-t border-[#E8EDF2] mt-auto bg-[#fff]">
            <div className="flex items-center gap-3 mb-5">
              <div className="w-11 h-11 rounded-full bg-[#007979] flex items-center justify-center font-bold text-white shadow">
                {user?.name?.[0]?.toUpperCase() || "U"}
              </div>

              <div className="min-w-0">
                <p className="font-medium text-[#007979] truncate">
                  {user?.name || "User"}
                </p>
                <p className="text-xs text-[#007979]/70">User Account</p>
              </div>
            </div>

            <button
              onClick={handleLogout}
              className="w-full flex items-center justify-center gap-2 py-3 rounded-2xl
                         bg-white hover:bg-[#007979] text-[#007979] hover:text-white
                         font-medium transition-all border border-[#007979]/20"
            >
              <LogOut size={18} />
              Logout
            </button>
          </div>
        </div>
      </aside>

      <div className="flex-1 lg:ml-64 flex flex-col min-h-screen">
        <header className="h-16 bg-white border-b border-[#E8EDF2] flex items-center justify-between px-4 lg:px-8 shadow-sm">
          <button
            className="lg:hidden text-[#007979] hover:text-[#007979]"
            onClick={() => setSidebarOpen(true)}
          >
            <Menu size={26} />
          </button>

          <h2 className="text-xl font-semibold text-[#007979]">
            Welcome, {user?.name?.split(" ")[0] || "User"}
          </h2>

          <div className="text-sm text-[#007979]/70 hidden sm:block">
            User Dashboard
          </div>
        </header>

        <main className="flex-1 p-4 lg:p-8 bg-[#fff] overflow-auto">
          {children}
        </main>

        <footer className="text-center text-xs text-[#007979]/70 py-5 border-t border-[#E8EDF2] bg-white">
          © {new Date().getFullYear()} {orgName} • All Rights Reserved
        </footer>
      </div>
    </div>
  );
}