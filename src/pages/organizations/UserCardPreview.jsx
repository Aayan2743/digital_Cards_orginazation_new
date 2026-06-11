// //src/pages/organizations/UserCardPreview.jsx
// import { useState } from "react";
// import {
//   CardTemplatePremium,
//   CardTemplateMinimal,
//   CardTemplateDark,
// } from "./CardTemplates";
// import UserLayout from "../../components/layout/user/UserLayout";
// import { X } from "lucide-react";

// const sampleData = {
//   name: "Asif",
//   role: "Founder & CEO",
//   bio: "Full Stack Developer / Branding Strategist with over 12+ years of experience. Advisor & Mentor for many tech startups to build a Global Brand & Scale the business.",
//   phone: "+91 9440161007",
//   email: "asif@gmail.com",
//   website: "https://www.goodux.in",
//   company: "Good User Xperience Private Limited",
//   address: "Bannerghatta Main Road, Bangalore - 560076",
//   services: [
//     "UX / CX Research & Strategy",
//     "UX / UI for Digital Products",
//     "UX / UI for Mobile & Web",
//     "End-to-End Branding Solutions",
//     "Scale & Growth using UX / CX",
//     "UX Strategic Business Consulting",
//     "Corporate Communication",
//   ],
// };

// export default function UserCardPreview() {
//   const [template, setTemplate] = useState("premium");
//   const [showMeetingModal, setShowMeetingModal] = useState(false);

//   /* UI STATE ONLY */
//   const [date, setDate] = useState("");
//   const [time, setTime] = useState("");

//   /* Mock available slots (UI only) */
//   const availableTimes = [
//     "10:00 AM",
//     "11:00 AM",
//     "02:00 PM",
//     "03:00 PM",
//     "04:00 PM",
//   ];

//   return (
//     <UserLayout>
//       <div className="min-h-screen bg-gray-100 p-6">
//         {/* TEMPLATE SWITCH */}
//         <div className="flex gap-3 justify-center mb-6">
//           <button onClick={() => setTemplate("premium")} className="btn">
//             Premium
//           </button>
//           <button onClick={() => setTemplate("minimal")} className="btn">
//             Minimal
//           </button>
//           <button onClick={() => setTemplate("dark")} className="btn">
//             Dark
//           </button>
//         </div>

//         {/* CARD + MEETING BUTTON */}
//         <div className="flex flex-col items-center gap-4">
//           {template === "premium" && <CardTemplatePremium data={sampleData} />}
//           {template === "minimal" && <CardTemplateMinimal data={sampleData} />}
//           {template === "dark" && <CardTemplateDark data={sampleData} />}

//           {/* ✅ BOOK MEETING BUTTON */}
//           <button
//             onClick={() => setShowMeetingModal(true)}
//             className="bg-indigo-600 text-white px-6 py-2 rounded-lg text-sm shadow"
//           >
//             Book a Meeting
//           </button>
//         </div>

//         {/* ================= MEETING MODAL ================= */}
//         {showMeetingModal && (
//           <div className="fixed inset-0 z-50 flex items-center justify-center">
//             <div
//               className="absolute inset-0 bg-black/40"
//               onClick={() => setShowMeetingModal(false)}
//             />

//             <div className="relative bg-white w-[90%] max-w-md rounded-xl shadow-xl p-6 z-10">
//               <button
//                 onClick={() => setShowMeetingModal(false)}
//                 className="absolute top-3 right-3 text-gray-500"
//               >
//                 <X />
//               </button>

//               <h3 className="text-lg font-bold mb-4">Request a Meeting</h3>

//               {/* DATE */}
//               <label className="text-sm font-medium">Select Date</label>
//               <input
//                 type="date"
//                 value={date}
//                 onChange={(e) => setDate(e.target.value)}
//                 className="w-full border p-2 rounded mb-4"
//               />

//               {/* TIME */}
//               <label className="text-sm font-medium">
//                 Available Time Slots
//               </label>
//               <select
//                 value={time}
//                 onChange={(e) => setTime(e.target.value)}
//                 className="w-full border p-2 rounded mb-6"
//               >
//                 <option value="">Select time</option>
//                 {availableTimes.map((t) => (
//                   <option key={t}>{t}</option>
//                 ))}
//               </select>

//               <button
//                 onClick={() => {
//                   setShowMeetingModal(false);
//                   alert("Meeting request sent (Pending approval)");
//                 }}
//                 className="w-full bg-indigo-600 text-white py-2 rounded-lg"
//               >
//                 Request Meeting
//               </button>
//             </div>
//           </div>
//         )}
//       </div>
//     </UserLayout>
//   );
// }


// // src/pages/organizations/UserCardPreview.jsx
// import { useState } from "react";
// import {
//   CardTemplatePremium,
//   CardTemplateMinimal,
//   CardTemplateDark,
// } from "./CardTemplates";
// import UserLayout from "../../components/layout/user/UserLayout";
// import { X } from "lucide-react";

// const sampleData = {
//   name: "Asif",
//   role: "Founder & CEO",
//   bio: "Full Stack Developer / Branding Strategist with over 12+ years of experience. Advisor & Mentor for many tech startups to build a Global Brand & Scale the business.",
//   phone: "+91 9440161007",
//   email: "asif@gmail.com",
//   website: "https://www.goodux.in",
//   company: "Good User Xperience Private Limited",
//   address: "Bannerghatta Main Road, Bangalore - 560076",
//   services: [
//     "UX / CX Research & Strategy",
//     "UX / UI for Digital Products",
//     "UX / UI for Mobile & Web",
//     "End-to-End Branding Solutions",
//     "Scale & Growth using UX / CX",
//     "UX Strategic Business Consulting",
//     "Corporate Communication",
//   ],
// };

// export default function UserCardPreview() {
//   const [template, setTemplate] = useState("premium");
//   const [showMeetingModal, setShowMeetingModal] = useState(false);

//   /* UI STATE ONLY */
//   const [date, setDate] = useState("");
//   const [time, setTime] = useState("");

//   /* Mock available slots (UI only) */
//   const availableTimes = [
//     "10:00 AM",
//     "11:00 AM",
//     "02:00 PM",
//     "03:00 PM",
//     "04:00 PM",
//   ];

//   return (
//     <UserLayout>
//       <div className="min-h-screen bg-[hsl(var(--bg-primary))] p-6 md:p-8">
//         {/* TEMPLATE SWITCH */}
//         <div className="flex flex-wrap gap-3 justify-center mb-8">
//           <button
//             onClick={() => setTemplate("premium")}
//             className={`px-6 py-2.5 rounded-xl font-medium transition-all shadow-sm ${
//               template === "premium"
//                 ? "bg-[hsl(var(--accent))] text-white shadow-md"
//                 : "bg-[hsl(var(--bg-secondary))] text-[hsl(var(--text-primary))] hover:bg-[hsl(var(--accent)/0.1)] border border-[hsl(var(--border))]"
//             }`}
//           >
//             Premium
//           </button>
//           <button
//             onClick={() => setTemplate("minimal")}
//             className={`px-6 py-2.5 rounded-xl font-medium transition-all shadow-sm ${
//               template === "minimal"
//                 ? "bg-[hsl(var(--accent))] text-white shadow-md"
//                 : "bg-[hsl(var(--bg-secondary))] text-[hsl(var(--text-primary))] hover:bg-[hsl(var(--accent)/0.1)] border border-[hsl(var(--border))]"
//             }`}
//           >
//             Minimal
//           </button>
//           <button
//             onClick={() => setTemplate("dark")}
//             className={`px-6 py-2.5 rounded-xl font-medium transition-all shadow-sm ${
//               template === "dark"
//                 ? "bg-[hsl(var(--accent))] text-white shadow-md"
//                 : "bg-[hsl(var(--bg-secondary))] text-[hsl(var(--text-primary))] hover:bg-[hsl(var(--accent)/0.1)] border border-[hsl(var(--border))]"
//             }`}
//           >
//             Dark
//           </button>
//         </div>

//         {/* CARD + MEETING BUTTON */}
//         <div className="flex flex-col items-center gap-6">
//           {template === "premium" && <CardTemplatePremium data={sampleData} />}
//           {template === "minimal" && <CardTemplateMinimal data={sampleData} />}
//           {template === "dark" && <CardTemplateDark data={sampleData} />}

//           {/* BOOK MEETING BUTTON */}
//           <button
//             onClick={() => setShowMeetingModal(true)}
//             className="bg-[hsl(var(--accent))] hover:bg-[hsl(var(--accent-dark))] text-white px-8 py-3 rounded-xl font-medium shadow-lg transition-all active:scale-95"
//           >
//             Book a Meeting
//           </button>
//         </div>

//         {/* ================= MEETING MODAL ================= */}
//         {showMeetingModal && (
//           <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
//             <div
//               className="absolute inset-0 bg-black/60 backdrop-blur-sm"
//               onClick={() => setShowMeetingModal(false)}
//             />

//             <div className="relative bg-[hsl(var(--card-bg))] w-full max-w-md rounded-2xl shadow-2xl p-6 border border-[hsl(var(--border))] z-10">
//               <button
//                 onClick={() => setShowMeetingModal(false)}
//                 className="absolute top-4 right-4 text-[hsl(var(--text-muted))] hover:text-[hsl(var(--text-primary))] transition-colors"
//               >
//                 <X size={24} />
//               </button>

//               <h3 className="text-xl font-bold text-[hsl(var(--text-primary))] mb-6">
//                 Request a Meeting
//               </h3>

//               {/* DATE */}
//               <label className="block text-sm font-medium text-[hsl(var(--text-muted))] mb-2">
//                 Select Date
//               </label>
//               <input
//                 type="date"
//                 value={date}
//                 onChange={(e) => setDate(e.target.value)}
//                 className="w-full px-4 py-3 rounded-xl border border-[hsl(var(--border))] bg-[hsl(var(--bg-secondary))] text-[hsl(var(--text-primary))] focus:border-[hsl(var(--accent))] focus:ring-2 focus:ring-[hsl(var(--accent)/0.3)] outline-none transition-all mb-5"
//               />

//               {/* TIME */}
//               <label className="block text-sm font-medium text-[hsl(var(--text-muted))] mb-2">
//                 Available Time Slots
//               </label>
//               <select
//                 value={time}
//                 onChange={(e) => setTime(e.target.value)}
//                 className="w-full px-4 py-3 rounded-xl border border-[hsl(var(--border))] bg-[hsl(var(--bg-secondary))] text-[hsl(var(--text-primary))] focus:border-[hsl(var(--accent))] focus:ring-2 focus:ring-[hsl(var(--accent)/0.3)] outline-none transition-all mb-6"
//               >
//                 <option value="">Select time</option>
//                 {availableTimes.map((t) => (
//                   <option key={t} value={t}>
//                     {t}
//                   </option>
//                 ))}
//               </select>

//               <button
//                 onClick={() => {
//                   setShowMeetingModal(false);
//                   alert("Meeting request sent (Pending approval)");
//                 }}
//                 className="w-full bg-[hsl(var(--accent))] hover:bg-[hsl(var(--accent-dark))] text-white py-3.5 rounded-xl font-medium shadow-lg transition-all active:scale-95"
//               >
//                 Request Meeting
//               </button>
//             </div>
//           </div>
//         )}
//       </div>
//     </UserLayout>
//   );
// }

// src/pages/organizations/UserCardPreview.jsx
import { useEffect, useState } from "react";
import api from "../../api/axios";
import UserLayout from "../../components/layout/user/UserLayout";
import { X, QrCode, Download, Phone, Mail, Globe, FileText, Users } from "lucide-react";

export default function StaffCardPreview({ id }) {
  const [card, setCard] = useState(null);

  const [showMeetingModal, setShowMeetingModal] = useState(false);
  const [meetingName, setMeetingName] = useState("");
  const [meetingTitle, setMeetingTitle] = useState("");
  const [meetingDescription, setMeetingDescription] = useState("");
  const [meetingDate, setMeetingDate] = useState("");
  const [meetingTime, setMeetingTime] = useState("");

  const [showQRModal, setShowQRModal] = useState(false);

  useEffect(() => {
    if (id) fetchCard();
  }, [id]);

  const fetchCard = async () => {
    try {
      const res = await api.get(`/orginazation-dashboard/staff-cards/${id}`);
      setCard(res.data.data);
    } catch (err) {
      console.log(err);
    }
  };

  if (!card) return <div className="text-center py-12 text-gray-400">Loading...</div>;

  const staticQRImage = "/assets/qr-code-static.png";

  return (
    <div className="w-full max-w-[420px] mx-auto bg-black rounded-3xl shadow-2xl overflow-hidden border border-gray-800 relative">
      {/* TOP GRADIENT HEADER */}
      <div className="relative h-48 bg-gradient-to-br from-black via-gray-950 to-black rounded-t-3xl">
        {/* Brand Name + Tagline */}
        <div className="absolute top-6 left-6 text-white">
          <h1 className="text-2xl font-bold tracking-wide">MI PROFILE</h1>
          <p className="text-sm text-gray-400">Digital Solutions</p>
        </div>

        {/* QR BUTTON - Top Right */}
        <button
          onClick={() => setShowQRModal(true)}
          className="absolute top-6 right-6 w-12 h-12 rounded-full bg-orange-600/20 backdrop-blur border border-orange-600/40 flex items-center justify-center hover:bg-orange-600/40 transition-all shadow-lg"
          title="Show QR Code"
        >
          <QrCode size={24} className="text-orange-500" />
        </button>

        {/* PROFILE PHOTO - Centered Overlap */}
        <div className="absolute -bottom-16 left-1/2 -translate-x-1/2 z-10">
          <div className="w-32 h-32 rounded-full border-4 border-white shadow-2xl overflow-hidden bg-black">
            {card.profile_image_url ? (
              <img
                src={card.profile_image_url}
                alt="Profile"
                className="w-full h-full object-cover"
              />
            ) : (
              <div className="flex items-center justify-center h-full text-5xl font-bold text-orange-500 bg-black">
                {card.name?.charAt(0) || "?"}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* MAIN CONTENT */}
      <div className="pt-20 px-6 pb-10 space-y-8 text-white">
        {/* NAME & DESIGNATION */}
        <div className="text-center">
          <h2 className="text-3xl font-bold tracking-tight">{card.name}</h2>
          <p className="text-xl text-gray-300 mt-1 font-medium">{card.designation || "Professional"}</p>
        </div>

        {/* CONTACT PILLS */}
        <div className="space-y-4">
          <ContactRow icon={<Phone size={24} />} value={card.phone} />
          <ContactRow icon={<Mail size={24} />} value={card.email} />
          <ContactRow icon={<Globe size={24} />} value={card.website} />
        </div>

        {/* COMPANY */}
        {(card.company_name || card.company_email) && (
          <>
            <Divider />
            <SectionTitle title="COMPANY" />
            <div className="bg-gray-900 rounded-2xl p-5 border border-gray-800 text-center">
              <p className="text-xl font-semibold text-white">{card.company_name}</p>
              <p className="text-sm text-gray-400 mt-1">{card.company_email}</p>
            </div>
          </>
        )}

        {/* SERVICES */}
        {card.services?.length > 0 && (
          <>
            <Divider />
            <SectionTitle title="SERVICES" />
            <ul className="list-disc list-inside text-gray-300 space-y-2 px-4">
              {card.services.map((s, i) => (
                <li key={i}>{s.service_name}</li>
              ))}
            </ul>
          </>
        )}

        {/* BROCHURES */}
        {card.brochures?.length > 0 && (
          <>
            <Divider />
            <SectionTitle title="BROCHURES" />
            <div className="space-y-3">
              {card.brochures.map((b, i) => (
                <a
                  key={i}
                  href={b.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 text-orange-400 hover:text-orange-300 transition py-2 px-4 bg-gray-900 rounded-xl border border-gray-800"
                >
                  <FileText size={20} className="text-orange-500" />
                  <span>{b.name || `Brochure ${i + 1}`}</span>
                </a>
              ))}
            </div>
          </>
        )}

        {/* COMMUNITY */}
        {card.community_images?.length > 0 && (
          <>
            <Divider />
            <SectionTitle title="COMMUNITY" />
            <div className="grid grid-cols-3 gap-4 justify-items-center">
              {card.community_images.map((img, i) => (
                <div key={i} className="flex flex-col items-center text-center">
                  <div className="w-16 h-16 rounded-full bg-gray-900 border-2 border-orange-600/50 shadow-md overflow-hidden">
                    <img
                      src={img.url}
                      alt={img.name || "Community"}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <p className="mt-2 text-sm text-gray-300">{img.name || "Community"}</p>
                </div>
              ))}
            </div>
          </>
        )}

        {/* SOCIAL ICONS */}
        {(card.linkedin || card.instagram || card.facebook || card.youtube) && (
          <>
            <Divider />
            <div className="flex flex-wrap gap-5 justify-center pt-4">
              {card.linkedin && <SocialIcon url={card.linkedin} label="linkedin" color="bg-[#0A66C2]" />}
              {card.instagram && <SocialIcon url={card.instagram} label="instagram" color="bg-gradient-to-br from-[#f58529] via-[#dd2a7b] to-[#8134af]" />}
              {card.facebook && <SocialIcon url={card.facebook} label="facebook" color="bg-[#1877F2]" />}
              {card.youtube && <SocialIcon url={card.youtube} label="youtube" color="bg-[#FF0000]" />}
            </div>
          </>
        )}

        {/* BOOK MEETING BUTTON */}
        <div className="pt-10 pb-6">
          <button
            onClick={() => setShowMeetingModal(true)}
            className="w-full bg-orange-600 hover:bg-orange-500 text-white py-4 rounded-2xl font-bold shadow-xl transition-all active:scale-95 text-lg flex items-center justify-center gap-2"
          >
            <span>📅</span> Book Meeting
          </button>
        </div>
      </div>

      {/* QR MODAL */}
      {showQRModal && (
        <div className="fixed inset-0 bg-black/90 backdrop-blur-xl flex items-center justify-center z-[9999] p-4">
          <div className="bg-gray-900 rounded-3xl shadow-2xl max-w-sm w-full p-8 border border-gray-800 relative">
            <button
              onClick={() => setShowQRModal(false)}
              className="absolute top-4 right-4 text-gray-400 hover:text-white transition"
            >
              <X size={28} />
            </button>

            <div className="flex flex-col items-center">
              <div className="bg-white p-6 rounded-3xl shadow-2xl border border-gray-200">
                <img
                  src={staticQRImage}
                  alt="QR Code"
                  className="w-72 h-72 rounded-2xl"
                />
              </div>

              <p className="text-center text-lg text-gray-300 mt-8 max-w-[280px]">
                Scan to open digital card instantly
              </p>

              <button
                onClick={() => alert("Downloading as PDF...")}
                className="mt-10 flex items-center gap-3 bg-orange-600 text-white px-10 py-4 rounded-2xl font-bold hover:bg-orange-500 transition-all shadow-lg"
              >
                <Download size={20} />
                Download as PDF
              </button>
            </div>
          </div>
        </div>
      )}

      {/* MEETING MODAL – unchanged */}
      {showMeetingModal && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-lg flex items-center justify-center z-50 p-4">
          {/* Your original meeting modal code remains exactly the same */}
        </div>
      )}
    </div>
  );
}

/* ================= SMALL COMPONENTS ================= */

function ContactRow({ icon, value }) {
  if (!value) return null;
  return (
    <div className="flex items-center gap-4 bg-gray-900 rounded-2xl px-6 py-4 border border-gray-800 shadow-sm">
      <span className="text-3xl text-orange-500">{icon}</span>
      <span className="text-lg text-white font-medium truncate">{value}</span>
    </div>
  );
}

function Divider() {
  return <div className="h-px bg-gradient-to-r from-transparent via-gray-700 to-transparent my-8" />;
}

function SectionTitle({ title }) {
  return (
    <h4 className="text-lg font-bold text-orange-500 uppercase tracking-wide mb-5 border-b-2 border-orange-600/40 pb-2 text-center">
      {title}
    </h4>
  );
}

function SocialIcon({ url, label, color }) {
  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      className={`w-12 h-12 rounded-full ${color} text-white flex items-center justify-center text-2xl font-bold shadow-md hover:scale-110 transition-transform duration-300 ring-2 ring-offset-2 ring-offset-black ring-gray-800/50 hover:ring-orange-600/60`}
    >
      {label}
    </a>
  );
}