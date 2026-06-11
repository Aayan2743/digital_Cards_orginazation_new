import { useEffect, useState, useLayoutEffect } from "react";
import api from "../../api/axios";
import { useAuth } from "../../context/AuthContext";

import {
  X,
  QrCode,
  Phone,
  Mail,
  Globe,
  Linkedin,
  Instagram,
  Facebook,
  Youtube,
  Palette,
  MessageCircle,
  Calendar,
  Clock,
  MapPin,
  Upload,
  UserPlus,
  Save,
  ScanLine,
} from "lucide-react";
import { QRCodeCanvas } from "qrcode.react";
import DatePicker from "react-datepicker";
import TimePicker from "react-time-picker";
import { useDropzone } from "react-dropzone";
import Tesseract from "tesseract.js";

import "react-datepicker/dist/react-datepicker.css";
import "react-time-picker/dist/TimePicker.css";
export default function StaffCardPreview({ id }) {
  const { brand } = useAuth();
  const [card, setCard] = useState(null);
  const [showMeetingModal, setShowMeetingModal] = useState(false);
  const [showQRModal, setShowQRModal] = useState(false);
  const [meetingName, setMeetingName] = useState("");
  const [meetingEmail, setMeetingEmail] = useState("");
  const [meetingTitle, setMeetingTitle] = useState("");
  const [meetingDescription, setMeetingDescription] = useState("");
  const [meetingDate, setMeetingDate] = useState("");
  const [meetingTime, setMeetingTime] = useState("");
  const [showThemePicker, setShowThemePicker] = useState(false);
  const [selectedTheme, setSelectedTheme] = useState("default");
  const [showPreview, setShowPreview] = useState(false);
  const [showContactModal, setShowContactModal] = useState(false);
  const [ocrLoading, setOcrLoading] = useState(false);

  const [contactForm, setContactForm] = useState({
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

  const [savedContacts, setSavedContacts] = useState([]);
  const extractBusinessCardData = (text) => {
    const emailMatch = text.match(/[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}/i);

    const phoneMatch = text.match(/(\+91)?[\s-]?[6-9]\d{9}/);

    const websiteMatch = text.match(
      /(https?:\/\/)?(www\.)?[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/,
    );

    const lines = text
      .split("\n")
      .map((l) => l.trim())
      .filter(Boolean);

    return {
      name: lines[0] || "",
      designation: lines[1] || "",
      company: lines[2] || "",
      phone: phoneMatch?.[0] || "",
      email: emailMatch?.[0] || "",
      website: websiteMatch?.[0] || "",
      address: lines.slice(3).join(", "),
    };
  };
  const handleOCRUpload = async (file) => {
    setOcrLoading(true);

    try {
      const result = await Tesseract.recognize(file, "eng");

      const extracted = extractBusinessCardData(result.data.text);

      setContactForm(extracted);
    } catch (err) {
      console.log(err);
    }

    setOcrLoading(false);
  };
  const { getRootProps, getInputProps } = useDropzone({
    accept: {
      "image/*": [],
    },
    multiple: false,
    onDrop: (files) => {
      if (files[0]) {
        handleOCRUpload(files[0]);
      }
    },
  });
  // const saveContact = () => {
  //   setSavedContacts((prev) => [
  //     ...prev,
  //     {
  //       id: Date.now(),
  //       ...contactForm,
  //     },
  //   ]);

  //   alert("Contact Saved Successfully");

  //   setShowContactModal(false);
  // };

  const saveContact = () => {
    const newContact = {
      id: Date.now(),
      ...contactForm,
    };

    setSavedContacts((prev) => [...prev, newContact]);

    if (contactForm.shareOnSave) {
      const msg = `
Name: ${contactForm.name}
Company: ${contactForm.company}
Designation: ${contactForm.designation}
Phone: ${contactForm.phone}
Email: ${contactForm.email}
Website: ${contactForm.website}
`;

      window.open(`https://wa.me/?text=${encodeURIComponent(msg)}`, "_blank");
    }

    alert("Contact Saved Successfully");

    setShowContactModal(false);
  };
  // const downloadVCF = () => {
  //   const vCard = `
  // BEGIN:VCARD
  // VERSION:3.0
  // FN:${contactForm.name}
  // ORG:${contactForm.company}
  // TITLE:${contactForm.designation}
  // TEL:${contactForm.phone}
  // EMAIL:${contactForm.email}
  // URL:${contactForm.website}
  // ADR:${contactForm.address}
  // END:VCARD
  // `;

  //   const blob = new Blob([vCard], {
  //     type: "text/vcard",
  //   });

  //   const url = URL.createObjectURL(blob);

  //   const a = document.createElement("a");

  //   a.href = url;
  //   a.download = `${contactForm.name}.vcf`;

  //   a.click();
  // };
  const shareWhatsApp = () => {
    const msg = `
Name: ${contactForm.name}
Company: ${contactForm.company}
Designation: ${contactForm.designation}
Phone: ${contactForm.phone}
Email: ${contactForm.email}
Website: ${contactForm.website}
`;

    window.open(`https://wa.me/?text=${encodeURIComponent(msg)}`);
  };
  const shareEmail = () => {
    const subject = "Contact Details";

    const body = `
Name: ${contactForm.name}
Company: ${contactForm.company}
Phone: ${contactForm.phone}
Email: ${contactForm.email}
Website: ${contactForm.website}
`;

    window.location.href = `mailto:?subject=${subject}&body=${encodeURIComponent(body)}`;
  };

  const themes = {
    default: {
      name: "Default",
      pageBg: "linear-gradient(to bottom, #ffffff, #ffffff)",
    },
    whatsapp_pink: {
      name: "Theme-1",
      pageBg: "url('/wallpapers/w1.png') center / cover no-repeat fixed",
    },
    whatsapp_teal: {
      name: "Theme-2",
      pageBg: "url('/wallpapers/w2.png') center / cover no-repeat fixed",
    },
    whatsapp_purple: {
      name: "Theme-3",
      pageBg: "url('/wallpapers/t1.jpeg') center / cover no-repeat fixed",
    },
    sunset: {
      name: "Theme-4",
      pageBg: "url('/wallpapers/t2.jpeg') center / cover no-repeat fixed",
    },
    sunset1: {
      name: "Theme-5",
      pageBg: "url('/wallpapers/t3.jpeg') center / cover no-repeat fixed",
    },
    sunset2: {
      name: "Theme-6",
      pageBg: "url('/wallpapers/t5.jpeg') center / cover no-repeat fixed",
    },
    sunset3: {
      name: "Theme-7",
      pageBg: "url('/wallpapers/t6.jpeg') center / cover no-repeat fixed",
    },
    sunset4: {
      name: "Theme-8",
      pageBg: "url('/wallpapers/t7.jpeg') center / cover no-repeat fixed",
    },
  };

  const current = themes[selectedTheme] || themes.default;

  useLayoutEffect(() => {
    const html = document.documentElement;
    const body = document.body;
    const root = document.getElementById("root");
    const layoutWrapper = document.querySelector(".min-h-screen");

    [html, body, root, layoutWrapper].forEach((el) => {
      if (el) {
        el.style.backgroundColor = "transparent";
        el.style.backgroundImage = current.pageBg;
        el.style.backgroundAttachment = "fixed";
        el.style.backgroundSize = "cover";
        el.style.backgroundPosition = "center";
        el.style.minHeight = "100vh";
      }
    });

    return () => {
      [html, body, root, layoutWrapper].forEach((el) => {
        if (el) {
          el.style.backgroundColor = "";
          el.style.backgroundImage = "";
          el.style.backgroundAttachment = "";
          el.style.backgroundSize = "";
          el.style.backgroundPosition = "";
        }
      });
    };
  }, [current.pageBg]);

  useEffect(() => {
    if (id) fetchCard();
  }, [id]);

  const fetchCard = async () => {
    try {
      const res = await api.get(`/orginazation-dashboard/staff-cards/${id}`);
      console.log("Res", res.data.data);
      setCard(res.data.data);
    } catch (err) {
      console.error("Failed to fetch card:", err);
    }
  };

  if (!card)
    return <div className="text-center py-12 text-black/70">Loading...</div>;

  const cardURL = window.location.href;

  const phoneCode = card?.phone_code || "+91";

  const cleanPhone = (phone) => (phone ? phone.replace(/\D/g, "") : "");

  const getFormattedPhone = (phone) => {
    const digits = cleanPhone(phone);
    if (!digits) return "";

    const cleanCode = phoneCode.replace(/\D/g, "");
    const withoutCode =
      digits.startsWith(cleanCode) && digits.length > cleanCode.length
        ? digits.slice(cleanCode.length)
        : digits;

    if (withoutCode.length === 10) {
      return `${phoneCode} ${withoutCode.slice(0, 5)} ${withoutCode.slice(5)}`;
    }

    return `${phoneCode} ${withoutCode}`;
  };

  const formatPhoneDisplay = (phone) => getFormattedPhone(phone);

  const getPhoneLink = (phone) => {
    const digits = cleanPhone(phone);
    if (!digits) return "#";

    const cleanCode = phoneCode.replace(/\D/g, "");
    const normalized = digits.startsWith(cleanCode)
      ? digits
      : `${cleanCode}${digits}`;
    return `tel:+${normalized}`;
  };

  const getWhatsAppLink = (whatsapp) => {
    const digits = cleanPhone(whatsapp || card?.phone || "");
    if (!digits) return "#";

    const cleanCode = phoneCode.replace(/\D/g, "");
    const normalized = digits.startsWith(cleanCode)
      ? digits
      : `${cleanCode}${digits}`;
    return `https://wa.me/${normalized}`;
  };

  const additionalPhones = (() => {
    try {
      if (Array.isArray(card?.additional_phones)) {
        return card.additional_phones.filter(Boolean);
      }

      if (typeof card?.additional_phones === "string") {
        return JSON.parse(card.additional_phones).filter(Boolean);
      }

      return [];
    } catch {
      return [];
    }
  })();

  const locationText = [card?.address, card?.city, card?.state, card?.country]
    .filter(Boolean)
    .join(", ");

  const normalizeServices = (services = []) => {
    if (!Array.isArray(services)) return [];

    if (
      services.length &&
      typeof services[0] === "object" &&
      services[0]?.items
    ) {
      return services
        .map((group) => ({
          heading: group.heading || "",
          items: Array.isArray(group.items)
            ? group.items.filter((item) => String(item || "").trim())
            : [],
        }))
        .filter((group) => group.heading || group.items.length);
    }

    const groups = [];
    let current = null;

    services.forEach((serviceItem) => {
      const item =
        typeof serviceItem === "string"
          ? serviceItem.trim()
          : (serviceItem?.service_name || serviceItem?.heading || "").trim();

      if (!item) return;

      const isHeading =
        item.toUpperCase() === item ||
        (item.length < 40 && item.split(" ").length <= 5);

      if (isHeading) {
        if (current) groups.push(current);
        current = { heading: item, items: [] };
      } else if (current) {
        current.items.push(item);
      } else {
        groups.push({ heading: "", items: [item] });
      }
    });

    if (current) groups.push(current);
    return groups;
  };

  const serviceGroups = normalizeServices(card?.services || []);

  const downloadVCF = () => {
    const lines = [];
    lines.push("BEGIN:VCARD");
    lines.push("VERSION:3.0");

    if (card.name) {
      const parts = card.name.trim().split(/\s+/);
      const firstName = parts[0] || "";
      const lastName = parts.slice(1).join(" ") || "";
      lines.push(`N:${lastName};${firstName};;;`);
      lines.push(`FN:${card.name}`);
    }

    if (card.designation) lines.push(`TITLE:${card.designation}`);

    const phones = [];
    // Primary phone
    const primaryPhone = cleanPhone(card.phone);
    if (primaryPhone) {
      if (primaryPhone.length === 10) {
        phones.push(`TEL;TYPE=CELL:${phoneCode}${primaryPhone}`);
      } else {
        phones.push(`TEL;TYPE=CELL:${primaryPhone}`);
      }
    }
    // Alternate phone
    const alternatePhone = cleanPhone(card.alternate_phone);
    if (alternatePhone) {
      if (alternatePhone.length === 10) {
        phones.push(`TEL;TYPE=CELL:${phoneCode}${alternatePhone}`);
      } else {
        phones.push(`TEL;TYPE=CELL:${alternatePhone}`);
      }
    }
    // Additional phones
    additionalPhones.forEach((extraPhone) => {
      const extra = cleanPhone(extraPhone);
      if (extra) {
        if (extraPhone?.toString().trim().startsWith("+")) {
          phones.push(`TEL;TYPE=CELL:${extraPhone}`);
        } else {
          phones.push(`TEL;TYPE=CELL:${phoneCode}${extra}`);
        }
      }
    });

    // Company phone
    const companyPhone = cleanPhone(card.company_phone);
    if (companyPhone) {
      if (companyPhone.length === 10) {
        phones.push(`TEL;TYPE=WORK:${phoneCode}${companyPhone}`);
      } else {
        phones.push(`TEL;TYPE=WORK:${companyPhone}`);
      }
    }
    lines.push(...phones);

    if (card.email) lines.push(`EMAIL:${card.email}`);
    if (card.company_email) lines.push(`EMAIL;TYPE=WORK:${card.company_email}`);

    if (card.company_name) lines.push(`ORG:${card.company_name}`);

    const fullAddress = locationText || card.company_address || "";
    if (fullAddress) {
      const addr = fullAddress.replace(/\n/g, ";").replace(/\r/g, "");
      lines.push(`ADR;TYPE=WORK:;;${addr};;;`);
    }

    if (card.website) {
      const url = card.website.startsWith("http")
        ? card.website
        : `https://${card.website}`;
      lines.push(`URL:${url}`);
    }

    lines.push("END:VCARD");

    const vcfContent = lines.join("\r\n");
    const blob = new Blob([vcfContent], { type: "text/vcard;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `${card.name || "contact"}.vcf`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const orgLogo = brand?.logo_url || null;

  const fullAddress = [
    card?.address,
    card?.city,
    card?.state,
    card?.country,
    card?.pincode,
  ]
    .filter(Boolean)
    .join(", ");

  return (
    <>
      <div
        style={{
          position: "fixed",
          inset: 0,
          zIndex: -20,
          background: current.pageBg,
          backgroundAttachment: "fixed",
          backgroundSize: "cover",
          backgroundPosition: "center",
          pointerEvents: "none",
        }}
      />

      <div className="w-full max-w-[540px] mx-auto bg-white rounded-3xl shadow-2xl overflow-hidden my-8 relative z-10 border border-[#007979]/20">
        {/* HEADER */}
        <div className="relative h-56 bg-gradient-to-br from-[#007979] to-[#007979]">
          {card.cover_image_url && (
            <img
              src={card.cover_image_url}
              alt="Cover"
              className="absolute inset-0 w-full h-full object-cover opacity-75"
            />
          )}

          {/* <div className="absolute top-7 left-7 z-10">
            {orgLogo ? (
              <img
                src={orgLogo}
                alt="Organization Logo"
                className="w-20 h-16 object-contain drop-shadow-md"
              />
            ) : (
              <div className="w-16 h-16 rounded-xl bg-[#007979] flex items-center justify-center text-[#ffffff] font-bold text-3xl shadow-lg">
                1D
              </div>
            )}
          </div> */}

          <div className="absolute -bottom-20 right-1/3 -translate-x-1/2 z-20">
            <div className="w-40 h-40 rounded-full border-4 border-[#ffffff] shadow-2xl overflow-hidden bg-[#ffffff]">
              {card.profile_image_url ? (
                <img
                  src={card.profile_image_url}
                  alt="Profile"
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="flex items-center justify-center h-full text-xs text-black/50 bg-[#ffffff]">
                  Photo
                </div>
              )}
            </div>
          </div>
        </div>

        {/* MAIN CONTENT */}
        <div className="pt-24 px-6 pb-12 space-y-8">
          {/* 
    
          <div className="text-left">
            <h1 className="text-3.5xl md:text-4xl font-extrabold text-black tracking-tight">
              {card.name || "Your Name"}
            </h1>
            <p className="text-2xl md:text-2xl font-bold text-black mt-2">
              {card.designation || "CEO"}
            </p>
            
          </div> */}
          {/* Name + Designation + Organization Logo in same row */}
          <div className="text-left">
            <div className="flex items-center justify-between gap-3">
              <div>
                <h1 className="text-3.5xl md:text-4xl font-extrabold text-black tracking-tight">
                  {card.name || "Your Name"}
                </h1>
                <p className="text-2xl md:text-2xl font-bold text-black mt-2">
                  {card.designation || "CEO"}
                </p>
              </div>

              {orgLogo && (
                <div className="flex-shrink-0 -mr--30">
                  <img
                    src={orgLogo}
                    alt="Organization Logo"
                    className="h-16 w-40 max-w-[560px] mb-10 object-contain drop-shadow-md"
                  />
                </div>
              )}
            </div>
          </div>
          {/* Bio */}
          <p className="text-base md:text-lg text-black leading-relaxed text-left px-1">
            {card.description ||
              "Visionary entrepreneur with 30+ years of expertise across Customer Experience, Career Solutions, Hospitality and Wellness. Driven by customer excellence and people-centric leadership."}
          </p>

          {/* Contacts */}
          {/* <div className="space-y-6 border-t border-[#007979]/20 pt-6">
            
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-6 sm:gap-8">
              {card.phone && (
                <a
                  href={getPhoneLink(card.phone)}
                  className="flex items-center gap-4 text-black hover:text-black transition-colors text-lg font-medium"
                >
                  <Phone size={24} className="text-black flex-shrink-0" />
                  <span className="truncate">{formatPhoneDisplay(card.phone)}</span>
                </a>
              )}

              <a
                href="tel:+919876543210"
                className="flex items-center gap-4 text-black hover:text-black transition-colors text-lg font-medium"
              >
                <Phone size={24} className="text-black flex-shrink-0" />
                <span className="truncate">+91 98765 43210</span>
              </a>
            </div>

           
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-6 sm:gap-8">
              {card.email && (
                <a
                  href={`mailto:${card.email}`}
                  className="flex items-center gap-4 text-black hover:text-black transition-colors text-lg font-medium break-all"
                >
                  <Mail size={24} className="text-black flex-shrink-0" />
                  <span className="truncate">{card.email}</span>
                </a>
              )}

              {card.website && (
                <a
                  href={card.website.startsWith("http") ? card.website : `https://${card.website}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-4 text-black hover:text-black transition-colors text-lg font-medium"
                >
                  <Globe size={24} className="text-black flex-shrink-0" />
                  <span className="truncate">{card.website}</span>
                </a>
              )}
            </div>
          </div> */}
          {/* Contacts */}
          <div className="space-y-5 border-t border-[#007979]/20 pt-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              {card.phone && (
                <a
                  href={getPhoneLink(card.phone)}
                  className="flex items-center gap-4 text-black hover:text-black transition-colors text-lg font-medium min-w-0"
                >
                  <Phone size={20} className="text-black flex-shrink-0" />
                  <span className="truncate">
                    {formatPhoneDisplay(card.phone)}
                  </span>
                </a>
              )}

              {card.alternate_phone && (
                <a
                  href={getPhoneLink(card.alternate_phone)}
                  className="flex items-center gap-4 text-black hover:text-black transition-colors text-lg font-medium min-w-0"
                >
                  <Phone size={20} className="text-black flex-shrink-0" />
                  <span className="truncate">
                    {formatPhoneDisplay(card.alternate_phone)}
                  </span>
                </a>
              )}

              {additionalPhones.map((phone, index) => (
                <a
                  key={index}
                  href={getPhoneLink(phone)}
                  className="flex items-center gap-4 text-black hover:text-black transition-colors text-lg font-medium min-w-0"
                >
                  <Phone size={20} className="text-black flex-shrink-0" />
                  <span className="truncate">{formatPhoneDisplay(phone)}</span>
                </a>
              ))}
            </div>

            {card.email && (
              <a
                href={`mailto:${card.email}`}
                className="flex items-center gap-4 text-black hover:text-black transition-colors text-lg font-medium break-all"
              >
                <Mail size={20} className="text-black" />
                <span>{card.email}</span>
              </a>
            )}

            {card.website && (
              <a
                href={
                  card.website.startsWith("http")
                    ? card.website
                    : `https://${card.website}`
                }
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 text-black hover:text-black transition-colors text-lg font-medium"
              >
                <Globe size={24} className="text-black" />
                <span>{card.website}</span>
              </a>
            )}

            {/* <div className="flex items-start gap-4 text-black text-lg font-medium leading-relaxed">
              <MapPin size={24} className="text-black flex-shrink-0 mt-1" />
              <span>
                Brand Crest Digital,
                <br />
                C3013 Brigade Meadows, Kanakapura Road,
                <br />
                Bengaluru, Karnataka - 560082, India
              </span>
            </div> */}

            <div className="flex items-start gap-4 text-black text-lg font-medium leading-relaxed">
              <MapPin size={24} className="text-black flex-shrink-0 mt-1" />
              <span>
                {[
                  card?.address,
                  card?.city,
                  card?.state,
                  card?.country,
                  card?.pincode,
                ]
                  .filter(Boolean)
                  .join(", ")}
              </span>
            </div>
          </div>

          {/* Social Icons + QR */}
          <div className="pt-6 flex flex-wrap justify-center gap-6 items-center">
            {(card.linkedin ||
              card.instagram ||
              card.facebook ||
              card.youtube ||
              card.whatsapp ||
              card.phone) && (
              <>
                {/* {card.linkedin && (
                  <SocialIcon url={card.linkedin} icon={<Linkedin size={20} />} color="bg-[#007979]" />
                )}
                {card.instagram && (
                  <SocialIcon url={card.instagram} icon={<Instagram size={20} />} color="bg-[#007979]" />
                )}
                {card.facebook && (
                  <SocialIcon url={card.facebook} icon={<Facebook size={20} />} color="bg-[#007979]" />
                )}
                {card.youtube && (
                  <SocialIcon url={card.youtube} icon={<Youtube size={20} />} color="bg-[#007979]" />
                )} */}
                {/* <SocialIcon
                  url={getWhatsAppLink(card.whatsapp || card.phone)}
                  icon={<MessageCircle size={20} />}
                  color="bg-[#007979]"
                  title="WhatsApp"
                /> */}
                {/* Custom WhatsApp Icon using whatsapp.png */}
                {/* <a
  href={getWhatsAppLink(card.whatsapp || card.phone)}
  target="_blank"
  rel="noopener noreferrer"
  className="w-12 h-12 rounded-full bg-[#007979] flex items-center justify-center shadow-md hover:scale-110 transition-all duration-200 overflow-hidden"
  title="WhatsApp"
>
  <img 
    src="/assets/whatsapp.png" 
    alt="WhatsApp" 
    className="w-60 h-60 object-contain" 
  />
</a> */}

                {card.linkedin && (
                  <SocialIcon
                    url={card.linkedin}
                    icon={<Linkedin size={20} />}
                    color="bg-[#0A66C2]"
                  />
                )}

                {card.instagram && (
                  <SocialIcon
                    url={card.instagram}
                    icon={<Instagram size={20} />}
                    color="bg-[#E1306C]"
                  />
                )}

                {card.facebook && (
                  <SocialIcon
                    url={card.facebook}
                    icon={<Facebook size={20} />}
                    color="bg-[#1877F2]"
                  />
                )}

                {card.youtube && (
                  <SocialIcon
                    url={card.youtube}
                    icon={<Youtube size={20} />}
                    color="bg-[#FF0000]"
                  />
                )}

                <a
                  href={getWhatsAppLink(card.whatsapp || card.phone)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-12 h-12 rounded-full bg-[#25D366] flex items-center justify-center shadow-md hover:scale-110 transition-all duration-200 overflow-hidden"
                >
                  <img
                    src="/assets/whatsapp.png"
                    alt="WhatsApp"
                    className="w-12 h-12 object-contain"
                  />
                </a>
              </>
            )}

            <button
              onClick={() => setShowQRModal(true)}
              className="w-12 h-12 rounded-full bg-[#007979] text-[#ffffff] flex items-center justify-center hover:bg-[#007979] transition-all shadow-md"
              title="Show QR Code"
            >
              <QrCode size={26} />
            </button>
          </div>

          {/* Book Meeting + Add to Contacts */}
          <div className="pt-6">
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <button
                onClick={() => setShowMeetingModal(true)}
                className="w-full sm:w-auto flex-1 flex items-center justify-center gap-2 bg-[#000] hover:bg-[#007979] text-[#ffffff] py-3.5 px-8 rounded-xl font-semibold shadow-lg transition-all active:scale-95 min-w-[180px] text-base"
              >
                Book Meeting
              </button>

              <button
                onClick={downloadVCF}
                className="w-full sm:w-auto flex-1 px-8 py-3.5 bg-[#fe7f2d] hover:bg-[#fe7f2d] text-white font-medium rounded-xl shadow transition-all active:scale-95 min-w-[180px] text-base"
              >
                Add to Contacts
              </button>
              {/* <button
  onClick={() => setShowContactModal(true)}
  className="w-full sm:w-auto flex-1 px-8 py-3.5 bg-[#007979] hover:bg-[#007979] text-[#ffffff] font-medium rounded-xl shadow transition-all"
>
  Add to Contacts
</button> */}
            </div>
          </div>

          {/* COMPANY */}
          {(card.company_name ||
            card.company_email ||
            card.company_phone ||
            card.company_address) && (
            <div className="pt-6 border-t border-[#007979]/20">
              <h3 className="text-sm uppercase tracking-wider font-semibold text-black/70 mb-4">
                COMPANY
              </h3>

              {card.company_name && (
                <p className="font-bold text-xl text-black mb-3">
                  {card.company_name}
                </p>
              )}

              {card.company_address && (
                <p className="text-base text-black leading-relaxed mb-4 whitespace-pre-line">
                  {card.company_address}
                </p>
              )}

              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-6 text-base">
                {card.company_email && (
                  <a
                    href={`mailto:${card.company_email}`}
                    className="flex items-center gap-3 text-black hover:text-black transition-colors font-medium break-all"
                  >
                    <Mail size={20} className="text-black flex-shrink-0" />
                    <span>{card.company_email}</span>
                  </a>
                )}

                {card.company_phone && (
                  <a
                    href={getPhoneLink(card.company_phone)}
                    className="flex items-center gap-3 text-black hover:text-black transition-colors font-medium sm:text-right"
                  >
                    <Phone size={20} className="text-black flex-shrink-0" />
                    <span>{formatPhoneDisplay(card.company_phone)}</span>
                  </a>
                )}
              </div>
            </div>
          )}

          {/* SERVICES */}

          {card?.services?.length > 0 && (
            <div className="pt-6 border-t border-[#007979]/20">
              <h3 className="text-sm uppercase tracking-wider font-semibold text-black/70 mb-5">
                SERVICES
              </h3>

              {card.services.map((service, index) => {
                let details = {};

                try {
                  details =
                    typeof service.service_details === "string"
                      ? JSON.parse(service.service_details)
                      : service.service_details;
                } catch (e) {
                  details = {};
                }

                return (
                  <div key={index} className="mb-6">
                    <h4 className="font-bold text-xl text-black mb-4 uppercase">
                      {details.heading}
                    </h4>

                    <ul className="space-y-3 text-black">
                      {details.items?.map((item, itemIndex) => (
                        <li key={itemIndex}>• {item}</li>
                      ))}
                    </ul>
                  </div>
                );
              })}
            </div>
          )}
          {/* COMMUNITY */}
          {card.community_images?.length > 0 && (
            <div className="pt-6 border-t border-[#007979]/20">
              <h3 className="text-sm uppercase tracking-wider font-semibold text-black/70 mb-4">
                COMMUNITY
              </h3>
              <div className="flex flex-wrap gap-6 justify-center">
                {card.community_images.map((img, i) => (
                  <div key={i} className="text-center">
                    <img
                      src={img.url}
                      alt={img.name || "Community"}
                      className="w-16 h-16 rounded-full object-cover mx-auto border-2 border-[#007979]/20 shadow-md"
                    />
                    <div className="text-base text-black mt-2 w-20 truncate">
                      {img.name || "Community"}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* BROCHURES */}
          {card.brochures?.length > 0 && (
            <div className="pt-6 border-t border-[#007979]/20">
              <h3 className="text-sm uppercase tracking-wider font-semibold text-black/70 mb-4">
                BROCHURES
              </h3>
              <div className="flex flex-wrap gap-4">
                {card.brochures.map((b, i) => (
                  <a
                    key={i}
                    href={b.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2.5 px-5 py-2.5 bg-[#ffffff] hover:bg-[#ffffff] text-black rounded-full text-base font-medium transition-all border border-[#007979] hover:shadow-md"
                  >
                    <span className="text-lg">📄</span>
                    {b.name || `Brochure ${i + 1}`}
                  </a>
                ))}
              </div>
            </div>
          )}

          {/* FOOTER */}
          <div className="pt-6 pb-2 border-t border-[#007979]/20">
            <div className="flex items-center justify-between gap-6 px-6 text-sm text-black">
              <div className="flex-shrink-0">
                {orgLogo ? (
                  <img
                    src={orgLogo}
                    alt="Organization Logo"
                    className="h-12 w-auto object-contain"
                  />
                ) : (
                  <div className="h-10 w-10 rounded bg-[#007979] flex items-center justify-center text-[#ffffff] font-bold text-xl shadow-sm">
                    OD
                  </div>
                )}
              </div>
              <div className="flex items-center gap-2 flex-wrap justify-end">
                <span className="text-xs sm:text-sm text-black font-medium whitespace-nowrap">
                  Powered by
                </span>

                <h3 className="text-lg sm:text-2xl md:text-3xl font-extrabold tracking-tight leading-none">
                  <span className="text-[#007979]">MI</span>
                  <span className="text-[#fe7f2d]"> PROFILE</span>
                  <span className="text-[#007979]">.IN</span>
                </h3>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Theme Picker Button */}
      <button
        onClick={() => setShowThemePicker(true)}
        className="fixed bottom-6 right-6 z-40 w-14 h-14 rounded-full bg-[#ffffff]/90 backdrop-blur-lg shadow-2xl flex items-center justify-center hover:scale-110 transition border border-[#007979]/20"
        title="Change background"
      >
        <Palette size={24} className="text-black" />
      </button>

      {/* Theme Picker Modal */}
      {showThemePicker && (
        <div className="fixed inset-0 bg-[#007979]/70 flex items-center justify-center z-50 p-4">
          <div className="bg-[#ffffff]/95 backdrop-blur-xl rounded-3xl shadow-2xl max-w-sm w-full p-6 border border-[#007979]/20">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-xl font-bold text-black">Background Theme</h3>
              <button onClick={() => setShowThemePicker(false)}>
                <X size={24} className="text-black hover:text-black" />
              </button>
            </div>

            <div className="grid grid-cols-3 gap-4">
              {Object.entries(themes).map(([key, th]) => (
                <button
                  key={key}
                  onClick={() => {
                    setSelectedTheme(key);
                    setShowThemePicker(false);
                  }}
                  className={`aspect-square rounded-2xl overflow-hidden border-2 transition-all relative ${
                    selectedTheme === key
                      ? "border-[#007979] scale-110 shadow-xl"
                      : "border-[#007979]/20 hover:border-[#007979]/40"
                  }`}
                  style={{ background: th.pageBg }}
                >
                  <div className="absolute inset-0 flex items-center justify-center bg-[#007979]/40">
                    <span className="text-[#ffffff] text-xs font-medium drop-shadow-lg text-center px-2">
                      {th.name}
                    </span>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* QR Modal */}
      {/* {showQRModal && (
        <div className="fixed inset-0 bg-[#007979]/70 flex items-center justify-center z-[9999] p-4">
          <div className="bg-[#ffffff] rounded-3xl shadow-2xl max-w-[480px] w-full overflow-hidden border border-[#007979]/20 relative">
            <div className="relative h-48">
              {card.cover_image_url ? (
                <img
                  src={card.cover_image_url}
                  alt="Cover"
                  className="absolute inset-0 w-full h-full object-cover"
                />
              ) : (
                <div className="absolute inset-0 bg-gradient-to-br from-[#ffffff] to-[#ffffff]" />
              )}

              <div className="absolute top-4 left-4 z-10">
                {orgLogo ? (
                  <img
                    src={orgLogo}
                    alt="Organization Logo"
                    className="w-18 h-16 object-contain drop-shadow-md rounded-full p-1"
                  />
                ) : (
                  <div className="w-12 h-12 rounded-full bg-[#007979] flex items-center justify-center text-[#ffffff] font-bold text-2xl shadow-lg">
                    OD
                  </div>
                )}
              </div>

              <div className="absolute -bottom-12 left-1/2 -translate-x-1/2 z-10">
                <div className="w-24 h-24 rounded-full border-4 border-[#ffffff] shadow-xl overflow-hidden bg-[#ffffff]">
                  {card.profile_image_url ? (
                    <img
                      src={card.profile_image_url}
                      alt="Profile"
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="flex items-center justify-center h-full text-xs text-black/50 bg-gradient-to-t from-[#007979]/20 to-transparent">
                      Profile
                    </div>
                  )}
                </div>
              </div>
            </div>

            <div className="pt-16 px-6 pb-8 text-center space-y-6">
              <div>
                <h3 className="font-bold text-xl text-black">
                  {card.name || "Your Name"}
                </h3>
                <p className="text-sm text-black mt-1">
                  {card.designation || "Your Designation"}
                </p>
              </div>

              <div className="bg-[#ffffff] p-6 rounded-2xl shadow-inner mx-auto max-w-[340px]">
                <QRCodeCanvas
                  value={cardURL}
                  size={300}
                  bgColor="#ffffff"
                  fgColor="#007979"
                  level="H"
                  includeMargin={true}
                />
              </div>

              <div className="px-6 py-4 border-t border-[#007979]/20 bg-[#ffffff]">
                <div className="flex items-center justify-between flex-wrap gap-4">
                  {orgLogo ? (
                    <img src={orgLogo} alt="Organization Logo" className="h-10 object-contain" />
                  ) : (
                    <div className="h-8 w-8 rounded bg-[#007979] flex items-center justify-center text-[#ffffff] font-bold text-lg">
                      OD
                    </div>
                  )}

                  <div className="flex items-center gap-3">
                    <span className="text-sm text-black">Powered by</span>
                    <img
                      src="/assets/logo.png"
                      alt="OneDesk Logo"
                      className="h-8 w-auto object-contain"
                    />
                  </div>
                </div>
              </div>
            </div>

            <button
              onClick={() => setShowQRModal(false)}
              className="absolute top-4 right-4 text-black hover:text-black transition-colors"
            >
              <X size={24} />
            </button>
          </div>
        </div>
      )} */}
      {showQRModal && (
        <div className="fixed inset-0 bg-[#007979]/70 flex items-center justify-center z-[9999] p-4">
          <div className="bg-[#ffffff] rounded-3xl shadow-2xl max-w-[380px] sm:max-w-[420px] w-full overflow-hidden border border-[#007979]/20 relative">
            {/* Cover + profile overlapping – shorter cover */}
            <div className="relative">
              <div className="relative h-40 sm:h-44">
                {" "}
                {/* ← was h-52 / h-56 → noticeably shorter */}
                {card.cover_image_url ? (
                  <img
                    src={card.cover_image_url}
                    alt="Cover"
                    className="absolute inset-0 w-full h-full object-cover"
                  />
                ) : (
                  <div className="absolute inset-0 bg-gradient-to-br from-[#ffffff] via-[#ffffff] to-[#ffffff]" />
                )}
                {/* Tagline overlay – moved up a bit */}
                {card.tagline || card.company_tagline ? (
                  <div className="absolute bottom-4 left-0 right-0 text-center px-5">
                    <p className="text-[#ffffff] text-xs sm:text-sm font-medium drop-shadow-md">
                      {card.tagline || card.company_tagline}
                    </p>
                  </div>
                ) : null}
              </div>

              {/* Profile circle – smaller & less overlap */}
              <div className="absolute -bottom-11 left-1/2 -translate-x-1/2 z-10">
                {" "}
                {/* ← -bottom-14 → -bottom-11 */}
                <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-full border-4 border-[#ffffff] shadow-xl overflow-hidden bg-[#ffffff]">
                  {" "}
                  {/* ← was w-28–32 */}
                  {card.profile_image_url ? (
                    <img
                      src={card.profile_image_url}
                      alt="Profile"
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="flex items-center justify-center h-full bg-[#ffffff] text-black/50 text-xs">
                      Profile
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Main content – less top padding, tighter spacing */}
            <div className="pt-10 px-5 pb-3 text-center space-y-4">
              {" "}
              {/* ← pt-20 → pt-16, space-y-6 → space-y-4 */}
              {/* Name + Designation */}
              <div className="mt-1">
                <h3 className="font-bold text-xl sm:text-2xl text-black">
                  {" "}
                  {/* ← text-2xl → text-xl base */}
                  {card.name || "Your Name"}
                </h3>
                <p className="text-sm sm:text-base text-black mt-1">
                  {card.designation || "Your Designation"}
                </p>
              </div>
              {/* QR – smaller */}
              {/* <div className="bg-[#ffffff] p-4 sm:p-5 rounded-2xl shadow-inner mx-auto max-w-[260px] sm:max-w-[260px]">  
          <QRCodeCanvas
            value={cardURL}
            size={240}                 
            bgColor="#ffffff"
            fgColor="#007979"
            level="H"
            includeMargin={true}
          />
        </div> */}
              {/* === Embossed QR Code Section === */}
              <div className="relative mx-auto max-w-[260px] sm:max-w-[280px]">
                {/* Outer soft glow / highlight */}
                <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-[#ffffff]/80 via-[#ffffff] to-[#ffffff]/60 shadow-[0_8px_25px_-5px_rgba(0,0,0,0.15),inset_0_2px_6px_rgba(255,255,255,0.9)]" />

                {/* Main embossed container */}
                <div className="relative bg-gradient-to-b from-[#ffffff] to-[#ffffff] p-5 sm:p-6 rounded-2xl shadow-[inset_0_3px_8px_rgba(0,0,0,0.12),0_10px_25px_-5px_rgba(0,0,0,0.18),inset_0_-3px_6px_rgba(255,255,255,0.7)] border border-[#007979]/20 overflow-hidden">
                  {/* Subtle inner bevel/highlight */}
                  <div className="absolute inset-2 rounded-xl bg-gradient-to-br from-[#ffffff]/10 via-transparent to-transparent/30 pointer-events-none" />

                  <QRCodeCanvas
                    value={cardURL}
                    size={240}
                    bgColor="#ffffff"
                    fgColor="#007979"
                    level="H"
                    includeMargin={true}
                  />
                </div>
              </div>
              {/* Footer – tighter */}
              <div className="px-1 py-3 border-t border-[#007979]/20 bg-[#ffffff]">
                <div className="flex items-center justify-between flex-wrap gap-4">
                  {orgLogo ? (
                    <img
                      src={orgLogo}
                      alt="Organization Logo"
                      className="h-12 object-contain"
                    />
                  ) : (
                    <div className="h-8 w-8 rounded bg-[#007979] flex items-center justify-center text-[#ffffff] font-bold text-lg">
                      OD
                    </div>
                  )}

                  {/* <div className="flex items-center gap-2.5">
              <span className="text-xs text-black">Powered by</span>
              <img
                src="/assets/logo.png"
                alt="OneDesk Logo"
                className="h-5 w-auto object-contain" 
              />
            </div> */}
                  <div className="flex items-center gap-2">
                    <span className="text-xs text-black">Powered by</span>

                    <h3 className="font-extrabold text-lg tracking-tight">
                      <span className="text-black">MI</span>
                      <span className="text-[#fe7f2d]"> PROFILE</span>
                      <span className="text-black">.IN</span>
                    </h3>
                  </div>
                </div>
              </div>
            </div>

            {/* Close button */}
            <button
              onClick={() => setShowQRModal(false)}
              className="absolute top-3 right-3 text-[#ffffff] hover:text-[#ffffff] bg-[#007979]/50 hover:bg-[#007979]/70 rounded-full p-1.5 transition-colors z-20"
            >
              <X size={20} />
            </button>
          </div>
        </div>
      )}
      {/* Meeting Modal */}
      {/* {showMeetingModal && (
        <div className="fixed inset-0 bg-[#007979]/60 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="relative bg-[#ffffff] w-full max-w-lg rounded-2xl shadow-2xl p-6 border border-[#007979]/20 max-h-[90vh] overflow-y-auto">
            <button
              onClick={() => setShowMeetingModal(false)}
              className="absolute top-4 right-4 text-black/70 hover:text-black transition-colors"
            >
              <X size={24} />
            </button>

            <h3 className="text-xl font-bold text-black mb-6">
              Schedule Google Meet
            </h3>

            <div className="mb-5">
              <label className="block text-sm font-medium text-black mb-2">Your Name</label>
              <input
                type="text"
                value={meetingName}
                onChange={(e) => setMeetingName(e.target.value)}
                placeholder="Enter your name"
                className="w-full px-4 py-3 rounded-xl border border-[#007979]/30 bg-[#ffffff] text-black focus:border-[#007979] focus:ring-2 focus:ring-[#007979]/20 outline-none transition-all"
              />
            </div>

            <div className="mb-5">
              <label className="block text-sm font-medium text-black mb-2">Meeting Title</label>
              <input
                type="text"
                value={meetingTitle}
                onChange={(e) => setMeetingTitle(e.target.value)}
                placeholder="Enter meeting title"
                className="w-full px-4 py-3 rounded-xl border border-[#007979]/30 bg-[#ffffff] text-black focus:border-[#007979] focus:ring-2 focus:ring-[#007979]/20 outline-none transition-all"
              />
            </div>

            <div className="mb-5">
              <label className="block text-sm font-medium text-black mb-2">Description</label>
              <textarea
                value={meetingDescription}
                onChange={(e) => setMeetingDescription(e.target.value)}
                placeholder="Enter meeting description"
                rows="4"
                className="w-full px-4 py-3 rounded-xl border border-[#007979]/30 bg-[#ffffff] text-black focus:border-[#007979] focus:ring-2 focus:ring-[#007979]/20 outline-none transition-all resize-y"
              />
            </div>

            <div className="mb-5">
              <label className="block text-sm font-medium text-black mb-2">Select Date</label>
              <input
                type="date"
                value={meetingDate}
                onChange={(e) => setMeetingDate(e.target.value)}
                className="w-full px-4 py-3 rounded-xl border border-[#007979]/30 bg-[#ffffff] text-black focus:border-[#007979] focus:ring-2 focus:ring-[#007979]/20 outline-none transition-all"
              />
            </div>

            <div className="mb-6">
              <label className="block text-sm font-medium text-black mb-2">Select Time</label>
              <input
                type="time"
                value={meetingTime}
                onChange={(e) => setMeetingTime(e.target.value)}
                className="w-full px-4 py-3 rounded-xl border border-[#007979]/30 bg-[#ffffff] text-black focus:border-[#007979] focus:ring-2 focus:ring-[#007979]/20 outline-none transition-all"
              />
            </div>

            <div className="flex gap-4">
              <button
                onClick={() => setShowMeetingModal(false)}
                className="flex-1 px-6 py-3 rounded-xl border border-[#007979]/30 text-black hover:bg-[#ffffff] transition font-medium"
              >
                Cancel
              </button>

              <button
                onClick={async () => {
                  if (!meetingName || !meetingTitle || !meetingDate || !meetingTime) {
                    alert("Please fill all required fields");
                    return;
                  }

                  try {
                    const res = await api.post("/public/meeting-request", {
                      user_id: card.user_id,
                      name: meetingName,
                      title: meetingTitle,
                      description: meetingDescription,
                      date: meetingDate,
                      time: meetingTime,
                    });

                    if (res.data.success) {
                      alert(res.data.message);
                      setMeetingName("");
                      setMeetingTitle("");
                      setMeetingDescription("");
                      setMeetingDate("");
                      setMeetingTime("");
                      setShowMeetingModal(false);
                    }
                  } catch (error) {
                    alert(error.response?.data?.message || "Something went wrong");
                  }
                }}
                className="flex-1 bg-[#007979] hover:bg-[#007979] text-[#ffffff] px-6 py-3 rounded-xl font-medium shadow-lg transition-all active:scale-95"
              >
                Request
              </button>
            </div>
          </div>
        </div>
      )} */}
      {/* Fixed Meeting Modal - Click anywhere in Date/Time field to open picker */}
      {/* {showMeetingModal && (
  <div className="fixed inset-0 bg-[#007979]/60 backdrop-blur-sm flex items-center justify-center z-50 p-4">
    <div className="relative bg-[#ffffff] w-full max-w-lg rounded-3xl shadow-2xl p-8 border border-[#007979]/10 max-h-[92vh] overflow-y-auto">

      <button
        onClick={() => setShowMeetingModal(false)}
        className="absolute top-6 right-6 text-black/50 hover:text-black transition-colors"
      >
        <X size={28} />
      </button>

      <h3 className="text-2xl font-bold text-black mb-8 text-center">
        Schedule a Meeting 
      </h3>

      <div className="space-y-6">

       
        <div>
          <label className="block text-sm font-medium text-black mb-2">Your Name</label>
          <input
            type="text"
            value={meetingName}
            onChange={(e) => setMeetingName(e.target.value)}
            placeholder="Enter your full name"
            className="w-full px-5 py-3.5 rounded-2xl border border-[#007979]/30 focus:border-[#007979] focus:ring-2 focus:ring-[#007979]/20 outline-none transition-all"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-black mb-2">Meeting Title</label>
          <input
            type="text"
            value={meetingTitle}
            onChange={(e) => setMeetingTitle(e.target.value)}
            placeholder="What is this meeting about?"
            className="w-full px-5 py-3.5 rounded-2xl border border-[#007979]/30 focus:border-[#007979] focus:ring-2 focus:ring-[#007979]/20 outline-none transition-all"
          />
        </div>

    
        <div>
          <label className="block text-sm font-medium text-black mb-2">Description (Optional)</label>
          <textarea
            value={meetingDescription}
            onChange={(e) => setMeetingDescription(e.target.value)}
            placeholder="Add any additional details..."
            rows="3"
            className="w-full px-5 py-3.5 rounded-2xl border border-[#007979]/30 focus:border-[#007979] focus:ring-2 focus:ring-[#007979]/20 outline-none transition-all resize-y"
          />
        </div> */}

      {/* <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">

          <div>
            <label className="block text-sm font-medium text-black mb-2">Date</label>
            <div 
              className="relative cursor-pointer"
              onClick={() => document.getElementById('meeting-date').focus()}   // This forces the picker
            >
              <input
                id="meeting-date"
                type="date"
                value={meetingDate}
                onChange={(e) => setMeetingDate(e.target.value)}
                className="w-full px-5 py-3.5 rounded-2xl border border-[#007979]/30 bg-[#ffffff] text-black focus:border-[#007979] focus:ring-2 focus:ring-[#007979]/20 outline-none transition-all cursor-pointer"
              />
            </div>
          </div>

        
          <div>
            <label className="block text-sm font-medium text-black mb-2">Time</label>
            <div 
              className="relative cursor-pointer"
              onClick={() => document.getElementById('meeting-time').focus()}   
            >
              <input
                id="meeting-time"
                type="time"
                value={meetingTime}
                onChange={(e) => setMeetingTime(e.target.value)}
                className="w-full px-5 py-3.5 rounded-2xl border border-[#007979]/30 bg-[#ffffff] text-black focus:border-[#007979] focus:ring-2 focus:ring-[#007979]/20 outline-none transition-all cursor-pointer"
              />
            </div>
          </div>

        </div> */}

      {/*         
{showMeetingModal && (
  <div className="fixed inset-0 bg-[#007979]/60 backdrop-blur-sm flex items-center justify-center z-50 p-4">
    <div className="relative bg-[#ffffff] w-full max-w-lg rounded-3xl shadow-2xl p-8 border border-[#007979]/10 max-h-[92vh] overflow-y-auto">

     
      <button
        onClick={() => setShowMeetingModal(false)}
        className="absolute top-6 right-6 text-black/50 hover:text-black transition-colors"
      >
        <X size={28} />
      </button>

      <h3 className="text-2xl font-bold text-black mb-8 text-center">
        Schedule a Meeting
      </h3>

      <div className="space-y-6">

       
        <div>
          <label className="block text-sm font-medium text-black mb-2">Your Name</label>
          <input
            type="text"
            value={meetingName}
            onChange={(e) => setMeetingName(e.target.value)}
            placeholder="Enter your full name"
            className="w-full px-5 py-3.5 rounded-2xl border border-[#007979]/30 focus:border-[#007979] focus:ring-2 focus:ring-[#007979]/20 outline-none transition-all"
          />
        </div>

       
        <div>
          <label className="block text-sm font-medium text-black mb-2">Meeting Title</label>
          <input
            type="text"
            value={meetingTitle}
            onChange={(e) => setMeetingTitle(e.target.value)}
            placeholder="What is this meeting about?"
            className="w-full px-5 py-3.5 rounded-2xl border border-[#007979]/30 focus:border-[#007979] focus:ring-2 focus:ring-[#007979]/20 outline-none transition-all"
          />
        </div>

        
        <div>
          <label className="block text-sm font-medium text-black mb-2">Description (Optional)</label>
          <textarea
            value={meetingDescription}
            onChange={(e) => setMeetingDescription(e.target.value)}
            placeholder="Add any additional details..."
            rows="3"
            className="w-full px-5 py-3.5 rounded-2xl border border-[#007979]/30 focus:border-[#007979] focus:ring-2 focus:ring-[#007979]/20 outline-none transition-all resize-y"
          />
        </div>

       
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">

      
          <div>
            <label className="block text-sm font-medium text-black mb-2">Date</label>
            <div className="relative">
              <DatePicker
                selected={meetingDate ? new Date(meetingDate) : null}
                onChange={(date) => setMeetingDate(date ? date.toISOString().split('T')[0] : '')}
                dateFormat="dd MMMM yyyy"
                minDate={new Date()}
                className="w-full px-5 py-3.5 rounded-2xl border border-[#007979]/30 focus:border-[#007979] focus:ring-2 focus:ring-[#007979]/20 outline-none transition-all cursor-pointer"
                placeholderText="Select date"
                calendarClassName="rounded-2xl shadow-xl border border-[#007979]/20"
              />
              <div className="absolute right-5 top-1/2 -translate-y-1/2 text-black pointer-events-none">
                <Calendar size={20} />
              </div>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-black mb-2">Time</label>
            <div className="relative">
              <TimePicker
                onChange={setMeetingTime}
                value={meetingTime}
                format="hh:mm a"
                disableClock={false}
                className="w-full px-5 py-3.5 rounded-2xl border border-[#007979]/30  focus-within:ring-2 focus-within:ring-[#007979]/20 outline-none"
                clearIcon={null}
                clockIcon={null}
              />
              <div className="absolute right-5 top-1/2 -translate-y-1/2 text-black pointer-events-none">
                <Clock size={20} />
              </div>
            </div>
          </div>

        </div>

      </div>

   
      <div className="flex gap-4 mt-10">
        <button
          onClick={() => setShowMeetingModal(false)}
          className="flex-1 py-3.5 rounded-2xl border border-[#007979]/30 text-black hover:bg-[#ffffff] font-medium transition-all"
        >
          Cancel
        </button>

        <button
          onClick={async () => {
            if (!meetingName || !meetingTitle || !meetingDate || !meetingTime) {
              alert("Please fill all required fields");
              return;
            }

            try {
              const res = await api.post("/public/meeting-request", {
                user_id: card.user_id,
                name: meetingName,
                title: meetingTitle,
                description: meetingDescription,
                date: meetingDate,
                time: meetingTime,
              });

              if (res.data.success) {
                successAlert("Request Sent!", res.data.message || "Your meeting request has been sent.");
                setMeetingName(""); setMeetingTitle(""); setMeetingDescription("");
                setMeetingDate(""); setMeetingTime("");
                setShowMeetingModal(false);
              }
            } catch (error) {
              errorAlert("Failed", error.response?.data?.message || "Something went wrong");
            }
          }}
          className="flex-1 bg-[#007979] hover:bg-[#007979] text-[#ffffff] py-3.5 rounded-2xl font-semibold shadow-lg transition-all active:scale-[0.985]"
        >
          Send Request
        </button>
      </div>
    </div>
  </div>
)} */}

      {/* MEETING MODAL - FIXED & CLEAN */}
      {showMeetingModal && (
        <div className="fixed inset-0 bg-[#007979]/60 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-[#ffffff] w-full max-w-lg rounded-3xl shadow-2xl p-8 border border-[#007979]/10 max-h-[92vh] overflow-y-auto">
            <button
              onClick={() => setShowMeetingModal(false)}
              className="absolute top-6 right-6 text-black/50 hover:text-black"
            >
              <X size={28} />
            </button>

            <h3 className="text-2xl font-bold text-black mb-8 text-center">
              Schedule a Meeting
            </h3>

            <div className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-black mb-2">
                  Your Name
                </label>
                <input
                  type="text"
                  value={meetingName}
                  onChange={(e) => setMeetingName(e.target.value)}
                  placeholder="Enter your full name"
                  className="w-full px-5 py-3.5 rounded-2xl border border-[#007979]/30 focus:border-[#007979] focus:ring-2 focus:ring-[#007979]/20 outline-none"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-black mb-2">
                  Your Email
                </label>
                <input
                  type="email"
                  value={meetingEmail}
                  onChange={(e) => setMeetingEmail(e.target.value)}
                  placeholder="Enter your email address"
                  className="w-full px-5 py-3.5 rounded-2xl border border-[#007979]/30 focus:border-[#007979] focus:ring-2 focus:ring-[#007979]/20 outline-none"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-black mb-2">
                  Meeting Title
                </label>
                <input
                  type="text"
                  value={meetingTitle}
                  onChange={(e) => setMeetingTitle(e.target.value)}
                  placeholder="What is this meeting about?"
                  className="w-full px-5 py-3.5 rounded-2xl border border-[#007979]/30 focus:border-[#007979] focus:ring-2 focus:ring-[#007979]/20 outline-none"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-black mb-2">
                  Description (Optional)
                </label>
                <textarea
                  value={meetingDescription}
                  onChange={(e) => setMeetingDescription(e.target.value)}
                  placeholder="Add any additional details..."
                  rows="3"
                  className="w-full px-5 py-3.5 rounded-2xl border border-[#007979]/30 focus:border-[#007979] focus:ring-2 focus:ring-[#007979]/20 outline-none resize-y"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-black mb-2">
                    Date
                  </label>
                  <div className="relative">
                    <DatePicker
                      selected={meetingDate ? new Date(meetingDate) : null}
                      onChange={(date) =>
                        setMeetingDate(
                          date ? date.toISOString().split("T")[0] : "",
                        )
                      }
                      minDate={new Date()}
                      dateFormat="dd MMMM yyyy"
                      className="w-full px-5 py-3.5 rounded-2xl border border-[#007979]/30 focus:border-[#007979] focus:ring-2 focus:ring-[#007979]/20 cursor-pointer"
                      placeholderText="Select date"
                    />
                    <Calendar
                      className="absolute right-5 top-1/2 -translate-y-1/2 text-black"
                      size={20}
                    />
                  </div>
                </div>

                {/* <div>
                  <label className="block text-sm font-medium text-black mb-2">Time</label>
                  <div className="relative">
                    <TimePicker
                      onChange={setMeetingTime}
                      value={meetingTime}
                      format="hh:mm a"
                      className="w-full px-5 py-3.5 rounded-2xl border border-[#007979]/30 focus-within:border-[#007979]"
                    />
                    <Clock className="absolute right-5 top-1/2 -translate-y-1/2 text-black" size={20} />
                  </div>
                </div> */}
                <div>
                  <label className="block text-sm font-medium text-black mb-2">
                    Time
                  </label>
                  <div
                    className="relative cursor-pointer"
                    onClick={() =>
                      document.getElementById("meeting-time").focus()
                    }
                  >
                    <input
                      id="meeting-time"
                      type="time"
                      value={meetingTime}
                      onChange={(e) => setMeetingTime(e.target.value)}
                      className="w-full px-5 py-3.5 rounded-2xl border border-[#007979]/30 bg-[#ffffff] text-black focus:border-[#007979] focus:ring-2 focus:ring-[#007979]/20 outline-none transition-all cursor-pointer"
                    />
                  </div>
                </div>
              </div>
            </div>

            <div className="flex gap-4 mt-10">
              <button
                onClick={() => setShowMeetingModal(false)}
                className="flex-1 py-3.5 rounded-2xl border border-[#007979]/30 text-black hover:bg-[#ffffff] font-medium transition"
              >
                Cancel
              </button>

              <button
                onClick={async () => {
                  if (
                    !meetingName ||
                    !meetingTitle ||
                    !meetingDate ||
                    !meetingTime
                  ) {
                    alert("Please fill all required fields");
                    return;
                  }

                  try {
                    const res = await api.post("/public/meeting-request", {
                      user_id: card.user_id,
                      name: meetingName,
                      email: meetingEmail,
                      title: meetingTitle,
                      description: meetingDescription,
                      date: meetingDate,
                      time: meetingTime,
                    });

                    if (res.data.success) {
                      alert(
                        res.data.message ||
                          "Meeting request sent successfully!",
                      );
                      // Reset form
                      setMeetingName("");
                      setMeetingEmail("");
                      setMeetingTitle("");
                      setMeetingDescription("");
                      setMeetingDate("");
                      setMeetingTime("");
                      setShowMeetingModal(false);
                    }
                  } catch (error) {
                    alert(
                      error.response?.data?.message || "Failed to send request",
                    );
                  }
                }}
                className="flex-1 bg-[#007979] hover:bg-[#007979] text-[#ffffff] py-3.5 rounded-2xl font-semibold shadow-lg transition-all active:scale-[0.98]"
              >
                Send Request
              </button>
            </div>
          </div>
        </div>
      )}

      {showContactModal && (
        <div className="fixed inset-0 z-[9999] bg-[#007979]/60 backdrop-blur-sm flex justify-center items-center p-4">
          <div className="bg-[#ffffff] w-full max-w-4xl rounded-3xl shadow-2xl p-6 max-h-[90vh] overflow-y-auto">
            {/* Header */}
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-bold">Save Business Contact</h2>

              <button onClick={() => setShowContactModal(false)}>
                <X size={24} />
              </button>
            </div>

            {/* OCR Upload */}
            <div
              {...getRootProps()}
              className="border-2 border-dashed border-[#007979] rounded-2xl p-8 text-center cursor-pointer hover:bg-[#ffffff] mb-6"
            >
              <input {...getInputProps()} />

              <Upload size={40} className="mx-auto text-black mb-3" />

              <p className="font-medium">Upload Business Card</p>

              <p className="text-sm text-black/70">
                Scan Business Card / Upload Image
              </p>
            </div>

            {ocrLoading && (
              <div className="text-center py-4">Extracting Contact...</div>
            )}

            {/* Form */}
            <div className="grid md:grid-cols-2 gap-4">
              <input
                placeholder="Name"
                value={contactForm.name}
                onChange={(e) =>
                  setContactForm({
                    ...contactForm,
                    name: e.target.value,
                  })
                }
                className="border rounded-xl p-3"
              />

              <input
                placeholder="Designation"
                value={contactForm.designation}
                onChange={(e) =>
                  setContactForm({
                    ...contactForm,
                    designation: e.target.value,
                  })
                }
                className="border rounded-xl p-3"
              />

              <input
                placeholder="Company"
                value={contactForm.company}
                onChange={(e) =>
                  setContactForm({
                    ...contactForm,
                    company: e.target.value,
                  })
                }
                className="border rounded-xl p-3"
              />

              <input
                placeholder="Primary Phone"
                value={contactForm.phone}
                onChange={(e) =>
                  setContactForm({
                    ...contactForm,
                    phone: e.target.value,
                  })
                }
                className="border rounded-xl p-3"
              />

              <input
                placeholder="Secondary Phone"
                value={contactForm.phone2}
                onChange={(e) =>
                  setContactForm({
                    ...contactForm,
                    phone2: e.target.value,
                  })
                }
                className="border rounded-xl p-3"
              />

              <input
                placeholder="Email"
                value={contactForm.email}
                onChange={(e) =>
                  setContactForm({
                    ...contactForm,
                    email: e.target.value,
                  })
                }
                className="border rounded-xl p-3"
              />

              <input
                placeholder="Website"
                value={contactForm.website}
                onChange={(e) =>
                  setContactForm({
                    ...contactForm,
                    website: e.target.value,
                  })
                }
                className="border rounded-xl p-3"
              />

              <textarea
                placeholder="Address"
                value={contactForm.address}
                rows={3}
                onChange={(e) =>
                  setContactForm({
                    ...contactForm,
                    address: e.target.value,
                  })
                }
                className="border rounded-xl p-3"
              />

              <textarea
                placeholder="Notes"
                value={contactForm.notes}
                rows={3}
                onChange={(e) =>
                  setContactForm({
                    ...contactForm,
                    notes: e.target.value,
                  })
                }
                className="border rounded-xl p-3 md:col-span-2"
              />

              {/* Meeting Toggle */}
              {/* <div className="border rounded-xl p-4 flex justify-between items-center md:col-span-2">
          <span className="font-medium">
            Meeting Booked
          </span>

          <input
            type="checkbox"
            checked={contactForm.meetingBooked}
            onChange={(e) =>
              setContactForm({
                ...contactForm,
                meetingBooked: e.target.checked,
              })
            }
          />
        </div> */}

              {/* Meeting Booking */}

              <div className="md:col-span-2 border rounded-xl p-4">
                <div className="flex justify-between items-center">
                  <div>
                    <h4 className="font-semibold text-black">
                      Meeting Scheduler
                    </h4>

                    <p className="text-sm text-black/70">
                      Schedule a meeting with this contact
                    </p>
                  </div>

                  <label className="relative inline-flex items-center cursor-pointer">
                    <input
                      type="checkbox"
                      checked={contactForm.meetingBooked}
                      onChange={(e) =>
                        setContactForm({
                          ...contactForm,
                          meetingBooked: e.target.checked,
                        })
                      }
                      className="sr-only peer"
                    />

                    <div
                      className="
      w-14 h-8
      bg-gray-300
      rounded-full
      peer
      peer-checked:bg-[#007979]
      transition-all
      after:content-['']
      after:absolute
      after:top-1
      after:left-1
      after:bg-[#ffffff]
      after:w-6
      after:h-6
      after:rounded-full
      after:transition-all
      peer-checked:after:translate-x-6
    "
                    />
                  </label>
                </div>
              </div>

              {/* Share Toggle */}
              <div className="border rounded-xl p-4 flex justify-between items-center md:col-span-2">
                <span className="font-medium">Share Contact via WhatsApp</span>

                <label className="relative inline-flex items-center cursor-pointer">
                  <input
                    type="checkbox"
                    checked={contactForm.shareOnSave}
                    onChange={(e) =>
                      setContactForm({
                        ...contactForm,
                        shareOnSave: e.target.checked,
                      })
                    }
                    className="sr-only peer"
                  />

                  <div
                    className="
      w-14 h-8
      bg-gray-300
      rounded-full
      peer-checked:bg-[#007979]
      transition-all
      relative
      after:content-['']
      after:absolute
      after:top-1
      after:left-1
      after:w-6
      after:h-6
      after:bg-[#ffffff]
      after:rounded-full
      after:transition-all
      peer-checked:after:translate-x-6
    "
                  />
                </label>
              </div>
              {contactForm.meetingBooked && (
                <div className="md:col-span-2 border rounded-xl p-4 space-y-4 bg-[#ffffff]">
                  <h4 className="font-semibold text-black">Meeting Details</h4>

                  <input
                    placeholder="Meeting Title"
                    value={contactForm.meetingTitle || ""}
                    onChange={(e) =>
                      setContactForm({
                        ...contactForm,
                        meetingTitle: e.target.value,
                      })
                    }
                    className="w-full border rounded-xl p-3"
                  />

                  <textarea
                    placeholder="Meeting Description"
                    rows={3}
                    value={contactForm.meetingDescription || ""}
                    onChange={(e) =>
                      setContactForm({
                        ...contactForm,
                        meetingDescription: e.target.value,
                      })
                    }
                    className="w-full border rounded-xl p-3"
                  />

                  <div className="grid md:grid-cols-2 gap-4">
                    <input
                      type="date"
                      value={contactForm.meetingDate || ""}
                      onChange={(e) =>
                        setContactForm({
                          ...contactForm,
                          meetingDate: e.target.value,
                        })
                      }
                      className="border rounded-xl p-3"
                    />

                    <input
                      type="time"
                      value={contactForm.meetingTime || ""}
                      onChange={(e) =>
                        setContactForm({
                          ...contactForm,
                          meetingTime: e.target.value,
                        })
                      }
                      className="border rounded-xl p-3"
                    />
                  </div>
                </div>
              )}
            </div>
            {/* Action Buttons */}
            <div className="grid md:grid-cols-2 gap-4 mt-8">
              <button
                onClick={() => setShowPreview(true)}
                className="bg-[#007979] hover:bg-[#007979] text-[#ffffff] py-3 rounded-xl font-medium"
              >
                Preview
              </button>

              <button
                onClick={saveContact}
                className="bg-[#fe7f2d] hover:bg-[#fe7f2d] text-white py-3 rounded-xl font-medium"
              >
                Save Contact
              </button>
            </div>
          </div>
        </div>
      )}

      {showPreview && (
        <div className="fixed inset-0 z-[10000] bg-[#007979]/60 flex items-center justify-center p-4">
          <div className="bg-[#ffffff] rounded-3xl p-6 w-full max-w-md">
            <h3 className="text-xl font-bold mb-5">Contact Preview</h3>

            <div className="space-y-3">
              <p>
                <strong>Name:</strong> {contactForm.name}
              </p>

              <p>
                <strong>Designation:</strong> {contactForm.designation}
              </p>

              <p>
                <strong>Company:</strong> {contactForm.company}
              </p>

              <p>
                <strong>Phone:</strong> {contactForm.phone}
              </p>

              <p>
                <strong>Alt Phone:</strong> {contactForm.phone2}
              </p>

              <p>
                <strong>Email:</strong> {contactForm.email}
              </p>

              <p>
                <strong>Website:</strong> {contactForm.website}
              </p>

              <p>
                <strong>Address:</strong> {contactForm.address}
              </p>

              <p>
                <strong>Notes:</strong> {contactForm.notes}
              </p>

              <p>
                <strong>Meeting:</strong>{" "}
                {contactForm.meetingBooked && (
                  <>
                    <p>
                      <strong>Meeting Title:</strong> {contactForm.meetingTitle}
                    </p>

                    <p>
                      <strong>Meeting Date:</strong> {contactForm.meetingDate}
                    </p>

                    <p>
                      <strong>Meeting Time:</strong> {contactForm.meetingTime}
                    </p>

                    <p>
                      <strong>Description:</strong>{" "}
                      {contactForm.meetingDescription}
                    </p>
                  </>
                )}
              </p>
            </div>

            <button
              onClick={() => setShowPreview(false)}
              className="w-full mt-6 bg-[#007979] text-[#ffffff] py-3 rounded-xl"
            >
              Close Preview
            </button>
          </div>
        </div>
      )}
    </>
  );
}
{
  /* </div>

  
      <div className="flex gap-4 mt-10">
        <button
          onClick={() => setShowMeetingModal(false)}
          className="flex-1 py-3.5 rounded-2xl border border-[#007979]/30 text-black hover:bg-[#ffffff] font-medium transition-all"
        >
          Cancel
        </button>

        <button
          onClick={async () => {
            if (!meetingName || !meetingTitle || !meetingDate || !meetingTime) {
              alert("Please fill all required fields");
              return;
            }

            try {
              const res = await api.post("/public/meeting-request", {
                user_id: card.user_id,
                name: meetingName,
                title: meetingTitle,
                description: meetingDescription,
                date: meetingDate,
                time: meetingTime,
              });

              if (res.data.success) {
                alert(res.data.message);
                setMeetingName("");
                setMeetingTitle("");
                setMeetingDescription("");
                setMeetingDate("");
                setMeetingTime("");
                setShowMeetingModal(false);
              }
            } catch (error) {
              alert(error.response?.data?.message || "Something went wrong");
            }
          }}
          className="flex-1 bg-[#007979] hover:bg-[#007979] text-[#ffffff] py-3.5 rounded-2xl font-semibold shadow-lg transition-all active:scale-[0.985]"
        >
          Send Request
        </button>
      </div>
    </div>
  </div>
)} */
}
//     </>
//   );
// }

/* Helpers */
function SocialIcon({ url, icon, color = "bg-[#007979]", title }) {
  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      className={`w-12 h-12 rounded-full ${color} text-[#ffffff] flex items-center justify-center shadow-md hover:scale-110 transition-all duration-200`}
      title={title || url}
    >
      {icon}
    </a>
  );
}

/* SMALL COMPONENTS */
function Divider() {
  return <div className="h-px bg-gray-200 my-5" />;
}

function SectionTitle({ title }) {
  return (
    <div className="text-xs font-semibold text-black/70 tracking-wider uppercase">
      {title}
    </div>
  );
}
