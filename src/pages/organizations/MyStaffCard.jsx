import { useState, useEffect, useLayoutEffect } from "react";
import UserLayout from "../../components/layout/user/UserLayout";
import api from "../../api/axios";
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
  Calendar,
  Clock,
  FileText,
  Upload,
  UserPlus,
  Save,
  ScanLine,
  MapPin,
  MessageCircle,
} from "lucide-react";
import { QRCodeCanvas } from "qrcode.react";
import { useAuth } from "../../context/AuthContext";
import { useDropzone } from "react-dropzone";
import Tesseract from "tesseract.js";

export default function MyStaffCard() {
  const { brand } = useAuth();
  const [card, setCard] = useState(null);
  const [loading, setLoading] = useState(true);
  const [showQRModal, setShowQRModal] = useState(false);
  const [showMeetingModal, setShowMeetingModal] = useState(false);
  const [showThemePicker, setShowThemePicker] = useState(false);
  const [selectedTheme, setSelectedTheme] = useState("default");
  const [meetingName, setMeetingName] = useState("");
  const [meetingTitle, setMeetingTitle] = useState("");
  const [meetingDescription, setMeetingDescription] = useState("");
  const [meetingDate, setMeetingDate] = useState(
    new Date().toISOString().split("T")[0],
  );
  const [meetingTime, setMeetingTime] = useState("");
  const [meetings, setMeetings] = useState([]);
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
  const downloadVCF = () => {
    const vCard = `
BEGIN:VCARD
VERSION:3.0
FN:${contactForm.name}
ORG:${contactForm.company}
TITLE:${contactForm.designation}
TEL:${contactForm.phone}
EMAIL:${contactForm.email}
URL:${contactForm.website}
ADR:${contactForm.address}
END:VCARD
`;

    const blob = new Blob([vCard], {
      type: "text/vcard",
    });

    const url = URL.createObjectURL(blob);

    const a = document.createElement("a");

    a.href = url;
    a.download = `${contactForm.name}.vcf`;

    a.click();
  };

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
      pageBg: "linear-gradient(to bottom, #E8EDF2, #E8EDF2)",
    },
    theme1: {
      name: "Theme-1",
      pageBg: "url('/wallpapers/w1.png') center / cover no-repeat fixed",
    },
    theme2: {
      name: "Theme-2",
      pageBg: "url('/wallpapers/w2.png') center / cover no-repeat fixed",
    },
    theme3: {
      name: "Theme-3",
      pageBg: "url('/wallpapers/w2.png') center / cover no-repeat fixed",
    },
    theme4: {
      name: "Theme-4",
      pageBg: "url('/wallpapers/w2.png') center / cover no-repeat fixed",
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

  const currentTheme = themes[selectedTheme] || themes.default;

  useLayoutEffect(() => {
    const html = document.documentElement;
    const body = document.body;
    const root = document.getElementById("root");
    const main = document.querySelector("main.flex-1");

    [html, body, root, main].forEach((el) => {
      if (el) {
        el.style.background = currentTheme.pageBg;
        el.style.backgroundAttachment = "fixed";
        el.style.backgroundSize = "cover";
        el.style.backgroundPosition = "center";
        el.style.minHeight = "100vh";
      }
    });

    return () => {
      [html, body, root, main].forEach((el) => {
        if (el) {
          el.style.background = "";
          el.style.backgroundAttachment = "";
          el.style.backgroundSize = "";
          el.style.backgroundPosition = "";
        }
      });
    };
  }, [currentTheme.pageBg]);

  useEffect(() => {
    fetchCard();
  }, []);

  const fetchCard = async () => {
    try {
      setLoading(true);
      const res = await api.get("/orginazation-dashboard/my-staff-card");
      if (res.data.success) setCard(res.data.data);
    } catch (err) {
      console.log(err);
    } finally {
      setLoading(false);
    }
  };

  const fetchMeetings = async () => {
    try {
      const res = await api.get("/orginazation-dashboard/my-meetings");
      if (res.data.success) setMeetings(res.data.data);
    } catch (err) {
      console.log("Error fetching meetings:", err);
    }
  };

  useEffect(() => {
    if (card) fetchMeetings();
  }, [card]);

  const cardURL = window.location.href;

  const formatPhone = (phone) => {
    if (!phone) return "";
    const cleaned = phone.replace(/\D/g, "");
    if (cleaned.length === 10)
      return `+91 ${cleaned.slice(0, 5)} ${cleaned.slice(5)}`;
    return phone;
  };

  const getWhatsAppLink = (val) => {
    if (!val) return "#";
    const digits = val.replace(/\D/g, "");
    return `https://wa.me/${digits}`;
  };

  const orgLogo = brand?.logo_url || null;

  if (loading)
    return <div className="text-center py-20">Loading your card...</div>;
  if (!card) return <div className="text-center py-20">No card found</div>;

  const getPhoneLink = (phone) => {
    if (!phone) return "#";

    // remove spaces/symbols
    const cleaned = phone.replace(/\D/g, "");

    // WhatsApp link
    return `https://wa.me/${cleaned}`;
  };

  const formatPhoneDisplay = (phone) => {
    if (!phone) return "";

    const cleaned = phone.replace(/\D/g, "");

    // Indian number formatting
    if (cleaned.length === 10) {
      return `+91 ${cleaned}`;
    }

    if (cleaned.length === 12 && cleaned.startsWith("91")) {
      return `+${cleaned}`;
    }

    return phone;
  };

  const getAllPhones = () => {
    const phones = [];

    if (card.phone) phones.push(card.phone);
    if (card.alternate_phone) phones.push(card.alternate_phone);

    // Parse additional_phones - it may be a JSON string from the API
    let extraPhones =
      card.additional_phones || card.extra_phones || card.phones || [];
    if (typeof extraPhones === "string") {
      try {
        extraPhones = JSON.parse(extraPhones);
      } catch (e) {
        extraPhones = [];
      }
    }

    if (Array.isArray(extraPhones)) {
      extraPhones.forEach((phone) => {
        if (typeof phone === "string" && phone.trim()) phones.push(phone);
        if (typeof phone === "object" && phone?.phone) phones.push(phone.phone);
      });
    }

    return [...new Set(phones.filter(Boolean))];
  };

  const getLocationText = () => {
    const parts = [
      card.address,
      card.city,
      card.state,
      card.country,
      card.pincode,
    ].filter(Boolean);

    return parts.join(", ");
  };

  const getServiceText = (service) => {
    if (typeof service === "string") return service.trim();
    return (
      service?.service_name ||
      service?.name ||
      service?.title ||
      service?.heading ||
      ""
    ).trim();
  };

  const getGroupedServices = () => {
    const services = card.services || [];
    const groups = [];

    services.forEach((service) => {
      // Handle API format: service_details is a JSON string
      if (service?.service_details) {
        let parsed;
        try {
          parsed =
            typeof service.service_details === "string"
              ? JSON.parse(service.service_details)
              : service.service_details;
        } catch (e) {
          return;
        }
        if (
          parsed &&
          (parsed.heading || (parsed.items && parsed.items.length > 0))
        ) {
          groups.push({
            heading: parsed.heading || "",
            items: parsed.items || [],
          });
        }
        return;
      }

      // Handle already-parsed grouped format
      if (service && typeof service === "object" && "items" in service) {
        if (service.heading || (service.items && service.items.length > 0)) {
          groups.push({
            heading: service.heading || "",
            items: service.items || [],
          });
        }
        return;
      }

      // Legacy format: flat array - try to detect headings
      const item = getServiceText(service);
      if (!item) return;
      groups.push({ heading: "", items: [item] });
    });

    return groups;
  };

  const allPhones = getAllPhones();
  const locationText = getLocationText();
  const serviceGroups = getGroupedServices();

  return (
    <UserLayout>
      <div className="min-h-screen px-3 sm:px-4 py-6 sm:py-10">
        {/* Card – exact width & rounded style */}
        <div className="flex justify-center">
          <div className="w-full max-w-[540px] mx-auto bg-white rounded-3xl shadow-2xl overflow-hidden border border-[#E8EDF2]">
            {/* Cover + Profile Photo + Logo */}
            <div className="relative">
              <div className="relative h-48 sm:h-56">
                {card.cover_image_url ? (
                  <img
                    src={card.cover_image_url}
                    alt="Cover"
                    className="absolute inset-0 w-full h-full object-cover"
                  />
                ) : (
                  <div className="absolute inset-0 bg-gradient-to-br from-[#007979] to-[#007979]" />
                )}

                {/* Brand/Org Logo top-left */}
                {/* <div className="absolute top-5 left-5 z-10">
                {orgLogo ? (
                  <img src={orgLogo} alt="Logo" className="h-10 w-auto drop-shadow-lg" />
                ) : (
                  <div className="text-[#E8EDF2] font-bold text-xl drop-shadow">CAREER MENTORZ</div>
                )}
              </div> */}

                {/* Profile photo overlapping */}
                <div className="absolute -bottom-16 right-1/2 -translate-x-1/2 z-20">
                  <div className="w-28 h-28 sm:w-32 sm:h-32 rounded-full border-4 border-[#E8EDF2] shadow-xl overflow-hidden bg-[#E8EDF2]">
                    {card.profile_image_url ? (
                      <img
                        src={card.profile_image_url}
                        alt="Profile"
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <div className="flex items-center justify-center h-full text-[#007979]/50">
                        Photo
                      </div>
                    )}
                  </div>
                </div>

                {/* QR button */}
              </div>

              {/* Tagline */}
            </div>

            {/* Content */}
            <div className="px-5 sm:px-6 pt-16 sm:pt-20 pb-4 space-y-7 text-black">
              {/* Name + Designation + Bio */}
              {/* <div className="text-center">
              <h2 className="text-2xl font-bold text-black">{card.name || "Vrishab V"}</h2>
              <p className="text-base font-semibold text-black mt-1">
                {card.designation || "CEO/Founder"}
              </p>
                <p className="text-lg text-black/80 mt-4 leading-relaxed px-2">
                {card.bio || card.description ||
                    "Visionary entrepreneur with 30+ years of expertise across Customer Experience, Career Solutions, Hospitality and Wellness. Driven by customer excellence and people-centric leadership."}
                </p>
              
            </div> */}
              <div className="text-left">
                {/* <div className="flex items-center justify-between gap-3">
              <div>
                <h1 className="text-3xl sm:text-4xl font-extrabold text-black tracking-tight">
                <p className="text-lg text-black/80 mt-4 leading-relaxed px-2">
                  {card.bio ||
                    card.description ||
                    "Visionary entrepreneur with 30+ years of expertise across Customer Experience, Career Solutions, Hospitality and Wellness. Driven by customer excellence and people-centric leadership."}
                </p>
              </div>
                <p className="text-lg text-black/80 mt-4 leading-relaxed px-2">
                  {card.bio ||
                    card.description ||
                    "Visionary entrepreneur with 30+ years of expertise across Customer Experience, Career Solutions, Hospitality and Wellness. Driven by customer excellence and people-centric leadership."}
                </p>
              </div>
  ++++++++ REPLACE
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
            </div> */}
                <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3">
                  <div className="min-w-0">
                    <h1 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-black tracking-tight break-words">
                      {card.name || "Your Name"}
                    </h1>

                    <p className="text-xl sm:text-2xl md:text-2xl font-bold text-black mt-2 break-words leading-snug">
                      {card.designation || "CEO"}
                    </p>
                  </div>

                  {orgLogo && (
                    <div className="flex-shrink-0 hidden sm:block">
                      <img
                        src={orgLogo}
                        alt="Organization Logo"
                        className="h-14 md:h-16 w-32 md:w-40 object-contain drop-shadow-md"
                      />
                    </div>
                  )}
                </div>
                <p className="text-lg text-black/80 mt-4 leading-relaxed px-2">
                  {card.bio ||
                    card.description ||
                    "Visionary entrepreneur with 30+ years of expertise across Customer Experience, Career Solutions, Hospitality and Wellness. Driven by customer excellence and people-centric leadership."}
                </p>
              </div>
              {/* Contact – circular orange icons + text below */}

              {/* CONTACT – phones in one row, email + website in column below */}
              <div className="space-y-5 border-t border-[#E8EDF2] pt-6">
                {allPhones.length > 0 && (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    {allPhones.map((phone, index) => (
                      <a
                        key={index}
                        href={`tel:${formatPhoneDisplay(phone).replace(/\D/g, "")}`}
                        className="flex items-center gap-4 text-black hover:text-black transition-colors text-base font-medium min-w-0"
                      >
                        <Phone size={20} className="text-black flex-shrink-0" />
                        <span className="truncate">
                          {formatPhoneDisplay(phone)}
                        </span>
                      </a>
                    ))}
                  </div>
                )}

                {card.email && (
                  <a
                    href={`mailto:${card.email}`}
                    className="flex items-center gap-4 text-black hover:text-black transition-colors text-base font-medium break-all"
                  >
                    <Mail size={20} className="text-black flex-shrink-0" />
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
                    className="flex items-center gap-4 text-black hover:text-black transition-colors text-base font-medium break-all"
                  >
                    <Globe size={20} className="text-black flex-shrink-0" />
                    <span>{card.website}</span>
                  </a>
                )}

                {/* {locationText && (
    <div className="flex items-start gap-4 text-black text-base font-medium leading-7">
      <MapPin size={22} className="text-black flex-shrink-0 mt-1" />
      <span className="whitespace-pre-line">{locationText}</span>
    </div>
  )} */}
                {/* Address */}
                {locationText && (
                  <div className="mt-6">
                    <h3 className="text-xs font-semibold tracking-wider text-gray-500 uppercase mb-4">
                      ADDRESS
                    </h3>

                    <div className="flex items-start gap-3">
                      <MapPin
                        size={22}
                        className="text-black mt-1 flex-shrink-0"
                      />

                      <p className="text-black text-base leading-8 font-medium whitespace-pre-line">
                        {locationText}
                      </p>
                    </div>
                  </div>
                )}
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
                    {card.linkedin && (
                      <SocialIcon
                        url={card.linkedin}
                        icon={<Linkedin size={20} />}
                        color="bg-[#0a66c2]"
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
                    {/* <SocialIcon
                  url={getWhatsAppLink(card.whatsapp || card.phone)}
                  icon={<MessageCircle size={20} />}
                  color="bg-[#25D366]"
                  title="WhatsApp"
                /> */}
                    {/* Custom WhatsApp Icon using your png */}
                    <a
                      href={getWhatsAppLink(card.whatsapp || card.phone)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-11 h-11 rounded-full bg-[#25D366] flex items-center justify-center shadow-md hover:scale-110 transition-transform duration-200 overflow-hidden"
                      title="WhatsApp"
                    >
                      <img
                        src="/assets/whatsapp.png"
                        alt="WhatsApp"
                        className="w-60 h-60 object-contain"
                      />
                    </a>
                    <button
                      onClick={() => setShowQRModal(true)}
                      className="w-12 h-12 rounded-full bg-[#007979] text-[#E8EDF2] flex items-center justify-center hover:bg-[#007979] transition-all shadow-md"
                    >
                      <QrCode size={20} />
                    </button>
                  </>
                )}
              </div>
              <div className="pt-6">
                <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                  <button
                    onClick={() => setShowMeetingModal(true)}
                    className="w-full sm:w-auto flex-1 flex items-center justify-center gap-2 bg-black hover:bg-black/90 text-white py-3.5 px-8 rounded-xl font-semibold shadow-lg transition-all active:scale-95 min-w-[180px] text-base"
                  >
                    Book Meeting
                  </button>

                  <button
                    onClick={() => {
                      alert("Add to Contacts functionality would go here");
                    }}
                    className="w-full sm:w-auto flex-1 px-8 py-3.5 bg-[#007979] hover:bg-[#007979] text-[#E8EDF2] font-medium rounded-xl shadow transition-all active:scale-95 min-w-[180px] text-base"
                  >
                    Add to Contacts
                  </button>
                  {/* <button
  onClick={() => setShowContactModal(true)}
  className="w-full sm:w-auto flex-1 px-8 py-3.5 bg-[#fe7f2d] hover:bg-[#e86f22] text-white font-medium rounded-xl shadow transition-all"
>
  Add to Contacts
</button> */}
                </div>
              </div>
              {/* Buttons – exact colors & style */}
              {/* <div className="pt-6">
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              

              <button
                onClick={() => {
                  alert("Add to Contacts functionality would go here");
                }}
                className="w-full sm:w-auto flex-1 px-8 py-3.5 bg-[#007979] hover:bg-[#007979] text-[#E8EDF2] font-medium rounded-xl shadow transition-all active:scale-95 min-w-[180px] text-base"
              >
                Add to Contacts
              </button>
            </div>
          </div> */}
              {/* COMPANY */}
              {/* {(card.company_name || card.company_email || card.company_phone) && (
              <div className="pt-6 border-t border-[#E8EDF2]">
                <h3 className="text-sm uppercase tracking-wider font-semibold text-gray-600 mb-3">COMPANY</h3>
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm">
                  {card.company_name && <span className="font-bold text-black">{card.company_name}</span>}
                  {card.company_email && <span className="text-black break-all">{card.company_email}</span>}
                  {card.company_phone && (
                    <span className="flex items-center gap-2 text-black">
                      <Phone size={16} className="text-black" />
                      {formatPhone(card.company_phone)}
                    </span>
                  )}
                </div>
              </div>
            )} */}
              {/* {(card.company_name || card.company_email || card.company_phone || card.company_address) && (
                        <div className="pt-6 border-t border-[#E8EDF2]">
                          <h3 className="text-sm uppercase tracking-wider font-semibold text-gray-600 mb-4">COMPANY</h3>
            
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
            
                            <a
                              href="tel:+919429690478"
                              className="flex items-center gap-3 text-black hover:text-black transition-colors font-medium sm:text-right"
                            >
                              <Phone size={20} className="text-black flex-shrink-0" />
                              <span>+91 94296 90478</span>
                            </a>
                          </div>
            
                          {card.company_phone && (
                            <div className="mt-3">
                              <a
                                href={getPhoneLink(card.company_phone)}
                                className="flex items-center gap-3 text-black hover:text-black transition-colors font-medium"
                              >
                                <Phone size={20} className="text-black flex-shrink-0" />
                                <span>{formatPhoneDisplay(card.company_phone)}</span>
                              </a>
                            </div>
                          )}
                          <div className="flex justify-center sm:justify-start">
      <button
        onClick={() => {
          alert("Add to Contacts functionality would go here");
        }}
        className="w-full sm:w-auto px-10 py-3.5 bg-[#007979] hover:bg-[#007979] text-[#E8EDF2] font-medium rounded-xl shadow transition-all active:scale-95 text-base"
      >
        Add to Contacts
      </button>
    </div>
                        </div>
                      )} */}
              {/*                       
                      {(card.company_name || card.company_email || card.company_phone || card.company_address) && (
  <div className="pt-6 border-t border-[#E8EDF2]">
    <h3 className="text-sm uppercase tracking-wider font-semibold text-gray-600 mb-3">
      COMPANY
    </h3>


    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-5">
      {card.company_name && (
        <p className="font-bold text-xl text-black">
          {card.company_name}
        </p>
      )}


      <button
        onClick={() => {
    
          alert("Add to Contacts functionality would go here");
        }}
        className="w-full sm:w-auto px-6 py-2.5 bg-[#007979] hover:bg-[#007979] text-[#E8EDF2] font-medium text-sm rounded-lg shadow-md transition-all active:scale-95 whitespace-nowrap"
      >
        Add to Contacts
      </button>
    </div>

    {card.company_address && (
      <p className="text-base text-black leading-relaxed mb-5 whitespace-pre-line">
        {card.company_address}
      </p>
    )}


    <div className="flex flex-col sm:flex-row sm:items-center gap-5 md:gap-8 text-base">
      {card.company_email && (
        <a
          href={`mailto:${card.company_email}`}
          className="flex items-center gap-2.5 text-black hover:text-black transition-colors font-medium break-all"
        >
          <Mail size={20} className="text-black flex-shrink-0" />
          <span>{card.company_email}</span>
        </a>
      )}

      <a
        href="tel:+919429690478"
        className="flex items-center gap-2.5 text-black hover:text-black transition-colors font-medium"
      >
        <Phone size={20} className="text-black flex-shrink-0" />
        <span>+91 94296 90478</span>
      </a>
    </div>

   
    {card.company_phone && card.company_phone !== "+919429690478" && (
      <div className="mt-3">
        <a
          href={getPhoneLink(card.company_phone)}
          className="flex items-center gap-2.5 text-black hover:text-black transition-colors font-medium"
        >
          <Phone size={20} className="text-black flex-shrink-0" />
          <span>{formatPhoneDisplay(card.company_phone)}</span>
        </a>
      </div>
    )}
  </div>
)} */}
              {(card.company_name ||
                card.company_email ||
                card.company_phone ||
                card.company_address) && (
                <div className="pt-6 border-t border-[#E8EDF2]">
                  <h3 className="text-sm uppercase tracking-wider font-semibold text-gray-600">
                    COMPANY
                  </h3>

                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-5">
                    {card.company_name && (
                      <p className="font-bold text-xl text-black">
                        {card.company_name}
                      </p>
                    )}

                    {/* Add to Contacts button */}
                    {/* <button
        onClick={() => {
          // ← Put your real vCard / contact-save logic here
          alert("Add to Contacts functionality would go here");
        }}
        className="w-full sm:w-auto px-6 py-2.5 bg-[#007979] hover:bg-[#007979] text-[#E8EDF2] font-medium text-sm rounded-lg shadow-md transition-all active:scale-95 whitespace-nowrap"
      >
        Add to Contacts
      </button> */}
                  </div>

                  {card.company_address && (
                    <p className="text-base text-black leading-relaxed mb-4 whitespace-pre-line">
                      {card.company_address}
                    </p>
                  )}

                  {/* Email + Phone row */}
                  {/* <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-5 text-base mb-5">
      {card.company_email && (
        <a
          href={`mailto:${card.company_email}`}
          className="flex items-center gap-3 text-black hover:text-black transition-colors font-medium break-all"
        >
          <Mail size={20} className="text-black flex-shrink-0" />
          <span>{card.company_email}</span>
        </a>
      )}

      <a
        href="tel:+919429690478"
        className="flex items-center gap-3 text-black hover:text-black transition-colors font-medium sm:text-right"
      >
        <Phone size={20} className="text-black flex-shrink-0" />
        <span>+91 94296 90478</span>
      </a>
    </div> */}
                  {/* Company Contact Details */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mt-4">
                    {/* Email */}
                    {card.company_email && (
                      <a
                        href={`mailto:${card.company_email}`}
                        className="flex items-start gap-3 text-black font-medium"
                      >
                        <Mail
                          size={20}
                          className="text-black flex-shrink-0 mt-1"
                        />
                        <span className="break-all leading-6">
                          {card.company_email}
                        </span>
                      </a>
                    )}

                    {/* Office Phone */}
                    <a
                      href="tel:+919429690478"
                      className="flex items-start gap-3 text-black font-medium"
                    >
                      <Phone
                        size={20}
                        className="text-black flex-shrink-0 mt-1"
                      />
                      <span>+91 94296 90478</span>
                    </a>

                    {/* Alternate Phone */}
                    {card.company_phone && (
                      <a
                        href={getPhoneLink(card.company_phone)}
                        className="flex items-start gap-3 text-black font-medium"
                      >
                        <Phone
                          size={20}
                          className="text-black flex-shrink-0 mt-1"
                        />
                        <span>{formatPhoneDisplay(card.company_phone)}</span>
                      </a>
                    )}
                  </div>

                  {/* Extra phone if you have separate company_phone field */}
                  {/* {card.company_phone && card.company_phone !== "+919429690478" && (
      <div className="mb-6">
        <a
          href={getPhoneLink(card.company_phone)}
          className="flex items-center gap-3 text-black hover:text-black transition-colors font-medium"
        >
          <Phone size={20} className="text-black flex-shrink-0" />
          <span>{formatPhoneDisplay(card.company_phone)}</span>
        </a>
      </div>
    )} */}
                </div>
              )}
              {/* SERVICES – exact match to screenshot */}
              {/* {card.services?.length > 0 && (
              <div className="pt-6 border-t border-[#E8EDF2]">
                <h3 className="text-sm uppercase tracking-wider font-semibold text-gray-600 mb-4">SERVICES</h3>
                <div className="space-y-5">
                  {(() => {
                    const groups = [];
                    let current = { heading: null, items: [] };

                    card.services.forEach((s) => {
                      const item = s?.service_name?.trim() || s?.trim() || "";
                      if (!item) return;

                      const isHeading =
                        item === item.toUpperCase() ||
                        item.includes("(") ||
                        item.includes(")") ||
                        item.includes("Program") ||
                        item.includes("Opportunities");

                      if (isHeading) {
                        if (current.heading || current.items.length) groups.push(current);
                        current = { heading: item, items: [] };
                      } else {
                        current.items.push(item);
                      }
                    });
                    if (current.heading || current.items.length) groups.push(current);

                    return groups.map((g, idx) => (
                      <div key={idx} className="space-y-2">
                        {g.heading && (
                          <h4 className="font-bold text-base uppercase text-black">
                            {g.heading}
                          </h4>
                        )}
                        {g.items.length > 0 && (
                          <div className="space-y-1.5 pl-2">
                            {g.items.map((item, i) => (
                              <div key={i} className="flex items-start gap-2.5">
                                <span className="text-black text-xl leading-none mt-0.5">•</span>
                                <span className="flex-1">{item}</span>
                              </div>
                            ))}
                          </div>
                        )}
                      </div>
                    ));
                  })()}
                </div>
              </div>
            )} */}
              {/* SERVICES – improved grouping logic */}
              {serviceGroups.length > 0 && (
                <div className="pt-6 border-t border-[#E8EDF2] text-black">
                  <h3 className="text-sm uppercase tracking-wider font-semibold text-black/60 mb-4">
                    SERVICES
                  </h3>

                  <div className="space-y-6">
                    {serviceGroups.map((group, idx) => (
                      <div key={idx} className="space-y-2">
                        {group.heading && (
                          <h4 className="font-bold text-lg uppercase text-black">
                            {group.heading}
                          </h4>
                        )}

                        {group.items.length > 0 && (
                          <ul className="space-y-2 pl-1">
                            {group.items.map((text, i) => (
                              <li
                                key={i}
                                className="flex items-start gap-2.5 text-black"
                              >
                                <span className="text-black text-xl leading-none mt-0.5">
                                  •
                                </span>
                                <span className="flex-1 leading-relaxed">
                                  {text}
                                </span>
                              </li>
                            ))}
                          </ul>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              )}
              {/* COMMUNITY */}
              {card.community_images?.length > 0 && (
                <div className="pt-6 border-t border-[#E8EDF2]">
                  <h3 className="text-sm uppercase tracking-wider font-semibold text-gray-600 mb-4">
                    COMMUNITY
                  </h3>
                  <div className="flex flex-wrap gap-5 justify-center">
                    {card.community_images.map((img, i) => (
                      <div key={i} className="text-center">
                        <div className="w-16 h-16 rounded-full overflow-hidden border-2 border-[#E8EDF2] shadow-sm bg-[#E8EDF2]">
                          <img
                            src={img.url}
                            alt={img.name}
                            className="w-full h-full object-cover"
                          />
                        </div>
                        <div className="text-xs mt-2 text-black/80 truncate w-16 mx-auto">
                          {img.name || "Image"}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
              {/* BROCHURES – orange tags */}
              {card.brochures?.length > 0 && (
                <div className="pt-6 border-t border-[#E8EDF2]">
                  <h3 className="text-sm uppercase tracking-wider font-semibold text-gray-600 mb-4">
                    BROCHURES
                  </h3>
                  <div className="flex flex-wrap gap-4">
                    {card.brochures.map((b, i) => (
                      <a
                        key={i}
                        href={b.url}
                        target="_blank"
                        className="inline-flex items-center gap-2 px-5 py-2 bg-[#E8EDF2] hover:bg-[#E8EDF2] text-black rounded-full text-sm font-medium border border-[#E8EDF2] transition shadow-sm"
                      >
                        <FileText size={16} />
                        {b.name || `Brochure ${i + 1}`}
                      </a>
                    ))}
                  </div>
                </div>
              )}
              {/* SOCIAL ICONS – colorful circles */}
              {Object.values(card.socials || {}).some(Boolean) && (
                <div className="pt-6 border-t border-[#E8EDF2] flex justify-center gap-5 flex-wrap">
                  {card.socials?.linkedin && (
                    <SocialIcon
                      url={card.socials.linkedin}
                      icon={<Linkedin size={20} />}
                      color="bg-[#0A66C2]"
                    />
                  )}
                  {card.socials?.instagram && (
                    <SocialIcon
                      url={card.socials.instagram}
                      icon={<Instagram size={20} />}
                      color="bg-[#E1306C]"
                    />
                  )}
                  {card.socials?.facebook && (
                    <SocialIcon
                      url={card.socials.facebook}
                      icon={<Facebook size={20} />}
                      color="bg-[#1877F2]"
                    />
                  )}
                  {card.socials?.youtube && (
                    <SocialIcon
                      url={card.socials.youtube}
                      icon={<Youtube size={20} />}
                      color="bg-[#FF0000]"
                    />
                  )}
                  {card.socials?.whatsapp && (
                    <SocialIcon
                      url={getWhatsAppLink(card.socials.whatsapp)}
                      icon={<MessageCircle size={20} />}
                      color="bg-[#25D366]"
                    />
                  )}
                </div>
              )}
            </div>

            {/* Footer */}
            {/* <div className="pt-6 pb-8 border-t border-[#E8EDF2] bg-[#E8EDF2]">
            <div className="flex items-center justify-center gap-3 text-sm text-[#007979]/80">
              <span>Powered by</span>
              <img src="/assets/logo.png" alt="ONE DESK" className="h-8 w-auto object-contain" />
            </div>
          </div> */}
            <div className="pt-6 pb-8 border-t border-[#E8EDF2]">
              <div className="flex flex-col sm:flex-row items-center justify-between gap-4 px-5 sm:px-6 text-sm text-black">
                <div className="flex-shrink-0">
                  {orgLogo ? (
                    <img
                      src={orgLogo}
                      alt="Organization Logo"
                      className="h-10 sm:h-12 w-auto object-contain"
                    />
                  ) : (
                    <div className="h-10 w-10 rounded bg-[#007979] flex items-center justify-center text-white font-bold text-xl shadow-sm">
                      OD
                    </div>
                  )}
                </div>

                <div className="flex flex-col sm:flex-row items-center gap-2 flex-wrap justify-center sm:justify-end">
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

        {/* QR Modal - unchanged */}
        {/* {showQRModal && (
          <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-[9999] p-4">
           <div className="bg-[#E8EDF2] rounded-3xl shadow-2xl max-w-[480px] w-full overflow-hidden border border-[#E8EDF2] relative">
            <div className="relative h-48">
              {card.cover_image_url ? (
                <img
                  src={card.cover_image_url}
                  alt="Cover"
                  className="absolute inset-0 w-full h-full object-cover"
                />
              ) : (
                <div className="absolute inset-0 bg-gradient-to-br from-[#E8EDF2] to-[#E8EDF2]" />
              )}

              <div className="absolute top-4 left-4 z-10">
                {orgLogo ? (
                  <img
                    src={orgLogo}
                    alt="Organization Logo"
                    className="w-18 h-16 object-contain drop-shadow-md rounded-full p-1"
                  />
                ) : (
                  <div className="w-12 h-12 rounded-full bg-[#007979] flex items-center justify-center text-[#E8EDF2] font-bold text-2xl shadow-lg">
                    OD
                  </div>
                )}
              </div>

              <div className="absolute -bottom-12 left-1/2 -translate-x-1/2 z-10">
                <div className="w-24 h-24 rounded-full border-4 border-[#E8EDF2] shadow-xl overflow-hidden bg-[#E8EDF2]">
                  {card.profile_image_url ? (
                    <img
                      src={card.profile_image_url}
                      alt="Profile"
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="flex items-center justify-center h-full text-xs text-[#007979]/50 bg-gradient-to-t from-black/20 to-transparent">
                      Profile
                    </div>
                  )}
                </div>
              </div>
            </div>

            <div className="pt-16 px-6 pb-8 text-center space-y-6">
              <div>
                <h3 className="font-bold text-xl text-[#007979]">
                  {card.name || "Your Name"}
                </h3>
                <p className="text-sm text-[#007979]/80 mt-1">
                  {card.designation || "Your Designation"}
                </p>
              </div>

              <div className="bg-[#E8EDF2] p-6 rounded-2xl shadow-inner mx-auto max-w-[340px]">
                <QRCodeCanvas
                  value={cardURL}
                  size={300}
                  bgColor="#E8EDF2"
                  fgColor="#007979"
                  level="H"
                  includeMargin={true}
                />
              </div>

              <div className="px-6 py-4 border-t border-[#E8EDF2] bg-[#E8EDF2]">
                <div className="flex items-center justify-between flex-wrap gap-4">
                  {orgLogo ? (
                    <img src={orgLogo} alt="Organization Logo" className="h-10 object-contain" />
                  ) : (
                    <div className="h-8 w-8 rounded bg-[#007979] flex items-center justify-center text-[#E8EDF2] font-bold text-lg">
                      OD
                    </div>
                  )}

                  <div className="flex items-center gap-3">
                    <span className="text-sm text-[#007979]/80">Powered by</span>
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
              className="absolute top-4 right-4 text-[#007979]/80 hover:text-[#007979]/80 transition-colors"
            >
              <X size={24} />
            </button>
          </div>
          </div>
        )} */}
        {showQRModal && (
          <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-[9999] p-4">
            <div className="bg-[#E8EDF2] rounded-3xl shadow-2xl max-w-[380px] sm:max-w-[420px] w-full overflow-hidden border border-[#E8EDF2] relative">
              <div className="relative">
                <div className="relative h-40 sm:h-44">
                  {card.cover_image_url ? (
                    <img
                      src={card.cover_image_url}
                      alt="Cover"
                      className="absolute inset-0 w-full h-full object-cover"
                    />
                  ) : (
                    <div className="absolute inset-0 bg-gradient-to-br from-[#E8EDF2] via-[#E8EDF2] to-[#E8EDF2]" />
                  )}

                  {card.tagline || card.company_tagline ? (
                    <div className="absolute bottom-4 left-0 right-0 text-center px-5">
                      <p className="text-[#E8EDF2] text-xs sm:text-sm font-medium drop-shadow-md">
                        {card.tagline || card.company_tagline}
                      </p>
                    </div>
                  ) : null}
                </div>

                <div className="absolute -bottom-11 left-1/2 -translate-x-1/2 z-10">
                  <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-full border-4 border-[#E8EDF2] shadow-xl overflow-hidden bg-[#E8EDF2]">
                    {card.profile_image_url ? (
                      <img
                        src={card.profile_image_url}
                        alt="Profile"
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <div className="flex items-center justify-center h-full bg-[#E8EDF2] text-[#007979]/50 text-xs">
                        Profile
                      </div>
                    )}
                  </div>
                </div>
              </div>

              <div className="pt-10 px-5 pb-3 text-center space-y-4">
                <div className="mt-1">
                  <h3 className="font-bold text-xl sm:text-2xl text-[#007979]">
                    {card.name || "Your Name"}
                  </h3>
                  <p className="text-sm sm:text-base text-[#007979] mt-1">
                    {card.designation || "Your Designation"}
                  </p>
                </div>

                {/* <div className="bg-[#E8EDF2] p-4 sm:p-5 rounded-2xl shadow-inner mx-auto max-w-[260px] sm:max-w-[260px]">  
          <QRCodeCanvas
            value={cardURL}
            size={240}               
            bgColor="#E8EDF2"
            fgColor="#007979"
            level="H"
            includeMargin={true}
          />
        </div> */}
                {/* === Embossed QR Code Section === */}
                <div className="relative mx-auto max-w-[260px] sm:max-w-[280px]">
                  {/* Outer soft glow / highlight */}
                  <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-[#E8EDF2]/80 via-[#E8EDF2] to-[#E8EDF2]/60 shadow-[0_8px_25px_-5px_rgba(0,0,0,0.15),inset_0_2px_6px_rgba(255,255,255,0.9)]" />

                  {/* Main embossed container */}
                  <div className="relative bg-gradient-to-b from-[#E8EDF2] to-[#E8EDF2] p-5 sm:p-6 rounded-2xl shadow-[inset_0_3px_8px_rgba(0,0,0,0.12),0_10px_25px_-5px_rgba(0,0,0,0.18),inset_0_-3px_6px_rgba(255,255,255,0.7)] border border-[#E8EDF2]/70 overflow-hidden">
                    {/* Subtle inner bevel/highlight */}
                    <div className="absolute inset-2 rounded-xl bg-gradient-to-br from-[#E8EDF2]/10 via-transparent to-transparent/30 pointer-events-none" />

                    <QRCodeCanvas
                      value={cardURL}
                      size={240}
                      bgColor="#E8EDF2"
                      fgColor="#007979"
                      level="H"
                      includeMargin={true}
                    />
                  </div>
                </div>

                <div className="px-1 py-3 border-t border-[#E8EDF2] bg-[#E8EDF2]">
                  <div className="flex items-center justify-between flex-wrap gap-4">
                    {orgLogo ? (
                      <img
                        src={orgLogo}
                        alt="Organization Logo"
                        className="h-10 object-contain"
                      />
                    ) : (
                      <div className="h-8 w-8 rounded bg-[#007979] flex items-center justify-center text-[#E8EDF2] font-bold text-lg">
                        OD
                      </div>
                    )}

                    <div className="flex flex-col sm:flex-row items-center gap-1 sm:gap-2 text-center">
                      <span className="text-xs text-black">Powered by</span>

                      <h3 className="font-extrabold text-lg sm:text-xl tracking-tight">
                        <span className="text-[#007979]">MI</span>
                        <span className="text-[#fe7f2d]"> PROFILE</span>
                        <span className="text-[#007979]">.IN</span>
                      </h3>
                    </div>
                  </div>
                </div>
              </div>

              <button
                onClick={() => setShowQRModal(false)}
                className="absolute top-3 right-3 text-[#E8EDF2] hover:text-[#E8EDF2] bg-black/50 hover:bg-black/70 rounded-full p-1.5 transition-colors z-20"
              >
                <X size={20} />
              </button>
            </div>
          </div>
        )}
        {/* Floating Theme Picker Button */}
        <button
          onClick={() => setShowThemePicker(true)}
          className="fixed bottom-6 right-6 z-40 w-14 h-14 rounded-full bg-[#E8EDF2]/90 backdrop-blur-lg shadow-2xl flex items-center justify-center hover:scale-110 active:scale-95 transition-all border border-[#E8EDF2]/50"
          title="Change Background Theme"
        >
          <Palette size={24} className="text-[#007979]" />
        </button>

        {/* Theme Picker Modal */}
        {showThemePicker && (
          <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4">
            <div className="bg-[#E8EDF2]/95 backdrop-blur-xl rounded-3xl shadow-2xl max-w-sm w-full p-6 border border-[#E8EDF2]/50">
              <div className="flex justify-between items-center mb-6">
                <h3 className="text-xl font-bold text-[#007979]">
                  Choose Background
                </h3>
                <button onClick={() => setShowThemePicker(false)}>
                  <X
                    size={24}
                    className="text-[#007979]/80 hover:text-[#007979]"
                  />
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
                        ? "border-4 border-orange-500 scale-110 shadow-2xl"
                        : "border-[#E8EDF2] hover:border-[#007979]/30"
                    }`}
                    style={{ background: th.pageBg }}
                  >
                    <div className="absolute inset-0 flex items-center justify-center bg-black/30">
                      <span className="text-[#E8EDF2] text-xs font-medium drop-shadow-lg text-center px-1">
                        {th.name}
                      </span>
                    </div>
                    {selectedTheme === key && (
                      <div className="absolute inset-0 flex items-center justify-center">
                        <div className="bg-[#E8EDF2]/80 rounded-full p-2">
                          <svg
                            className="w-6 h-6 text-green-600"
                            fill="currentColor"
                            viewBox="0 0 20 20"
                          >
                            <path
                              fillRule="evenodd"
                              d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                              clipRule="evenodd"
                            />
                          </svg>
                        </div>
                      </div>
                    )}
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* ====================== MY MEETINGS SECTION ====================== */}
        {meetings.length > 0 && (
          <div className="w-full max-w-[540px] mx-auto mt-8 sm:mt-10">
            <div className="bg-white rounded-3xl shadow-2xl overflow-hidden border border-[#E8EDF2]">
              <div className="px-4 sm:px-6 py-5 border-b border-[#E8EDF2]">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-[#E8EDF2] flex items-center justify-center flex-shrink-0">
                    <Calendar size={20} className="text-black" />
                  </div>
                  <div className="min-w-0">
                    <h3 className="text-lg font-bold text-black">
                      My Meetings
                    </h3>
                    <p className="text-xs text-gray-600">
                      Your upcoming scheduled meetings
                    </p>
                  </div>
                </div>
              </div>

              <div className="divide-y divide-[#E8EDF2]">
                {meetings.map((meeting) => (
                  <div
                    key={meeting.id}
                    className="px-4 sm:px-6 py-4 hover:bg-[#F8FAFC] transition-colors"
                  >
                    <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3">
                      <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap items-center gap-2 mb-1">
                          <h4 className="font-semibold text-black truncate">
                            {meeting.title}
                          </h4>
                          <span
                            className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium capitalize ${
                              meeting.status === "confirmed"
                                ? "bg-green-100 text-green-700"
                                : meeting.status === "pending"
                                  ? "bg-yellow-100 text-yellow-700"
                                  : meeting.status === "cancelled"
                                    ? "bg-red-100 text-red-700"
                                    : "bg-[#E8EDF2] text-black"
                            }`}
                          >
                            {meeting.status}
                          </span>
                        </div>
                        <p className="text-sm text-black mb-2 break-words">
                          <span className="font-medium">{meeting.name}</span>
                          {meeting.desc && <span> — {meeting.desc}</span>}
                        </p>
                        <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4 text-xs text-gray-600">
                          <span className="flex items-center gap-1">
                            <Calendar size={14} className="text-black" />
                            {meeting.date}
                          </span>
                          <span className="flex items-center gap-1">
                            <Clock size={14} className="text-black" />
                            {meeting.time}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
      {/* ====================== MOBILE-FRIENDLY COMPACT MEETING MODAL ====================== */}
      {showMeetingModal && (
        <div className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center z-[9999] p-4 sm:p-6">
          <div className="bg-[#E8EDF2] w-full max-w-md sm:max-w-lg rounded-3xl shadow-2xl p-5 sm:p-7 border border-[#E8EDF2] relative max-h-[95vh] overflow-y-auto">
            {/* Close Button - Better positioned for mobile */}
            <button
              onClick={() => setShowMeetingModal(false)}
              className="absolute top-5 right-5 text-[#007979]/50 hover:text-[#007979]/80 transition-colors p-2"
            >
              <X size={26} />
            </button>

            <div className="text-center mb-6 sm:mb-8">
              <div className="mx-auto w-14 h-14 sm:w-16 sm:h-16 bg-[#E8EDF2] rounded-2xl flex items-center justify-center mb-4">
                <Calendar className="text-[#007979]" size={32} />
              </div>
              <h3 className="text-2xl sm:text-3xl font-bold text-[#007979]">
                Book a Meeting
              </h3>
              <p className="text-sm sm:text-base text-[#007979]/80 mt-1">
                with {card.name || "this professional"}
              </p>
            </div>

            <div className="space-y-5 sm:space-y-6">
              {/* Your Name */}
              <div>
                <label className="block text-sm font-medium text-[#007979] mb-1.5">
                  Your Full Name <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  value={meetingName}
                  onChange={(e) => setMeetingName(e.target.value)}
                  placeholder="Enter your full name"
                  className="w-full px-4 py-3.5 text-base rounded-2xl border border-[#007979]/30 focus:border-[#007979] focus:ring-2 focus:ring-[#007979]/20 outline-none"
                />
              </div>

              {/* Meeting Purpose */}
              <div>
                <label className="block text-sm font-medium text-[#007979] mb-1.5">
                  Meeting Purpose <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  value={meetingTitle}
                  onChange={(e) => setMeetingTitle(e.target.value)}
                  placeholder="e.g. Career guidance, Business discussion"
                  className="w-full px-4 py-3.5 text-base rounded-2xl border border-[#007979]/30 focus:border-[#007979] focus:ring-2 focus:ring-[#007979]/20 outline-none"
                />
              </div>

              {/* Date & Time - Responsive Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
                <div>
                  <label className="block text-sm font-medium text-[#007979] mb-1.5">
                    Preferred Date <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="date"
                    value={meetingDate}
                    onChange={(e) => setMeetingDate(e.target.value)}
                    min={new Date().toISOString().split("T")[0]}
                    className="w-full px-4 py-3.5 text-base rounded-2xl border border-[#007979]/30 focus:border-[#007979] focus:ring-2 focus:ring-[#007979]/20 outline-none"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-[#007979] mb-1.5">
                    Preferred Time <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="time"
                    value={meetingTime}
                    onChange={(e) => setMeetingTime(e.target.value)}
                    className="w-full px-4 py-3.5 text-base rounded-2xl border border-[#007979]/30 focus:border-[#007979] focus:ring-2 focus:ring-[#007979]/20 outline-none"
                  />
                </div>
              </div>

              {/* Optional Message */}
              <div>
                <label className="block text-sm font-medium text-[#007979] mb-1.5">
                  Additional Message (Optional)
                </label>
                <textarea
                  value={meetingDescription}
                  onChange={(e) => setMeetingDescription(e.target.value)}
                  placeholder="Briefly describe what you want to discuss..."
                  rows={3}
                  className="w-full px-4 py-3.5 text-base rounded-2xl border border-[#007979]/30 focus:border-[#007979] focus:ring-2 focus:ring-[#007979]/20 outline-none resize-y"
                />
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 mt-8">
              <button
                onClick={() => setShowMeetingModal(false)}
                className="flex-1 py-3.5 sm:py-4 rounded-2xl border border-[#007979]/30 text-[#007979] hover:bg-[#E8EDF2] font-medium text-base transition-all active:scale-[0.98]"
              >
                Cancel
              </button>

              <button
                onClick={async () => {
                  if (
                    !meetingName.trim() ||
                    !meetingTitle.trim() ||
                    !meetingDate ||
                    !meetingTime
                  ) {
                    alert("Please fill all required fields (*)");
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
                      alert("✅ Meeting request sent successfully!");
                      // Reset form
                      setMeetingName("");
                      setMeetingTitle("");
                      setMeetingDescription("");
                      setMeetingDate("");
                      setMeetingTime("");
                      setShowMeetingModal(false);
                    }
                  } catch (error) {
                    alert(
                      error.response?.data?.message ||
                        "Failed to send request. Please try again.",
                    );
                  }
                }}
                className="flex-1 bg-[#007979] hover:bg-[#007979] text-[#E8EDF2] py-3.5 sm:py-4 rounded-2xl font-semibold shadow-lg transition-all active:scale-[0.98] text-base"
              >
                Send Request
              </button>
            </div>

            <p className="text-center text-xs text-[#007979]/60 mt-5">
              You will receive confirmation via email
            </p>
          </div>
        </div>
      )}

      {showContactModal && (
        <div className="fixed inset-0 z-[9999] bg-black/60 backdrop-blur-sm flex justify-center items-center p-4">
          <div className="bg-[#E8EDF2] w-full max-w-4xl rounded-3xl shadow-2xl p-6 max-h-[90vh] overflow-y-auto">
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
              className="border-2 border-dashed border-[#007979] rounded-2xl p-8 text-center cursor-pointer hover:bg-[#E8EDF2] mb-6"
            >
              <input {...getInputProps()} />

              <Upload size={40} className="mx-auto text-[#007979] mb-3" />

              <p className="font-medium">Upload Business Card</p>

              <p className="text-sm text-[#007979]/60">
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
                    <h4 className="font-semibold text-[#007979]">
                      Meeting Scheduler
                    </h4>

                    <p className="text-sm text-[#007979]/60">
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
      bg-[#E8EDF2]
      rounded-full
      peer
      peer-checked:bg-[#E8EDF2]0
      transition-all
      after:content-['']
      after:absolute
      after:top-1
      after:left-1
      after:bg-[#E8EDF2]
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
      bg-[#E8EDF2]
      rounded-full
      peer-checked:bg-[#E8EDF2]0
      transition-all
      relative
      after:content-['']
      after:absolute
      after:top-1
      after:left-1
      after:w-6
      after:h-6
      after:bg-[#E8EDF2]
      after:rounded-full
      after:transition-all
      peer-checked:after:translate-x-6
    "
                  />
                </label>
              </div>
              {contactForm.meetingBooked && (
                <div className="md:col-span-2 border rounded-xl p-4 space-y-4 bg-[#E8EDF2]">
                  <h4 className="font-semibold text-[#007979]">
                    Meeting Details
                  </h4>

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
                className="bg-[#007979] hover:bg-[#007979] text-[#E8EDF2] py-3 rounded-xl font-medium"
              >
                Preview
              </button>

              <button
                onClick={saveContact}
                className="bg-[#007979] hover:bg-[#007979] text-[#E8EDF2] py-3 rounded-xl font-medium"
              >
                Save Contact
              </button>
            </div>
          </div>
        </div>
      )}

      {showPreview && (
        <div className="fixed inset-0 z-[10000] bg-black/60 flex items-center justify-center p-4">
          <div className="bg-[#E8EDF2] rounded-3xl p-6 w-full max-w-md">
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
              className="w-full mt-6 bg-[#007979] text-[#E8EDF2] py-3 rounded-xl"
            >
              Close Preview
            </button>
          </div>
        </div>
      )}
    </UserLayout>
  );
}

/* Helpers – unchanged */
function Divider() {
  return <div className="h-px bg-[#E8EDF2] my-5" />;
}

function SectionTitle({ title }) {
  return (
    <div className="text-xs font-semibold text-[#007979]/60 tracking-wider uppercase">
      {title}
    </div>
  );
}

function SocialIcon({ url, icon, color = "bg-[#007979]" }) {
  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      className={`w-11 h-11 rounded-full ${color} text-[#E8EDF2] flex items-center justify-center shadow-md hover:scale-110 transition-transform duration-200`}
    >
      {icon}
    </a>
  );
}
