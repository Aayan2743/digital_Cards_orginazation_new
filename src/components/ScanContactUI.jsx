// //src/components/ScanContactUI.jsx
// "use client";
// import { useState } from "react";
// import { Camera, User, Mail, Phone } from "lucide-react";
// import UserLayout from "./layout/user/UserLayout";

// export default function ScanContactUI() {
//   const [form, setForm] = useState({
//     name: "",
//     email: "",
//     phone: "",
//   });

//   const handleImage = async (e) => {
//     const file = e.target.files[0];
//     if (!file) return;

//     // API call here
//     // setForm({ name, email, phone });
//   };

//   return (
//     <UserLayout>
//       <div className="min-h-screen bg-gray-100 flex items-center justify-center px-4">
//         <div className="w-full max-w-md bg-white rounded-2xl shadow-lg p-6">
//           {/* Header */}
//           <h1 className="text-2xl font-bold text-gray-800 text-center">
//             Scan Contact
//           </h1>
//           <p className="text-sm text-gray-500 text-center mb-6">
//             Scan a business card to auto-fill details
//           </p>

//           {/* Camera Button */}
//           <label className="flex flex-col items-center justify-center border-2 border-dashed border-indigo-400 rounded-xl p-6 cursor-pointer hover:bg-indigo-50 transition">
//             <Camera className="w-10 h-10 text-indigo-500 mb-2" />
//             <span className="text-indigo-600 font-semibold">
//               Scan Business Card
//             </span>
//             <span className="text-xs text-gray-500">Camera will open</span>

//             <input
//               type="file"
//               accept="image/*"
//               capture="environment"
//               className="hidden"
//               onChange={handleImage}
//             />
//           </label>

//           {/* Form */}
//           <div className="space-y-4 mt-6">
//             <Input
//               icon={<User />}
//               placeholder="Full Name"
//               value={form.name}
//               onChange={(e) => setForm({ ...form, name: e.target.value })}
//             />

//             <Input
//               icon={<Mail />}
//               placeholder="Email Address"
//               value={form.email}
//               onChange={(e) => setForm({ ...form, email: e.target.value })}
//             />

//             <Input
//               icon={<Phone />}
//               placeholder="Phone Number"
//               value={form.phone}
//               onChange={(e) => setForm({ ...form, phone: e.target.value })}
//             />
//           </div>

//           {/* Save Button */}
//           <button className="w-full mt-6 bg-indigo-600 hover:bg-indigo-700 text-white py-3 rounded-xl font-semibold transition">
//             Save Contact
//           </button>
//         </div>
//       </div>
//     </UserLayout>
//   );
// }

// /* Reusable Input */
// function Input({ icon, ...props }) {
//   return (
//     <div className="flex items-center border rounded-xl px-4 py-3 bg-gray-50 focus-within:ring-2 focus-within:ring-indigo-500">
//       <span className="text-gray-400 mr-3">{icon}</span>
//       <input
//         className="w-full bg-transparent outline-none text-sm"
//         {...props}
//       />
//     </div>
//   );
// }



// // src/components/ScanContactUI.jsx
// "use client";
// import { useState } from "react";
// import { Camera, User, Mail, Phone } from "lucide-react";
// import UserLayout from "./layout/user/UserLayout";

// export default function ScanContactUI() {
//   const [form, setForm] = useState({
//     name: "",
//     email: "",
//     phone: "",
//   });

//   const handleImage = async (e) => {
//     const file = e.target.files[0];
//     if (!file) return;

//     // API call here
//     // setForm({ name, email, phone });
//   };

//   return (
//     <UserLayout>
//       <div className="min-h-screen bg-[hsl(var(--bg-primary))] flex items-center justify-center px-4 py-12">
//         <div className="w-full max-w-md bg-[hsl(var(--card-bg))] rounded-2xl shadow-2xl p-6 md:p-8 border border-[hsl(var(--border))]">
//           {/* Header */}
//           <h1 className="text-2xl md:text-3xl font-bold text-[hsl(var(--text-primary))] text-center">
//             Scan Contact
//           </h1>
//           <p className="text-sm text-[hsl(var(--text-muted))] text-center mt-2 mb-8">
//             Scan a business card to auto-fill details
//           </p>

//           {/* Camera / Scan Button */}
//           <label className="flex flex-col items-center justify-center border-2 border-dashed border-[hsl(var(--accent)/0.4)] rounded-2xl p-10 cursor-pointer hover:bg-[hsl(var(--accent)/0.08)] hover:border-[hsl(var(--accent))] transition-all duration-200">
//             <Camera className="w-12 h-12 md:w-14 md:h-14 text-[hsl(var(--accent))] mb-4" />
//             <span className="text-lg font-semibold text-[hsl(var(--accent))] mb-1">
//               Scan Business Card
//             </span>
//             <span className="text-sm text-[hsl(var(--text-muted))]">
//               Camera will open
//             </span>

//             <input
//               type="file"
//               accept="image/*"
//               capture="environment"
//               className="hidden"
//               onChange={handleImage}
//             />
//           </label>

//           {/* Form Fields */}
//           <div className="space-y-6 mt-10">
//             <Input
//               icon={<User size={20} />}
//               placeholder="Full Name"
//               value={form.name}
//               onChange={(e) => setForm({ ...form, name: e.target.value })}
//             />

//             <Input
//               icon={<Mail size={20} />}
//               placeholder="Email Address"
//               value={form.email}
//               onChange={(e) => setForm({ ...form, email: e.target.value })}
//             />

//             <Input
//               icon={<Phone size={20} />}
//               placeholder="Phone Number"
//               value={form.phone}
//               onChange={(e) => setForm({ ...form, phone: e.target.value })}
//             />
//           </div>

//           {/* Save Button */}
//           <button className="w-full mt-10 bg-[hsl(var(--accent))] hover:bg-[hsl(var(--accent-dark))] text-white py-3.5 rounded-xl font-semibold shadow-lg transition-all duration-200 active:scale-[0.98]">
//             Save Contact
//           </button>
//         </div>
//       </div>
//     </UserLayout>
//   );
// }

// /* Reusable Input Component */
// function Input({ icon, ...props }) {
//   return (
//     <div className="flex items-center border border-[hsl(var(--border))] rounded-xl px-4 py-3.5 bg-[hsl(var(--card-bg))] focus-within:border-[hsl(var(--accent))] focus-within:ring-2 focus-within:ring-[hsl(var(--accent)/0.3)] transition-all duration-200">
//       <span className="text-[hsl(var(--text-muted))] mr-3">{icon}</span>
//       <input
//         className="w-full bg-transparent outline-none text-[hsl(var(--text-primary))] placeholder-[hsl(var(--text-muted))] text-sm"
//         {...props}
//       />
//     </div>
//   );
// }


// src/components/ScanContactUI.jsx
"use client";

import { useState } from "react";
import {
  Camera,
  User,
  Mail,
  Phone,
  Building2,
  Globe,
  MapPin,
  FileText,
  Calendar,
  Share2,
  Save,
  Eye,
  X,
  Loader2,
} from "lucide-react";
import UserLayout from "./layout/user/UserLayout";
import api from "../api/axios";

export default function ScanContactUI() {
  const [showPreview, setShowPreview] = useState(false);
  const [scanLoading, setScanLoading] = useState(false);

  const [form, setForm] = useState({
    name: "",
    designation: "",
    company: "",
    phone: "",
    phone2: "",
    email: "",
    website: "",
    address: "",
    notes: "",

    shareOnSave: false,

    meetingBooked: false,
    meetingTitle: "",
    meetingDescription: "",
    meetingDate: "",
    meetingTime: "",
  });

  /**
   * Parse raw_text from the scan API response into form fields.
   * Expected format from the API response example:
   *   "KAILASH ATTLURI SHANKAR\nFOUNDER\nINTEGRITY VENTURES\n+91 98440 43905\n+91 98451 17557\nwww.integrityventures.in\nInfo@integrityventures.in\nO @intergrity_ventures\nPREMIUM INVISIBLE GRILLS"
   */
  const parseScannedText = (rawText) => {
    const lines = rawText
      .split("\n")
      .map((l) => l.trim())
      .filter(Boolean);

    const result = {
      name: "",
      designation: "",
      company: "",
      phone: "",
      phone2: "",
      email: "",
      website: "",
      address: "",
    };

    const phones = [];
    const remaining = [];

    for (const line of lines) {
      // Detect phone numbers (Indian or international)
      if (/^\+?\d[\d\s-]{7,}$/.test(line)) {
        phones.push(line);
      }
      // Detect email
      else if (/@/.test(line) && !line.startsWith("@")) {
        result.email = line;
      }
      // Detect website (contains .com/.in/.org etc., no @)
      else if (
        /\.[a-z]{2,}(\/|$)/i.test(line) &&
        !/@/.test(line) &&
        !/^[O0]\s/.test(line)
      ) {
        result.website = line;
      }
      // Skip social handles like "@intergrity_ventures"
      else if (/^[O0]\s?@/.test(line)) {
        continue;
      }
      else {
        remaining.push(line);
      }
    }

    // Assign phones
    if (phones.length >= 1) result.phone = phones[0];
    if (phones.length >= 2) result.phone2 = phones[1];

    // Assign remaining lines by position:
    // [0] = name, [1] = designation, [2] = company, rest = address
    if (remaining.length >= 1) result.name = remaining[0];
    if (remaining.length >= 2) result.designation = remaining[1];
    if (remaining.length >= 3) result.company = remaining[2];
    if (remaining.length > 3) {
      result.address = remaining.slice(3).join(", ");
    }

    return result;
  };

  const handleImage = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setScanLoading(true);
    try {
      const formData = new FormData();
      formData.append("image", file);

      const res = await api.post("/scan-business-card", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      if (res.data.success && res.data.raw_text) {
        const parsed = parseScannedText(res.data.raw_text);
        setForm((prev) => ({
          ...prev,
          name: parsed.name || prev.name,
          designation: parsed.designation || prev.designation,
          company: parsed.company || prev.company,
          phone: parsed.phone || prev.phone,
          phone2: parsed.phone2 || prev.phone2,
          email: parsed.email || prev.email,
          website: parsed.website || prev.website,
          address: parsed.address || prev.address,
        }));
      }
    } catch (err) {
      console.error("Scan failed:", err);
      alert("Failed to scan business card. Please try again.");
    } finally {
      setScanLoading(false);
    }
  };

//   const saveContact = () => {
//     if (form.shareOnSave) {
//       const msg = `
// Name: ${form.name}
// Company: ${form.company}
// Designation: ${form.designation}
// Phone: ${form.phone}
// Email: ${form.email}
// Website: ${form.website}
// `;

//       window.open(`https://wa.me/?text=${encodeURIComponent(msg)}`, "_blank");
//     }

//     alert("Contact Saved Successfully");
//   };


const saveContact = async () => {
  try {
    const response = await api.post("/save-google-contact", {
      name: form.name,
      designation: form.designation,
      company: form.company,
      phone: form.phone,
      phone2: form.phone2,
      email: form.email,
      website: form.website,
      address: form.address,
    });

    if (response.data.success) {
      alert("Contact saved to Gmail successfully");
    } else {
      alert(response.data.message);
    }
  } catch (error) {
    console.error(error);
    alert("Failed to save contact");
  }
};
  return (
    <UserLayout>
      <div className="min-h-screen bg-[hsl(var(--bg-primary))] flex items-center justify-center px-4 py-12">
        <div className="w-full max-w-4xl bg-[hsl(var(--card-bg))] rounded-3xl shadow-2xl p-5 sm:p-8 border border-[hsl(var(--border))]">
          {/* Header */}
          <div className="flex items-start justify-between gap-4 mb-8">
            <div>
              <h1 className="text-2xl md:text-3xl font-bold text-[hsl(var(--text-primary))]">
                Scan Contact
              </h1>
              <p className="text-sm text-[hsl(var(--text-muted))] mt-2">
                Scan a business card to auto-fill contact details
              </p>
            </div>
          </div>

          {/* Camera / Scan Button */}
          <label
            className={`flex flex-col items-center justify-center border-2 border-dashed border-[hsl(var(--accent)/0.4)] rounded-2xl p-8 sm:p-10 transition-all duration-200 mb-8 ${
              scanLoading
                ? "opacity-60 pointer-events-none"
                : "cursor-pointer hover:bg-[hsl(var(--accent)/0.08)] hover:border-[hsl(var(--accent))]"
            }`}
          >
            {scanLoading ? (
              <Loader2 className="w-12 h-12 md:w-14 md:h-14 text-[hsl(var(--accent))] mb-4 animate-spin" />
            ) : (
              <Camera className="w-12 h-12 md:w-14 md:h-14 text-[hsl(var(--accent))] mb-4" />
            )}

            <span className="text-lg font-semibold text-[hsl(var(--accent))] mb-1 text-center">
              {scanLoading ? "Scanning..." : "Scan Business Card"}
            </span>

            <span className="text-sm text-[hsl(var(--text-muted))] text-center">
              {scanLoading
                ? "Extracting contact details..."
                : "Camera will open / Upload image"}
            </span>

            <input
              type="file"
              accept="image/*"
              capture="environment"
              className="hidden"
              onChange={handleImage}
              disabled={scanLoading}
            />
          </label>

          {/* Form Fields */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <Input
              icon={<User size={20} />}
              placeholder="Name"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
            />

            <Input
              icon={<User size={20} />}
              placeholder="Designation"
              value={form.designation}
              onChange={(e) =>
                setForm({ ...form, designation: e.target.value })
              }
            />

            <Input
              icon={<Building2 size={20} />}
              placeholder="Company"
              value={form.company}
              onChange={(e) => setForm({ ...form, company: e.target.value })}
            />

            <Input
              icon={<Phone size={20} />}
              placeholder="Primary Phone"
              value={form.phone}
              onChange={(e) => setForm({ ...form, phone: e.target.value })}
            />

            <Input
              icon={<Phone size={20} />}
              placeholder="Secondary Phone"
              value={form.phone2}
              onChange={(e) => setForm({ ...form, phone2: e.target.value })}
            />

            <Input
              icon={<Mail size={20} />}
              placeholder="Email"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
            />

            <Input
              icon={<Globe size={20} />}
              placeholder="Website"
              value={form.website}
              onChange={(e) => setForm({ ...form, website: e.target.value })}
            />

            <Textarea
              icon={<MapPin size={20} />}
              placeholder="Address"
              value={form.address}
              rows={3}
              onChange={(e) => setForm({ ...form, address: e.target.value })}
            />

            <Textarea
              icon={<FileText size={20} />}
              placeholder="Notes"
              value={form.notes}
              rows={3}
              className="md:col-span-2"
              onChange={(e) => setForm({ ...form, notes: e.target.value })}
            />

            {/* Meeting Scheduler */}
            <div className="md:col-span-2 border border-[hsl(var(--border))] rounded-2xl p-4">
              <div className="flex items-center justify-between gap-4">
                <div>
                  <h4 className="font-semibold text-[hsl(var(--text-primary))]">
                    Meeting Scheduler
                  </h4>
                  <p className="text-sm text-[hsl(var(--text-muted))]">
                    Schedule a meeting with this contact
                  </p>
                </div>

                <Toggle
                  checked={form.meetingBooked}
                  onChange={(checked) =>
                    setForm({ ...form, meetingBooked: checked })
                  }
                />
              </div>
            </div>

            {/* Share Toggle */}
            <div className="md:col-span-2 border border-[hsl(var(--border))] rounded-2xl p-4 flex items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <Share2 size={20} className="text-[hsl(var(--accent))]" />
                <span className="font-medium text-[hsl(var(--text-primary))]">
                  Share Contact via WhatsApp
                </span>
              </div>

              <Toggle
                checked={form.shareOnSave}
                onChange={(checked) =>
                  setForm({ ...form, shareOnSave: checked })
                }
              />
            </div>

            {form.meetingBooked && (
              <div className="md:col-span-2 border border-[hsl(var(--border))] rounded-2xl p-4 space-y-4 bg-[hsl(var(--bg-secondary)/0.4)]">
                <h4 className="font-semibold text-[hsl(var(--text-primary))]">
                  Meeting Details
                </h4>

                <Input
                  icon={<Calendar size={20} />}
                  placeholder="Meeting Title"
                  value={form.meetingTitle}
                  onChange={(e) =>
                    setForm({ ...form, meetingTitle: e.target.value })
                  }
                />

                <Textarea
                  icon={<FileText size={20} />}
                  placeholder="Meeting Description"
                  rows={3}
                  value={form.meetingDescription}
                  onChange={(e) =>
                    setForm({
                      ...form,
                      meetingDescription: e.target.value,
                    })
                  }
                />

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <input
                    type="date"
                    value={form.meetingDate}
                    onChange={(e) =>
                      setForm({ ...form, meetingDate: e.target.value })
                    }
                    className="w-full border border-[hsl(var(--border))] rounded-xl px-4 py-3 bg-[hsl(var(--card-bg))] text-[hsl(var(--text-primary))] outline-none focus:border-[hsl(var(--accent))] focus:ring-2 focus:ring-[hsl(var(--accent)/0.3)]"
                  />

                  <input
                    type="time"
                    value={form.meetingTime}
                    onChange={(e) =>
                      setForm({ ...form, meetingTime: e.target.value })
                    }
                    className="w-full border border-[hsl(var(--border))] rounded-xl px-4 py-3 bg-[hsl(var(--card-bg))] text-[hsl(var(--text-primary))] outline-none focus:border-[hsl(var(--accent))] focus:ring-2 focus:ring-[hsl(var(--accent)/0.3)]"
                  />
                </div>
              </div>
            )}
          </div>

          {/* Action Buttons */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-8">
            <button
              onClick={() => setShowPreview(true)}
              className="flex items-center justify-center gap-2 bg-[hsl(var(--accent))] hover:bg-[hsl(var(--accent-dark))] text-white py-3.5 rounded-xl font-semibold shadow-lg transition-all active:scale-[0.98]"
            >
              <Eye size={18} />
              Preview
            </button>

            <button
              onClick={saveContact}
              className="flex items-center justify-center gap-2 bg-[#fe7f2d] hover:bg-[#e86f22] text-white py-3.5 rounded-xl font-semibold shadow-lg transition-all active:scale-[0.98]"
            >
              <Save size={18} />
              Save Contact
            </button>
          </div>
        </div>
      </div>

      {/* Preview Modal */}
      {showPreview && (
        <div className="fixed inset-0 z-[9999] bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white w-full max-w-md rounded-3xl shadow-2xl p-6 relative text-black">
            <button
              onClick={() => setShowPreview(false)}
              className="absolute top-4 right-4 text-black/60 hover:text-black"
            >
              <X size={24} />
            </button>

            <h2 className="text-2xl font-bold mb-2">
              {form.name || "Contact Name"}
            </h2>

            <p className="text-lg font-semibold mb-4">
              {form.designation || "Designation"}
            </p>

            <div className="space-y-3 text-sm">
              {form.company && <p>Company: {form.company}</p>}
              {form.phone && <p>Phone: {form.phone}</p>}
              {form.phone2 && <p>Secondary Phone: {form.phone2}</p>}
              {form.email && <p>Email: {form.email}</p>}
              {form.website && <p>Website: {form.website}</p>}
              {form.address && <p>Address: {form.address}</p>}
              {form.notes && <p>Notes: {form.notes}</p>}
            </div>
          </div>
        </div>
      )}
    </UserLayout>
  );
}

/* Reusable Input Component */
function Input({ icon, ...props }) {
  return (
    <div className="flex items-center border border-[hsl(var(--border))] rounded-xl px-4 py-3.5 bg-[hsl(var(--card-bg))] focus-within:border-[hsl(var(--accent))] focus-within:ring-2 focus-within:ring-[hsl(var(--accent)/0.3)] transition-all duration-200">
      <span className="text-[hsl(var(--text-muted))] mr-3 flex-shrink-0">
        {icon}
      </span>

      <input
        className="w-full bg-transparent outline-none text-[hsl(var(--text-primary))] placeholder-[hsl(var(--text-muted))] text-sm"
        {...props}
      />
    </div>
  );
}

/* Reusable Textarea Component */
function Textarea({ icon, className = "", ...props }) {
  return (
    <div
      className={`flex items-start border border-[hsl(var(--border))] rounded-xl px-4 py-3.5 bg-[hsl(var(--card-bg))] focus-within:border-[hsl(var(--accent))] focus-within:ring-2 focus-within:ring-[hsl(var(--accent)/0.3)] transition-all duration-200 ${className}`}
    >
      <span className="text-[hsl(var(--text-muted))] mr-3 mt-1 flex-shrink-0">
        {icon}
      </span>

      <textarea
        className="w-full bg-transparent outline-none text-[hsl(var(--text-primary))] placeholder-[hsl(var(--text-muted))] text-sm resize-y"
        {...props}
      />
    </div>
  );
}

/* Reusable Toggle */
function Toggle({ checked, onChange }) {
  return (
    <label className="relative inline-flex items-center cursor-pointer flex-shrink-0">
      <input
        type="checkbox"
        checked={checked}
        onChange={(e) => onChange(e.target.checked)}
        className="sr-only peer"
      />

      <div className="w-14 h-8 bg-gray-300 rounded-full peer-checked:bg-[hsl(var(--accent))] transition-all after:content-[''] after:absolute after:top-1 after:left-1 after:bg-white after:w-6 after:h-6 after:rounded-full after:transition-all peer-checked:after:translate-x-6" />
    </label>
  );
}