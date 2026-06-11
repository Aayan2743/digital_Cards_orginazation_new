// src/components/StaffCard.jsx
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { QrCode, Download, X } from "lucide-react";
import { QRCodeCanvas } from "qrcode.react";

export default function StaffCard({ employee }) {
  const navigate = useNavigate();

  console.log("Employee", employee);
  // QR Modal State
  const [showQRModal, setShowQRModal] = useState(false);

  const cardURL = `${window.location.origin}/${employee.organization_slug}/${employee.user_slug}`;

  // Static QR image (place your file in public/assets/)
  const staticQRImage = "/assets/qr-code-static.png"; // ← your QR file

  return (
    <div className="bg-[hsl(var(--card-bg))] rounded-xl p-5 shadow-sm hover:shadow-md transition border border-[hsl(var(--border))]">
      <div className="flex items-center gap-4">
        {/* <img
          src={employee.avatar || "/assets/avatar.png"}
          alt="avatar"
          className="w-12 h-12 rounded-full object-cover border border-[hsl(var(--border))]"
        /> */}
        <img
          src={employee.avatar || "/assets/avatar.png"}
          alt="avatar"
          className="w-12 h-12 rounded-full object-cover border border-[hsl(var(--border))]"
          onError={(e) => {
            e.currentTarget.src = "/assets/avatar.png";
          }}
        />
        <div className="flex-1 min-w-0">
          <h4 className="font-semibold text-sm text-[hsl(var(--text-primary))] truncate">
            {employee.name}
          </h4>
          <p className="text-xs text-[hsl(var(--text-muted))]">
            {employee.role}
          </p>
          <p className="text-xs text-[hsl(var(--text-muted))/80] truncate">
            {employee.location || "No location"}
          </p>

          <p className="text-xs text-[hsl(var(--text-muted))/80] truncate">
            {employee.email || "No Email"}
          </p>
        </div>
      </div>

      {/* ACTION ROW – QR now straight next to Expiry */}
      <div className="mt-5 flex items-center justify-between flex-wrap gap-4">
        <div className="flex gap-2.5 flex-wrap items-center">
          {/* VIEW */}
          <button
            className="text-xs px-5 py-2.5   text-[hsl(var(--accent))]  transition shadow-sm font-medium"
            onClick={() =>
              navigate(`/${employee.organization_slug}/${employee.user_slug}`)
            }
          >
            View
          </button>

          {/* EDIT */}
          <button
            className="text-xs px-5 py-2.5   text-[hsl(var(--accent))] hover:bg-[hsl(var(--accent)/0.1)] transition font-medium"
            onClick={() => navigate(`/edit-staff-cards/${employee.user_slug}`)}
          >
            Edit
          </button>

          {/* EXPIRY + QR CODE BUTTON – placed together */}
          <div className="flex items-center gap-2">
            {/* <span className="text-xs bg-amber-900/40 text-amber-400 px-3 py-1 rounded-full font-medium flex items-center gap-1.5 whitespace-nowrap">
              <span className="text-xs">⏳</span>
              Valid till {employee.exp}
            </span>
             <span className="text-xs bg-emerald-900/40 text-emerald-400 px-3 py-1 rounded-full border border-emerald-700/30 font-medium whitespace-nowrap">
          Assigned
        </span> */}

            {/* Valid Till */}
            <span
              className="
      text-xs px-3 py-1 rounded-full font-medium
      flex items-center gap-1.5 whitespace-nowrap
      bg-amber-100 text-amber-700 border border-amber-200
      dark:bg-amber-900/40 dark:text-amber-400 dark:border-amber-700/30
    "
            >
              <span className="text-xs">⏳</span>
              Valid till {employee.exp}
            </span>

            {/* Assigned */}
            <span
              className="
      text-xs px-3 py-1 rounded-full font-medium whitespace-nowrap
      bg-emerald-100 text-emerald-700 border border-emerald-200
      dark:bg-emerald-900/40 dark:text-emerald-400 dark:border-emerald-700/30
    "
            >
              Assigned
            </span>

            {/* QR CODE BUTTON – medium size, orange circle, right next to expiry */}
            {/* <button
              onClick={() => setShowQRModal(true)}
              className="w-10 h-10 rounded-full bg-[hsl(var(--accent))] text-white flex items-center justify-center hover:scale-110 active:scale-95 transition-all shadow-md"
              title="Show QR Code"
            >
              <QrCode size={20} />
            </button> */}
          </div>
        </div>
      </div>

      {/* QR MODAL – unchanged */}
      {showQRModal && (
        <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-[9999] p-4">
          <div className="bg-[hsl(var(--card-bg))] rounded-3xl shadow-2xl max-w-sm w-full p-6 border border-[hsl(var(--border))]">
            <div className="flex justify-between items-center mb-5">
              <h3 className="text-lg font-bold text-[hsl(var(--text-primary))]">
                Scan QR Code
              </h3>
              <button
                onClick={() => setShowQRModal(false)}
                className="text-[hsl(var(--text-muted))] hover:text-[hsl(var(--text-primary))]"
              >
                <X size={24} />
              </button>
            </div>

            <div className="flex flex-col items-center">
              <div className="bg-white p-4 rounded-2xl shadow-inner border border-gray-200">
                <QRCodeCanvas
                  value={cardURL}
                  size={250}
                  bgColor="#ffffff"
                  fgColor="#000000"
                  level="H"
                  includeMargin={true}
                />
              </div>

              <p className="text-center text-sm text-[hsl(var(--text-muted))] mt-5 max-w-[260px]">
                Scan this QR code with your phone to open the digital card
                instantly
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
