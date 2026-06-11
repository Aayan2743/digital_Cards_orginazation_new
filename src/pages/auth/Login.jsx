// // src/pages/auth/Login.jsx
// import { useState } from "react";
// import { useNavigate } from "react-router-dom";
// import { useAuth } from "../../context/AuthContext";
// import { successAlert, errorAlert } from "../../utils/alert";
// import api from "../../api/axios";
// export default function Login() {
//   const { login, isAuthenticated } = useAuth();
//   const navigate = useNavigate();

//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");
//   const [role, setRole] = useState("admin");
//   const [loading, setLoading] = useState(false);

//   if (isAuthenticated) {
//     navigate(role === "admin" ? "/" : "/user/my-card", { replace: true });
//     return null;
//   }

//   const handleSubmit = async (e) => {
//     e.preventDefault();

//     if (!email || !password) {
//       errorAlert("Login Failed", "Please enter email and password");
//       return;
//     }

//     try {
//       setLoading(true);

//       const res = await api.post("/auth/org-login", {
//         username: email,
//         password: password,
//         role: role === "admin" ? "employeer" : "employee",
//       });

//       const token = res.data.token;
//       const user = res.data.user;

//       console.log("token", token);
//       // Save token
//       localStorage.setItem("token", token);

//       // Save user info (optional)
//       localStorage.setItem("user", JSON.stringify(user));

//       // Update auth context
//       login(user, token);

//       successAlert("Welcome", `Hello ${user.name}`);

//       // Redirect
//       if (user.role === "employeer") {
//         navigate("/", { replace: true });
//       } else {
//         navigate("/user/my-card", { replace: true });
//       }
//     } catch (error) {
//       console.log(error);

//       const message =
//         error.response?.data?.message || "Invalid credentials fggfgfg";

//       errorAlert("Login Failed", message);
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-600 px-4">
//       <div className="w-full max-w-md bg-white/20 backdrop-blur-xl rounded-2xl shadow-2xl p-8 border border-white/30">
//         <div className="text-center mb-6">
//           <div className="mx-auto mb-3 h-14 w-14 flex items-center justify-center rounded-full bg-white text-indigo-600 text-2xl font-bold shadow">
//             OD
//           </div>
//           <h1 className="text-3xl font-bold text-white">
//             {role === "admin" ? "Organization Login" : "User Login"}
//           </h1>
//         </div>

//         <div className="flex bg-white/20 rounded-xl p-1 mb-6">
//           <button
//             onClick={() => setRole("admin")}
//             className={`flex-1 py-2 rounded-lg text-sm font-medium transition ${
//               role === "admin"
//                 ? "bg-white text-indigo-600 shadow"
//                 : "text-white/80"
//             }`}
//           >
//             Organization
//           </button>
//           <button
//             onClick={() => setRole("user")}
//             className={`flex-1 py-2 rounded-lg text-sm font-medium transition ${
//               role === "user"
//                 ? "bg-white text-indigo-600 shadow"
//                 : "text-white/80"
//             }`}
//           >
//             User
//           </button>
//         </div>

//         <form onSubmit={handleSubmit} className="space-y-4">
//           <div>
//             <label className="text-white text-sm mb-1 block">
//               Email or Phone
//             </label>
//             <input
//               type="text"
//               placeholder="admin@onedesk.com"
//               value={email}
//               onChange={(e) => setEmail(e.target.value)}
//               className="w-full px-4 py-2 rounded-lg bg-white/90 focus:bg-white outline-none focus:ring-2 focus:ring-indigo-500"
//             />
//           </div>

//           <div>
//             <label className="text-white text-sm mb-1 block">Password</label>
//             <input
//               type="password"
//               placeholder="••••••••"
//               value={password}
//               onChange={(e) => setPassword(e.target.value)}
//               className="w-full px-4 py-2 rounded-lg bg-white/90 focus:bg-white outline-none focus:ring-2 focus:ring-indigo-500"
//             />
//           </div>

//           <button
//             type="submit"
//             disabled={loading}
//             className="w-full py-2.5 rounded-lg bg-indigo-600 hover:bg-indigo-700 disabled:opacity-60 text-white font-semibold transition shadow-lg"
//           >
//             {loading ? "Signing in..." : "Sign In"}
//           </button>
//         </form>

//         <p className="text-center text-white/70 mt-6 text-sm">
//           © {new Date().getFullYear()} OneDesk
//         </p>
//       </div>
//     </div>
//   );
// }


// src/pages/auth/Login.jsx
import { useState, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import { successAlert, errorAlert } from "../../utils/alert";
import api from "../../api/axios";

export default function Login() {
  const { login, isAuthenticated } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("admin");
  const [loading, setLoading] = useState(false);

  /* ─────────────────────────────────────────────
     HANDLE OAUTH CALLBACK FROM URL QUERY PARAMS
     The Google OAuth callback blade redirects to:
       http://localhost:5173/login?token=xxx&user=yyy
  ───────────────────────────────────────────── */
  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const token = params.get('token');
    const userStr = params.get('user');

    if (token && userStr) {
      try {
        const user = JSON.parse(decodeURIComponent(userStr));

        // Save to localStorage
        localStorage.setItem("token", token);
        localStorage.setItem("user", JSON.stringify(user));

        // Use a full page redirect (window.location.href) instead of React Router's navigate()
        // so that AuthContext.init() can re-read the token from localStorage on reload,
        // avoiding the ProtectedRoute timing issue where isAuthenticated is still false
        successAlert("Welcome", `Hello ${user.name}`);

        if (user.role === "employeer" || user.role === "admin") {
          window.location.href = "/";
        } else {
          window.location.href = "/user/my-card";
        }
      } catch (err) {
        console.error("OAuth callback parse error:", err);
        errorAlert("Login Failed", "Failed to process Google sign-in.");
      }
    }
  }, [location.search]);

  if (isAuthenticated) {
    navigate(role === "admin" ? "/" : "/user/my-card", { replace: true });
    return null;
  }

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!email || !password) {
      errorAlert("Login Failed", "Please enter email and password");
      return;
    }

    try {
      setLoading(true);

      const res = await api.post("/auth/org-login", {
        username: email,
        password: password,
        role: role === "admin" ? "employeer" : "employee",
      });

      const token = res.data.token;
      const user = res.data.user;

      console.log("token", token);
      // Save token
      localStorage.setItem("token", token);

      // Save user info (optional)
      localStorage.setItem("user", JSON.stringify(user));

      // Update auth context
      login(user, token);

      successAlert("Welcome", `Hello ${user.name}`);

      // Redirect
      if (user.role === "employeer") {
        navigate("/", { replace: true });
      } else {
        navigate("/user/my-card", { replace: true });
      }
    } catch (error) {
      console.log(error);

      const message =
        error.response?.data?.message || "Invalid credentials";

      errorAlert("Login Failed", message);
    } finally {
      setLoading(false);
    }
  };

  /* ─────────────────────────────────────────────
     GOOGLE OAUTH LOGIN
     Redirects user to Google, then back to callback
  ───────────────────────────────────────────── */
  const handleGoogleLogin = async () => {
    try {
      setLoading(true);

      // Step 1: Get Google auth URL from backend
      const res = await api.get("/auth/google/redirect");
      const googleUrl = res.data.url;

      if (googleUrl) {
        // Step 2: Redirect browser to Google
        window.location.href = googleUrl;
      } else {
        errorAlert("Google Login Failed", "Could not initiate Google login.");
        setLoading(false);
      }
    } catch (error) {
      console.error("Google login error:", error);
      const message =
        error.response?.data?.message || "Failed to connect to Google.";
      errorAlert("Google Login Failed", message);
      setLoading(false);
    }
  };

//   return (
//     <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-black via-gray-950 to-orange-950 px-4 py-12">
//       <div className="w-full max-w-md bg-black/70 backdrop-blur-xl rounded-2xl shadow-2xl p-8 md:p-10 border border-orange-900/40">
//         {/* Logo / Title */}
//         <div className="text-center mb-8">
//           {/* <div className="mx-auto mb-5 h-16 w-16 md:h-20 md:w-20 rounded-full bg-orange-600 flex items-center justify-center shadow-lg overflow-hidden border-2 border-orange-500/40">
//             <span className="text-white text-2xl md:text-3xl font-bold">BD</span>
//           </div> */}

//           <h1 className="text-3xl md:text-4xl font-bold text-white">
//             {role === "admin" ? "Organization Panel" : "User Login"}
//           </h1>

//           <p className="text-gray-400 text-sm md:text-base mt-2">
//             Sign in to manage your dashboard
//           </p>
//         </div>

//         {/* Role Toggle */}
//         <div className="flex bg-black/40 rounded-xl p-1 mb-8 border border-orange-900/30">
//           <button
//             onClick={() => setRole("admin")}
//             className={`flex-1 py-3 rounded-lg text-sm md:text-base font-medium transition-all duration-200
//               ${role === "admin"
//                 ? "bg-orange-600 text-white shadow-md"
//                 : "text-gray-300 hover:bg-orange-900/30"}`}
//           >
//             Organization
//           </button>
//           <button
//             onClick={() => setRole("user")}
//             className={`flex-1 py-3 rounded-lg text-sm md:text-base font-medium transition-all duration-200
//               ${role === "user"
//                 ? "bg-orange-600 text-white shadow-md"
//                 : "text-gray-300 hover:bg-orange-900/30"}`}
//           >
//             User
//           </button>
//         </div>

//         {/* Form */}
//         <form onSubmit={handleSubmit} className="space-y-6">
//           {/* Username / Email / Phone */}
//           <div>
//             <label className="text-gray-300 text-sm font-medium mb-2 block">
//               Username / Email / Phone
//             </label>
//             <input
//               type="text"
//               placeholder="admin@example.com or 9876543210"
//               value={email}
//               onChange={(e) => setEmail(e.target.value)}
//               className="w-full px-4 py-3 rounded-xl bg-gray-900/70 border border-gray-700 
//                          text-white placeholder-gray-500 focus:border-orange-500 
//                          focus:ring-2 focus:ring-orange-500/30 outline-none transition-all"
//               disabled={loading}
//             />
//           </div>

//           {/* Password */}
//           <div>
//             <label className="text-gray-300 text-sm font-medium mb-2 block">
//               Password
//             </label>
//             <input
//               type="password"
//               placeholder="••••••••"
//               value={password}
//               onChange={(e) => setPassword(e.target.value)}
//               className="w-full px-4 py-3 rounded-xl bg-gray-900/70 border border-gray-700 
//                          text-white placeholder-gray-500 focus:border-orange-500 
//                          focus:ring-2 focus:ring-orange-500/30 outline-none transition-all"
//               disabled={loading}
//             />
//           </div>

//           {/* Submit Button */}
//           <button
//             type="submit"
//             disabled={loading}
//             className={`w-full py-3.5 rounded-xl font-semibold shadow-lg transition-all duration-200
//               ${loading
//                 ? "bg-orange-700/60 cursor-not-allowed opacity-70"
//                 : "bg-orange-600 hover:bg-orange-700 active:bg-orange-800"}
//               text-white`}
//           >
//             {loading ? "Signing in..." : "Sign In"}
//           </button>
//         </form>

//         {/* Google Sign-In Section — only visible for User (employee) tab */}
//         {role === "user" && (
//           <>
//             {/* Divider */}
//             <div className="relative my-6">
//               <div className="absolute inset-0 flex items-center">
//                 <div className="w-full border-t border-gray-700"></div>
//               </div>
//               <div className="relative flex justify-center text-sm">
//                 <span className="px-3 bg-black/70 text-gray-400">Or continue with</span>
//               </div>
//             </div>

//             {/* Google Sign-In Button */}
//             <button
//               type="button"
//               onClick={handleGoogleLogin}
//               disabled={loading}
//               className="w-full py-3.5 rounded-xl font-semibold shadow-lg transition-all duration-200
//                 bg-white hover:bg-gray-100 active:bg-gray-200 text-gray-800
//                 flex items-center justify-center gap-3 border border-gray-300"
//             >
//               <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none">
//                 <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 01-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z" fill="#4285F4"/>
//                 <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
//                 <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
//                 <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
//               </svg>
//               Sign in with Google
//             </button>
//           </>
//         )}
//       </div>
//     </div>
//   );
return (
  <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-[#E8EDF2] via-white to-[#E8EDF2] px-4 py-12">
    <div className="w-full max-w-md bg-white backdrop-blur-xl rounded-2xl shadow-2xl p-8 md:p-10 border border-[#E8EDF2]">

      {/* Logo / Title */}
      <div className="text-center mb-8">
        <h1 className="text-3xl md:text-4xl font-bold text-[#007979]">
          {role === "admin" ? "Organization Panel" : "User Login"}
        </h1>

        <p className="text-[#007979]/70 text-sm md:text-base mt-2">
          Sign in to manage your dashboard
        </p>
      </div>

      {/* Role Toggle */}
      <div className="flex bg-[#E8EDF2] rounded-xl p-1 mb-8 border border-[#E8EDF2]">
        <button
          onClick={() => setRole("admin")}
          className={`flex-1 py-3 rounded-lg text-sm md:text-base font-medium transition-all duration-200
          ${
            role === "admin"
              ? "bg-[#007979] text-white shadow-md"
              : "text-[#007979] hover:bg-white"
          }`}
        >
          Organization
        </button>

        <button
          onClick={() => setRole("user")}
          className={`flex-1 py-3 rounded-lg text-sm md:text-base font-medium transition-all duration-200
          ${
            role === "user"
              ? "bg-[#007979] text-white shadow-md"
              : "text-[#007979] hover:bg-white"
          }`}
        >
          User
        </button>
      </div>

      {/* Form */}
      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
          <label className="text-[#007979] text-sm font-medium mb-2 block">
            Username / Email / Phone
          </label>

          <input
            type="text"
            placeholder="admin@example.com or 9876543210"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            disabled={loading}
            className="w-full px-4 py-3 rounded-xl bg-white border border-[#E8EDF2]
                       text-[#007979] placeholder-[#007979]/50
                       focus:border-[#007979]
                       focus:ring-2 focus:ring-[#007979]/20
                       outline-none transition-all"
          />
        </div>

        <div>
          <label className="text-[#007979] text-sm font-medium mb-2 block">
            Password
          </label>

          <input
            type="password"
            placeholder="••••••••"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            disabled={loading}
            className="w-full px-4 py-3 rounded-xl bg-white border border-[#E8EDF2]
                       text-[#007979] placeholder-[#007979]/50
                       focus:border-[#007979]
                       focus:ring-2 focus:ring-[#007979]/20
                       outline-none transition-all"
          />
        </div>

        <button
          type="submit"
          disabled={loading}
          className={`w-full py-3.5 rounded-xl font-semibold shadow-lg transition-all duration-200
          ${
            loading
              ? "bg-[#007979]/60 cursor-not-allowed opacity-70"
              : "bg-[#007979] hover:bg-[#021f26] active:bg-[#02171d]"
          }
          text-white`}
        >
          {loading ? "Signing in..." : "Sign In"}
        </button>
      </form>

      {/* Google Login */}
      {role === "user" && (
        <>
          <div className="relative my-6">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-[#E8EDF2]"></div>
            </div>

            <div className="relative flex justify-center text-sm">
              <span className="px-3 bg-white text-[#007979]/70">
                Or continue with
              </span>
            </div>
          </div>

          <button
            type="button"
            onClick={handleGoogleLogin}
            disabled={loading}
            className="w-full py-3.5 rounded-xl font-semibold shadow-lg transition-all duration-200
            bg-white hover:bg-gray-100 active:bg-gray-200 text-gray-800
            flex items-center justify-center gap-3 border border-gray-300"
          >
            <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none">
              <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 01-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z" fill="#4285F4"/>
              <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
              <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
              <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
            </svg>

            Sign in with Google
          </button>
        </>
      )}
    </div>
  </div>
);
 }


// // src/pages/auth/Login.jsx
// import { useState } from "react";
// import { useNavigate } from "react-router-dom";
// import { useAuth } from "../../context/AuthContext";
// import { successAlert, errorAlert } from "../../utils/alert";

// export default function Login() {
//   const { login, isAuthenticated } = useAuth();
//   const navigate = useNavigate();

//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");
//   const [role, setRole] = useState("admin");
//   const [loading, setLoading] = useState(false);

//   // Redirect if already logged in
//   if (isAuthenticated) {
//     navigate(role === "admin" ? "/" : "/user/my-card", { replace: true });
//     return null;
//   }

//   const handleSubmit = async (e) => {
//     e.preventDefault();

//     if (!email || !password) {
//       errorAlert("Login Failed", "Please enter email and password");
//       return;
//     }

//     setLoading(true);

//     // Simulate API call delay
//     await new Promise((resolve) => setTimeout(resolve, 1200));

//     try {
//       // Mock user data based on role
//       const mockUser = {
//         id: role === "admin" ? 1 : 101,
//         name: role === "admin" ? "Admin User" : "John Doe",
//         email: email,
//         role: role === "admin" ? "employeer" : "employee",
//         // You can add more mock fields as needed
//       };

//       const mockToken = "mock-jwt-token-" + Date.now();

//       // Save to localStorage (same as real flow)
//       localStorage.setItem("token", mockToken);
//       localStorage.setItem("user", JSON.stringify(mockUser));

//       // Update auth context
//       login(mockUser, mockToken);

//       successAlert("Welcome", `Hello ${mockUser.name}`);

//       // Redirect based on role
//       if (mockUser.role === "employeer") {
//         navigate("/", { replace: true });
//       } else {
//         navigate("/user/my-card", { replace: true });
//       }
//     } catch (error) {
//       errorAlert("Login Failed", "Something went wrong. Please try again.");
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-black via-gray-950 to-orange-950 px-4 py-12">
//       <div className="w-full max-w-md bg-black/70 backdrop-blur-xl rounded-2xl shadow-2xl p-8 md:p-10 border border-orange-900/40">
//         {/* Logo / Title */}
//         <div className="text-center mb-8">
//           <div className="mx-auto mb-5 h-16 w-16 md:h-20 md:w-20 rounded-full bg-orange-600 flex items-center justify-center shadow-lg overflow-hidden border-2 border-orange-500/40">
//             <span className="text-white text-2xl md:text-3xl font-bold">BD</span>
//           </div>

//           <h1 className="text-3xl md:text-4xl font-bold text-white">
//             {role === "admin" ? "Organization Panel" : "User Login"}
//           </h1>

//           <p className="text-gray-400 text-sm md:text-base mt-2">
//             Sign in to manage your dashboard
//           </p>
//         </div>

//         {/* Role Toggle */}
//         <div className="flex bg-black/40 rounded-xl p-1 mb-8 border border-orange-900/30">
//           <button
//             onClick={() => setRole("admin")}
//             className={`flex-1 py-3 rounded-lg text-sm md:text-base font-medium transition-all duration-200
//               ${role === "admin"
//                 ? "bg-orange-600 text-white shadow-md"
//                 : "text-gray-300 hover:bg-orange-900/30"}`}
//           >
//             Organization
//           </button>
//           <button
//             onClick={() => setRole("user")}
//             className={`flex-1 py-3 rounded-lg text-sm md:text-base font-medium transition-all duration-200
//               ${role === "user"
//                 ? "bg-orange-600 text-white shadow-md"
//                 : "text-gray-300 hover:bg-orange-900/30"}`}
//           >
//             User
//           </button>
//         </div>

//         {/* Form */}
//         <form onSubmit={handleSubmit} className="space-y-6">
//           <div>
//             <label className="text-gray-300 text-sm font-medium mb-2 block">
//               Username / Email / Phone
//             </label>
//             <input
//               type="text"
//               placeholder="admin@example.com or 9876543210"
//               value={email}
//               onChange={(e) => setEmail(e.target.value)}
//               className="w-full px-4 py-3 rounded-xl bg-gray-900/70 border border-gray-700 
//                          text-white placeholder-gray-500 focus:border-orange-500 
//                          focus:ring-2 focus:ring-orange-500/30 outline-none transition-all"
//               disabled={loading}
//             />
//           </div>

//           <div>
//             <label className="text-gray-300 text-sm font-medium mb-2 block">
//               Password
//             </label>
//             <input
//               type="password"
//               placeholder="••••••••"
//               value={password}
//               onChange={(e) => setPassword(e.target.value)}
//               className="w-full px-4 py-3 rounded-xl bg-gray-900/70 border border-gray-700 
//                          text-white placeholder-gray-500 focus:border-orange-500 
//                          focus:ring-2 focus:ring-orange-500/30 outline-none transition-all"
//               disabled={loading}
//             />
//           </div>

//           <button
//             type="submit"
//             disabled={loading}
//             className={`w-full py-3.5 rounded-xl font-semibold shadow-lg transition-all duration-200
//               ${loading 
//                 ? "bg-orange-700/60 cursor-not-allowed opacity-70" 
//                 : "bg-orange-600 hover:bg-orange-700 active:bg-orange-800"} 
//               text-white`}
//           >
//             {loading ? "Signing in..." : "Sign In"}
//           </button>
//         </form>
//       </div>
//     </div>
//   );
// }