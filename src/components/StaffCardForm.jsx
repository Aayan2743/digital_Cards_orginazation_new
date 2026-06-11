import { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import AdminLayout from "./layout/AdminLayout";
import { successAlert, errorAlert } from "../utils/alert";
import api from "../api/axios";
import {
  Phone,
  Mail,
  Globe,
  Linkedin,
  Instagram,
  Facebook,
  Youtube,
  X,
  MapPin,
  Plus,
  Trash2,
} from "lucide-react";

const countryData = {
  India: {
    code: "+91",
    states: {
      Karnataka: ["Bengaluru", "Mysuru", "Mangaluru", "Hubballi", "Belagavi"],
      "Tamil Nadu": ["Chennai", "Coimbatore", "Madurai", "Salem"],
      Maharashtra: ["Mumbai", "Pune", "Nagpur", "Nashik"],
      Kerala: ["Kochi", "Thiruvananthapuram", "Kozhikode"],
      Telangana: ["Hyderabad", "Warangal", "Nizamabad"],
    },
  },
  "United States": {
    code: "+1",
    states: {
      California: ["Los Angeles", "San Francisco", "San Diego"],
      Texas: ["Houston", "Dallas", "Austin"],
      Florida: ["Miami", "Orlando", "Tampa"],
    },
  },
  "United Kingdom": {
    code: "+44",
    states: {
      England: ["London", "Manchester", "Birmingham"],
      Scotland: ["Edinburgh", "Glasgow"],
      Wales: ["Cardiff", "Swansea"],
    },
  },
  UAE: {
    code: "+971",
    states: {
      Dubai: ["Dubai"],
      "Abu Dhabi": ["Abu Dhabi", "Al Ain"],
      Sharjah: ["Sharjah"],
    },
  },
};

export default function StaffCardForm() {
  const { id } = useParams();
  const isEdit = Boolean(id);

  const [form, setForm] = useState({
    name: "",
    designation: "",
    description: "",
    country: "India",
    phone_code: "+91",
    state: "",
    city: "",
    pincode: "",
    address: "",
    phone: "",
    alternate_phone: "",
    additional_phones: [],
    email: "",
    website: "",
    company_name: "",
    company_phone: "",
    company_email: "",
    services: [{ heading: "", items: [""] }],
    profile_image: null,
    cover_image: null,
    brochures: [],
    community_images: [],
    socials: {
      linkedin: "",
      instagram: "",
      facebook: "",
      youtube: "",
      whatsapp: "",
    },
  });

  const [profilePreview, setProfilePreview] = useState(null);
  const [coverPreview, setCoverPreview] = useState(null);
  const [removeProfile, setRemoveProfile] = useState(false);
  const [removeCover, setRemoveCover] = useState(false);
  const [serviceInput, setServiceInput] = useState("");
  const [pincodeLoading, setPincodeLoading] = useState(false);
  const [pincodeError, setPincodeError] = useState("");

  // Fetch location from pincode API
  const fetchLocationByPincode = async (pincode) => {
    if (!pincode || pincode.length !== 6) return;

    setPincodeLoading(true);
    setPincodeError("");

    try {
      const response = await fetch(
        `https://api.postalpincode.in/pincode/${pincode}`,
      );
      const data = await response.json();

      if (
        data &&
        data[0]?.Status === "Success" &&
        data[0]?.PostOffice?.length > 0
      ) {
        const postOffice = data[0].PostOffice[0];
        const fetchedCountry = postOffice.Country || "India";
        const fetchedState = postOffice.State || postOffice.Circle || "";
        const fetchedCity = postOffice.District || "";

        // Find matching phone_code for the country
        const phoneCode = countryData[fetchedCountry]?.code || "+91";

        setForm((prev) => ({
          ...prev,
          country: fetchedCountry,
          phone_code: phoneCode,
          state: fetchedState,
          city: fetchedCity,
        }));
      } else {
        setPincodeError("Invalid pincode or no data found");
      }
    } catch (error) {
      console.error("Pincode fetch error:", error);
      setPincodeError("Failed to fetch location details");
    } finally {
      setPincodeLoading(false);
    }
  };

  // Handle pincode change with auto-fetch
  const handlePincodeChange = (e) => {
    const value = e.target.value.replace(/\D/g, "").slice(0, 6);
    setForm((prev) => ({ ...prev, pincode: value }));
    setPincodeError("");

    // Auto-fetch when 6 digits entered
    if (value.length === 6) {
      fetchLocationByPincode(value);
    }
  };

  const cleanPhone = (value) => {
    if (!value) return "";
    return value.replace(/\D/g, "");
  };

  const formatPhoneDisplay = (digits) => {
    if (!digits) return "";
    const cleaned = digits.replace(/\D/g, "");
    return `${form.phone_code} ${cleaned}`;
  };
  const addServiceGroup = () => {
    setForm((prev) => ({
      ...prev,
      services: [...prev.services, { heading: "", items: [""] }],
    }));
  };

  const updateServiceHeading = (groupIndex, value) => {
    const updated = [...form.services];
    updated[groupIndex] = { ...updated[groupIndex], heading: value };
    setForm((prev) => ({ ...prev, services: updated }));
  };

  const updateSubService = (groupIndex, itemIndex, value) => {
    const updated = [...form.services];
    updated[groupIndex].items[itemIndex] = value;
    setForm((prev) => ({ ...prev, services: updated }));
  };

  const addSubService = (groupIndex) => {
    const updated = [...form.services];
    updated[groupIndex].items.push("");
    setForm((prev) => ({ ...prev, services: updated }));
  };

  const removeSubService = (groupIndex, itemIndex) => {
    const updated = [...form.services];
    updated[groupIndex].items = updated[groupIndex].items.filter(
      (_, i) => i !== itemIndex,
    );
    if (updated[groupIndex].items.length === 0)
      updated[groupIndex].items = [""];
    setForm((prev) => ({ ...prev, services: updated }));
  };

  const removeServiceGroup = (groupIndex) => {
    const updated = form.services.filter((_, i) => i !== groupIndex);
    setForm((prev) => ({ ...prev, services: updated }));
  };
  useEffect(() => {
    if (!isEdit) return;
    const fetchStaffCard = async () => {
      try {
        const res = await api.get(`/orginazation-dashboard/staff-cards/${id}`);
        const data = res.data.data;
        const serviceLines = data.services
          ? data.services.map((s) => s.service_name).join("\n")
          : "";
        const selectedCountry = data.country || "India";
        const selectedCode =
          data.phone_code || countryData[selectedCountry]?.code || "+91";

        // Convert services to object format for UI
        const servicesForEdit = data.services
          ? [{ heading: "", items: data.services.map((s) => s.service_name) }]
          : [{ heading: "", items: [""] }];

        setForm({
          name: data.name || "",
          designation: data.designation || "",
          description: data.description || "",
          country: selectedCountry,
          phone_code: selectedCode,
          state: data.state || "",
          city: data.city || "",
          address: data.address || "",
          phone: cleanPhone(data.phone || ""),
          alternate_phone: cleanPhone(data.alternate_phone || ""),
          additional_phones: data.additional_phones || [],
          email: data.email || "",
          website: data.website || "",
          company_name: data.company_name || "",
          company_email: data.company_email || "",
          company_phone: cleanPhone(data.company_phone || ""),
          services: servicesForEdit,
          profile_image: null,
          cover_image: null,
          brochures: data.brochures || [],
          community_images: data.community_images || [],
          socials: {
            linkedin: data.linkedin || "",
            instagram: data.instagram || "",
            facebook: data.facebook || "",
            youtube: data.youtube || "",
            whatsapp: data.whatsapp || "",
          },
        });

        setProfilePreview(data.profile_image_url || null);
        setCoverPreview(data.cover_image_url || null);
        setRemoveProfile(false);
        setRemoveCover(false);
        setServiceInput(serviceLines);
      } catch (error) {
        console.error(error);
        errorAlert("Error", "Failed to load staff card data");
      }
    };
    fetchStaffCard();
  }, [id, isEdit]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    if (name === "country") {
      setForm((prev) => ({
        ...prev,
        country: value,
        phone_code: countryData[value]?.code || "+91",
        state: "",
        city: "",
      }));
      return;
    }
    if (name === "state") {
      setForm((prev) => ({
        ...prev,
        state: value,
        city: "",
      }));
      return;
    }
    if (
      name === "phone" ||
      name === "alternate_phone" ||
      name === "company_phone"
    ) {
      setForm((prev) => ({ ...prev, [name]: cleanPhone(value) }));
      return;
    }
    setForm((prev) => ({ ...prev, [name]: value }));
  };
  const addAdditionalPhone = () => {
    setForm((prev) => ({
      ...prev,
      additional_phones: [...prev.additional_phones, ""],
    }));
  };
  const handleAdditionalPhoneChange = (index, value) => {
    const updated = [...form.additional_phones];
    updated[index] = cleanPhone(value);
    setForm((prev) => ({ ...prev, additional_phones: updated }));
  };

  // Remove additional phone
  const removeAdditionalPhone = (index) => {
    const updated = form.additional_phones.filter((_, i) => i !== index);
    setForm((prev) => ({ ...prev, additional_phones: updated }));
  };
  const handleImageChange = (e, type) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const url = URL.createObjectURL(file);
    if (type === "profile") {
      setProfilePreview(url);
      setRemoveProfile(false);
      setForm((prev) => ({ ...prev, profile_image: file }));
    }
    if (type === "cover") {
      setCoverPreview(url);
      setRemoveCover(false);
      setForm((prev) => ({ ...prev, cover_image: file }));
    }
  };

  const handleRemoveProfile = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setProfilePreview(null);
    setRemoveProfile(true);
    setForm((prev) => ({ ...prev, profile_image: null }));
  };

  const handleRemoveCover = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setCoverPreview(null);
    setRemoveCover(true);
    setForm((prev) => ({ ...prev, cover_image: null }));
  };

  const handleBrochures = (e) => {
    const newFiles = Array.from(e.target.files || []);
    const currentCount = form.brochures.length;
    if (newFiles.length + currentCount > 10) {
      errorAlert("Limit Reached", "Maximum 10 brochures allowed");
      return;
    }
    const formatted = newFiles.map((file) => ({ file, name: "" }));
    setForm((prev) => ({
      ...prev,
      brochures: [...prev.brochures, ...formatted],
    }));
  };

  const handleCommunityImages = (e) => {
    const newFiles = Array.from(e.target.files || []);
    const currentCount = form.community_images.length;
    if (newFiles.length + currentCount > 10) {
      errorAlert("Limit Reached", "Maximum 10 community images allowed");
      return;
    }
    const formatted = newFiles.map((file) => ({ file, name: "" }));
    setForm((prev) => ({
      ...prev,
      community_images: [...prev.community_images, ...formatted],
    }));
  };

  const handleServicesChange = (e) => {
    const value = e.target.value;
    setServiceInput(value);
    const servicesArray = value
      .split("\n")
      .map((s) => s.trim())
      .filter(Boolean);
    setForm((prev) => ({ ...prev, services: servicesArray }));
  };

  // const parseServices = (servicesArray) => {
  //   const groups = [];
  //   let current = null;
  //   servicesArray.forEach((line) => {
  //     const trimmed = line.trim();
  //     if (!trimmed) return;
  //     const isHeading =
  //       trimmed === trimmed.toUpperCase() ||
  //       (trimmed.length < 45 && trimmed.split(" ").length <= 6);
  //     if (isHeading) {
  //       if (current && current.items.length > 0) groups.push(current);
  //       current = { heading: trimmed, items: [] };
  //     } else if (current) {
  //       current.items.push(trimmed);
  //     } else {
  //       groups.push({ heading: null, items: [trimmed] });
  //     }
  //   });
  //   if (current && current.items.length > 0) groups.push(current);
  //   return groups;
  // };

  const parseServices = (services) => {
    return services
      .map((group) => ({
        heading: group.heading,
        items: group.items.filter((item) => item.trim() !== ""),
      }))
      .filter((group) => group.heading || group.items.length > 0);
  };
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.name.trim()) {
      errorAlert("Validation Error", "Name is required");
      return;
    }

    try {
      const formData = new FormData();

      formData.append("name", form.name || "");
      formData.append("designation", form.designation || "");
      formData.append("description", form.description || "");
      formData.append("pincode", form.pincode || "");
      formData.append("country", form.country || "");
      formData.append("phone_code", form.phone_code || "");
      formData.append("state", form.state || "");
      formData.append("city", form.city || "");
      formData.append("address", form.address || "");
      formData.append("phone", form.phone || "");
      formData.append("alternate_phone", form.alternate_phone || "");

      // Additional Phones
      form.additional_phones.forEach((ph) => {
        if (ph) formData.append("additional_phones[]", ph);
      });

      formData.append("email", form.email || "");
      formData.append("website", form.website || "");
      formData.append("company_name", form.company_name || "");
      formData.append("company_email", form.company_email || "");
      formData.append("company_phone", form.company_phone || "");

      formData.append("remove_profile_image", removeProfile ? 1 : 0);
      formData.append("remove_cover_image", removeCover ? 1 : 0);

      formData.append("linkedin", form.socials.linkedin || "");
      formData.append("instagram", form.socials.instagram || "");
      formData.append("facebook", form.socials.facebook || "");
      formData.append("youtube", form.socials.youtube || "");
      formData.append("whatsapp", form.socials.whatsapp || "");

      // === FIXED SERVICES HANDLING ===
      form.services.forEach((group, index) => {
        if (group.heading) {
          formData.append(`services[${index}][heading]`, group.heading);
        }
        group.items.forEach((item) => {
          if (item && item.trim()) {
            formData.append(`services[${index}][items][]`, item.trim());
          }
        });
      });

      // File uploads
      if (form.profile_image)
        formData.append("profile_image", form.profile_image);
      if (form.cover_image) formData.append("cover_image", form.cover_image);

      form.brochures.forEach((b) => {
        if (b.file) {
          formData.append("brochures[]", b.file);
          formData.append("brochure_names[]", b.name || "");
        }
      });

      form.community_images.forEach((img) => {
        if (img.file) {
          formData.append("community_images[]", img.file);
          formData.append("community_names[]", img.name || "");
        }
      });

      let res;
      if (isEdit) {
        res = await api.post(
          `/orginazation-dashboard/update-staff-cards/${id}`,
          formData,
          { headers: { "Content-Type": "multipart/form-data" } },
        );
      } else {
        res = await api.post("/orginazation-dashboard/staff-cards", formData, {
          headers: { "Content-Type": "multipart/form-data" },
        });
      }

      successAlert("Success!", res.data.message);

      if (!isEdit) {
        // Reset form
        setForm({
          name: "",
          designation: "",
          description: "",
          country: "India",
          phone_code: "+91",
          state: "",
          city: "",
          pincode: "",
          address: "",
          phone: "",
          alternate_phone: "",
          additional_phones: [],
          email: "",
          website: "",
          company_name: "",
          company_phone: "",
          company_email: "",
          services: [{ heading: "", items: [""] }],
          profile_image: null,
          cover_image: null,
          brochures: [],
          community_images: [],
          socials: {
            linkedin: "",
            instagram: "",
            facebook: "",
            youtube: "",
            whatsapp: "",
          },
        });
        setProfilePreview(null);
        setCoverPreview(null);
        setRemoveProfile(false);
        setRemoveCover(false);
        setServiceInput("");
      }
    } catch (error) {
      console.error(error);
      errorAlert(
        "Error",
        error.response?.data?.message || "Something went wrong",
      );
    }
  };
  // const handleSubmit = async (e) => {
  //   e.preventDefault();
  //   if (!form.name.trim()) {
  //     errorAlert("Validation Error", "Name is required");
  //     return;
  //   }
  //   try {
  //     const formData = new FormData();
  //     formData.append("name", form.name || "");
  //     formData.append("designation", form.designation || "");
  //     formData.append("description", form.description || "");
  //     formData.append("country", form.country || "");
  //     formData.append("phone_code", form.phone_code || "");
  //     formData.append("state", form.state || "");
  //     formData.append("city", form.city || "");
  //     formData.append("address", form.address || "");
  //     formData.append("phone", form.phone || "");
  //     formData.append("alternate_phone", form.alternate_phone || "");
  //     form.additional_phones.forEach((ph) => {
  //       if (ph) formData.append("additional_phones[]", ph);
  //     });
  //     form.services.forEach((group, index) => {
  //       if (group.heading) formData.append(`services[${index}][heading]`, group.heading);
  //       group.items.forEach(item => {
  //         if (item.trim()) formData.append(`services[${index}][items][]`, item);
  //       });
  //     });
  //     formData.append("email", form.email || "");
  //     formData.append("website", form.website || "");
  //     formData.append("company_name", form.company_name || "");
  //     formData.append("company_email", form.company_email || "");
  //     formData.append("company_phone", form.company_phone || "");
  //     formData.append("remove_profile_image", removeProfile ? 1 : 0);
  //     formData.append("remove_cover_image", removeCover ? 1 : 0);
  //     formData.append("linkedin", form.socials.linkedin || "");
  //     formData.append("instagram", form.socials.instagram || "");
  //     formData.append("facebook", form.socials.facebook || "");
  //     formData.append("youtube", form.socials.youtube || "");
  //     formData.append("whatsapp", form.socials.whatsapp || "");

  //     form.services.forEach((service) =>
  //       formData.append("services[]", service)
  //     );

  //     if (form.profile_image) formData.append("profile_image", form.profile_image);
  //     if (form.cover_image) formData.append("cover_image", form.cover_image);

  //     form.brochures.forEach((b) => {
  //       if (b.file) {
  //         formData.append("brochures[]", b.file);
  //         formData.append("brochure_names[]", b.name || "");
  //       }
  //     });

  //     form.community_images.forEach((img) => {
  //       if (img.file) {
  //         formData.append("community_images[]", img.file);
  //         formData.append("community_names[]", img.name || "");
  //       }
  //     });

  //     let res;
  //     if (isEdit) {
  //       res = await api.post(
  //         `/orginazation-dashboard/update-staff-cards/${id}`,
  //         formData,
  //         { headers: { "Content-Type": "multipart/form-data" } }
  //       );
  //     } else {
  //       res = await api.post(
  //         "/orginazation-dashboard/staff-cards",
  //         formData,
  //         { headers: { "Content-Type": "multipart/form-data" } }
  //       );
  //     }

  //     successAlert("Success!", res.data.message);

  //     if (!isEdit) {
  //       setForm({
  //         name: "",
  //         designation: "",
  //         description: "",
  //         country: "India",
  //         phone_code: "+91",
  //         state: "",
  //         city: "",
  //         address: "",
  //         phone: "",
  //         alternate_phone: "",
  //         additional_phones: [],
  //         email: "",
  //         website: "",
  //         company_name: "",
  //         company_phone: "",
  //         company_email: "",
  //         services: [],
  //         profile_image: null,
  //         cover_image: null,
  //         brochures: [],
  //         community_images: [],
  //         socials: {
  //           linkedin: "",
  //           instagram: "",
  //           facebook: "",
  //           youtube: "",
  //           whatsapp: "",
  //         },
  //       });
  //       setProfilePreview(null);
  //       setCoverPreview(null);
  //       setRemoveProfile(false);
  //       setRemoveCover(false);
  //       setServiceInput("");
  //     }
  //   } catch (error) {
  //     errorAlert(
  //       "Error",
  //       error.response?.data?.message || "Something went wrong"
  //     );
  //   }
  // };

  return (
    <AdminLayout>
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-10 p-4 md:p-6 lg:p-8">
        <form
          onSubmit={handleSubmit}
          className="bg-[hsl(var(--card-bg))] rounded-3xl shadow-2xl border border-[hsl(var(--border))] overflow-hidden"
        >
          <div className="px-8 py-6 border-b border-[hsl(var(--border))] bg-[hsl(var(--bg-secondary)/0.6)]">
            <h2 className="text-2xl font-semibold text-[hsl(var(--text-primary))]">
              {isEdit ? "Edit Staff Card" : "Create Staff Card"}
            </h2>
            <p className="text-sm text-[hsl(var(--text-muted))] mt-1">
              Fill staff details and instantly preview the digital card
            </p>
          </div>

          <div className="p-8 space-y-10">
            {/* Images Section */}
            <FormSection title="Images" subtitle="Profile & cover visuals">
              <div className="md:col-span-2">
                <div className="relative w-full h-56 rounded-2xl border-2 border-dashed border-[hsl(var(--accent)/0.6)] overflow-hidden bg-[hsl(var(--bg-secondary))] hover:border-[hsl(var(--accent))] transition-all">
                  {coverPreview ? (
                    <>
                      <img
                        src={coverPreview}
                        alt="Cover"
                        className="w-full h-full object-cover"
                      />
                      <button
                        type="button"
                        onClick={handleRemoveCover}
                        className="absolute top-3 right-3 z-30 bg-red-600 text-white p-2 rounded-full shadow-lg hover:bg-red-700 transition"
                        title="Remove cover image"
                      >
                        <X size={16} />
                      </button>
                    </>
                  ) : (
                    <label className="absolute inset-0 cursor-pointer flex flex-col items-center justify-center gap-4">
                      <div className="text-6xl text-[hsl(var(--accent))] opacity-90">
                        📸
                      </div>
                      <div className="text-xl font-semibold text-[hsl(var(--text-primary))]">
                        Upload cover image
                      </div>
                      <div className="text-sm text-[hsl(var(--text-muted))]">
                        Recommended 1200×628
                      </div>
                      <input
                        type="file"
                        accept="image/*"
                        className="hidden"
                        onChange={(e) => handleImageChange(e, "cover")}
                      />
                    </label>
                  )}
                  {coverPreview && (
                    <label className="absolute inset-0 cursor-pointer flex items-center justify-center bg-black/0 hover:bg-black/40 transition">
                      <span className="opacity-0 hover:opacity-100 bg-[hsl(var(--accent))] text-white px-6 py-3 rounded-xl shadow-lg text-sm font-medium transition">
                        Change Cover
                      </span>
                      <input
                        type="file"
                        accept="image/*"
                        className="hidden"
                        onChange={(e) => handleImageChange(e, "cover")}
                      />
                    </label>
                  )}
                  <label className="absolute -bottom-14 left-8 cursor-pointer group z-20">
                    <div className="relative w-28 h-28 rounded-full border-4 border-[hsl(var(--card-bg))] shadow-2xl overflow-hidden bg-[hsl(var(--bg-secondary))] ring-4 ring-offset-4 ring-offset-[hsl(var(--card-bg))] ring-[hsl(var(--accent)/0.8)]">
                      {profilePreview ? (
                        <>
                          <img
                            src={profilePreview}
                            alt="Profile"
                            className="w-full h-full object-cover"
                          />
                          <button
                            type="button"
                            onClick={handleRemoveProfile}
                            className="absolute top-4 right-2 z-30 bg-red-600 text-white p-1 rounded-full shadow-md hover:bg-red-700 transition"
                            title="Remove profile image"
                          >
                            <X size={14} />
                          </button>
                        </>
                      ) : (
                        <div className="flex flex-col items-center justify-center h-full text-sm text-[hsl(var(--text-primary))] font-medium">
                          <span className="text-base font-semibold">
                            Profile Photo
                          </span>
                          <span className="text-xs opacity-90">
                            Click to upload
                          </span>
                        </div>
                      )}
                    </div>
                    <input
                      type="file"
                      accept="image/*"
                      className="hidden"
                      onChange={(e) => handleImageChange(e, "profile")}
                    />
                  </label>
                </div>
              </div>
            </FormSection>

            {/* Company Details */}
            <FormSection title="Company Details">
              <Input
                name="company_name"
                label="Company Name"
                value={form.company_name}
                onChange={handleChange}
              />
              <div>
                <label className="text-xs font-medium text-[hsl(var(--text-muted))] mb-1.5 block">
                  Company Email (Login mail id){" "}
                  <span className="text-red-500">*</span>
                </label>
                <input
                  name="company_email"
                  type="email"
                  value={form.company_email}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 rounded-xl border border-[hsl(var(--border))] bg-[hsl(var(--card-bg))] text-[hsl(var(--text-primary))] focus:border-[hsl(var(--accent))] focus:ring-2 focus:ring-[hsl(var(--accent)/0.3)] outline-none transition-all"
                />
              </div>
              <PhoneInput
                name="company_phone"
                label="Company Phone"
                prefix={form.phone_code}
                value={form.company_phone}
                onChange={handleChange}
              />
            </FormSection>

            {/* Basic Info */}
            <FormSection title="Basic Info">
              <Input
                name="name"
                label="Full Name"
                value={form.name}
                onChange={handleChange}
              />
              <Input
                name="designation"
                label="Designation"
                value={form.designation}
                onChange={handleChange}
              />
              <Textarea
                name="description"
                label="Description / Bio"
                value={form.description}
                onChange={handleChange}
                rows={5}
                placeholder="Visionary entrepreneur with 30+ years of expertise..."
              />
            </FormSection>

            {/* Location Details */}
            <FormSection title="Location Details">
              <Input
                name="pincode"
                label="Pincode"
                value={form.pincode}
                onChange={handlePincodeChange}
                placeholder="Enter 6-digit pincode (e.g. 524004)"
              />
              <Input
                name="country"
                label="Country"
                value={form.country}
                readOnly
                placeholder="Auto-filled from pincode"
              />
              <Input
                name="state"
                label="State"
                value={form.state}
                readOnly
                placeholder="Auto-filled from pincode"
              />
              <Input
                name="city"
                label="City"
                value={form.city}
                readOnly
                placeholder="Auto-filled from pincode"
              />
              {pincodeLoading && (
                <div className="text-xs text-[hsl(var(--accent))] mt-1">
                  Fetching location details...
                </div>
              )}
              {pincodeError && (
                <div className="text-xs text-red-500 mt-1">{pincodeError}</div>
              )}
            </FormSection>
            {/* Address - Below Basic Info */}
            <FormSection title="Address">
              <div className="md:col-span-2">
                <Textarea
                  name="address"
                  label="Full Address"
                  value={form.address}
                  onChange={handleChange}
                  rows={3}
                  placeholder="Enter full address manually"
                />
              </div>
            </FormSection>

            {/* Contact */}
            {/* <FormSection title="Contact">
              <PhoneInput name="phone" label="Phone" prefix={form.phone_code} value={form.phone} onChange={handleChange} />
              <PhoneInput name="alternate_phone" label="Alternate Phone" prefix={form.phone_code} value={form.alternate_phone} onChange={handleChange} />
              <Input name="email" label="Email" value={form.email} onChange={handleChange} />
              <Input name="website" label="Website" value={form.website} onChange={handleChange} />
            </FormSection> */}
            <FormSection title="Contact">
              <Input
                name="email"
                label="Email"
                value={form.email}
                onChange={handleChange}
              />
              <Input
                name="website"
                label="Website"
                value={form.website}
                onChange={handleChange}
              />
              <PhoneInput
                name="whatsapp"
                label="WhatsApp Number"
                prefix={form.phone_code}
                value={form.socials.whatsapp}
                onChange={(e) =>
                  setForm({
                    ...form,
                    socials: {
                      ...form.socials,
                      whatsapp: cleanPhone(e.target.value),
                    },
                  })
                }
              />
              <PhoneInput
                name="phone"
                label="Phone number*"
                prefix={form.phone_code}
                value={form.phone}
                onChange={handleChange}
              />

              {/* Additional Phones */}
              {form.additional_phones.map((ph, index) => (
                <div key={index} className="flex gap-2">
                  <PhoneInput
                    label={`Additional Phone ${index + 1}`}
                    prefix={form.phone_code}
                    value={ph}
                    onChange={(e) =>
                      handleAdditionalPhoneChange(index, e.target.value)
                    }
                  />
                  <button
                    type="button"
                    onClick={() => removeAdditionalPhone(index)}
                    className="self-end mb-2 text-red-500 hover:text-red-700 transition"
                  >
                    <Trash2 size={20} />
                  </button>
                </div>
              ))}

              <button
                type="button"
                onClick={addAdditionalPhone}
                className="flex items-center gap-2 text-[hsl(var(--accent))] hover:text-[hsl(var(--accent-dark))] transition mt-2"
              >
                <Plus size={18} /> Add
              </button>
            </FormSection>
            {/* Services */}
            {/* <FormSection title="Services">
              <Textarea label="Services (one per line - use headings in UPPERCASE)" value={serviceInput} onChange={handleServicesChange} rows={10} placeholder={`Flourish (Seed to Fruit Program)\nTransformative Career Development\nTalent Mapping\n...`} />
            </FormSection> */}
            {/*            
<FormSection title="Services">
  <div className="space-y-8">
    {form.services.map((group, groupIndex) => (
      <div key={groupIndex} className="border border-[hsl(var(--border))] rounded-2xl p-6 bg-[hsl(var(--bg-secondary)/0.3)]">
        <div className="flex justify-between items-center mb-4">
          <label className="text-sm font-medium text-[hsl(var(--text-muted))]">
            Service Group {groupIndex + 1}
          </label>
          <button
            type="button"
            onClick={() => removeServiceGroup(groupIndex)}
            className="text-red-500 hover:text-red-600"
          >
            <Trash2 size={18} />
          </button>
        </div>

        <Input
          label="Heading (e.g. Flourish Program)"
          value={group.heading || ""}
          onChange={(e) => updateServiceHeading(groupIndex, e.target.value)}
          placeholder="Heading in UPPERCASE recommended"
        />

        
        <div className="mt-5">
          <label className="text-xs font-medium text-[hsl(var(--text-muted))] mb-2 block">
            Sub Services (Bullet Points)
          </label>
          {group.items.map((item, itemIndex) => (
            <div key={itemIndex} className="flex gap-2 mb-2">
              <input
                type="text"
                value={item}
                onChange={(e) => updateSubService(groupIndex, itemIndex, e.target.value)}
                className="flex-1 px-4 py-3 rounded-xl border border-[hsl(var(--border))] bg-[hsl(var(--card-bg))] text-[hsl(var(--text-primary))]"
                placeholder="Sub service description..."
              />
              <button
                type="button"
                onClick={() => removeSubService(groupIndex, itemIndex)}
                className="px-3 text-red-500 hover:text-red-600"
              >
                <Trash2 size={18} />
              </button>
            </div>
          ))}

          <button
            type="button"
            onClick={() => addSubService(groupIndex)}
            className="flex items-center gap-2 text-sm text-[hsl(var(--accent))] hover:text-[hsl(var(--accent-dark))] mt-3"
          >
            <Plus size={16} /> Add Sub Service
          </button>
        </div>
      </div>
    ))}

    <button
      type="button"
      onClick={addServiceGroup}
      className="flex items-center gap-2 px-6 py-3.5 border border-dashed border-[hsl(var(--accent))] text-[hsl(var(--accent))] hover:bg-[hsl(var(--accent)/0.08)] rounded-2xl transition-all w-full"
    >
      <Plus size={20} /> Add New Service Group
    </button>
  </div>
</FormSection> */}
            {/* Services - Dynamic Groups */}
            <FormSection title="Services">
              <div className="space-y-5 sm:space-y-8">
                {form.services.map((group, groupIndex) => (
                  <div
                    key={groupIndex}
                    className="border border-[hsl(var(--border))] rounded-2xl p-4 sm:p-6 bg-[hsl(var(--bg-secondary)/0.3)]"
                  >
                    {/* Header */}
                    <div className="flex items-center justify-between gap-3 mb-4">
                      <label className="text-sm font-medium text-[hsl(var(--text-muted))]">
                        Service Group {groupIndex + 1}
                      </label>

                      <button
                        type="button"
                        onClick={() => removeServiceGroup(groupIndex)}
                        className="w-9 h-9 flex items-center justify-center rounded-lg text-red-500 hover:text-red-600 hover:bg-red-50 transition shrink-0"
                      >
                        <Trash2 size={18} />
                      </button>
                    </div>

                    {/* Heading */}
                    <Input
                      label="Heading (e.g. Flourish Program)"
                      value={group.heading || ""}
                      onChange={(e) =>
                        updateServiceHeading(groupIndex, e.target.value)
                      }
                      placeholder="Heading in UPPERCASE recommended"
                    />

                    {/* Sub Services */}
                    <div className="mt-5">
                      <label className="text-xs font-medium text-[hsl(var(--text-muted))] mb-3 block">
                        Sub Services (Bullet Points)
                      </label>

                      {group.items.map((item, itemIndex) => (
                        <div
                          key={itemIndex}
                          className="flex flex-col sm:flex-row gap-2 mb-3"
                        >
                          <input
                            type="text"
                            value={item}
                            onChange={(e) =>
                              updateSubService(
                                groupIndex,
                                itemIndex,
                                e.target.value,
                              )
                            }
                            className="w-full px-4 py-3 rounded-xl border border-[hsl(var(--border))] bg-[hsl(var(--card-bg))] text-[hsl(var(--text-primary))] focus:outline-none focus:ring-2 focus:ring-[hsl(var(--accent)/0.25)] focus:border-[hsl(var(--accent))]"
                            placeholder="Sub service description..."
                          />

                          <button
                            type="button"
                            onClick={() =>
                              removeSubService(groupIndex, itemIndex)
                            }
                            className="w-full sm:w-12 h-12 flex items-center justify-center rounded-xl border border-red-200 text-red-500 hover:text-red-600 hover:bg-red-50 transition"
                          >
                            <Trash2 size={18} />
                          </button>
                        </div>
                      ))}

                      <button
                        type="button"
                        onClick={() => addSubService(groupIndex)}
                        className="w-full sm:w-auto flex items-center justify-center gap-2 px-4 py-2.5 mt-3 rounded-xl border border-dashed border-[hsl(var(--accent)/0.5)] text-[hsl(var(--accent))] hover:bg-[hsl(var(--accent)/0.08)] transition"
                      >
                        <Plus size={16} />
                        Add Sub Service
                      </button>
                    </div>
                  </div>
                ))}

                {/* Add Service Group */}
                <button
                  type="button"
                  onClick={addServiceGroup}
                  className="w-full flex items-center justify-center gap-2 px-4 sm:px-6 py-3.5 border border-dashed border-[hsl(var(--accent))] text-[hsl(var(--accent))] hover:bg-[hsl(var(--accent)/0.08)] rounded-2xl transition-all text-sm sm:text-base"
                >
                  <Plus size={20} />
                  Add New Service Group
                </button>
              </div>
            </FormSection>

            {/* Brochures */}
            <FormSection title="Company Brochures">
              <UploadBox
                label="Upload brochures (PDF)"
                accept="application/pdf"
                multiple
                onChange={handleBrochures}
                icon="📄"
              />
              {form.brochures.length > 0 && (
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 mt-4">
                  {form.brochures.map((b, i) => (
                    <div
                      key={i}
                      className="border border-[hsl(var(--border))] rounded-2xl p-3 text-xs text-center bg-[hsl(var(--bg-secondary))]"
                    >
                      <div className="w-14 h-14 mx-auto rounded-xl bg-rose-900/40 flex items-center justify-center text-xl text-rose-400">
                        📄
                      </div>
                      <input
                        type="text"
                        placeholder="Brochure name"
                        value={b.name}
                        onChange={(e) => {
                          const updated = [...form.brochures];
                          updated[i].name = e.target.value;
                          setForm({ ...form, brochures: updated });
                        }}
                        className="mt-2 w-full border border-[hsl(var(--border))] rounded-lg px-2 py-1.5 text-sm"
                      />
                    </div>
                  ))}
                </div>
              )}
            </FormSection>

            {/* Community Images */}
            <FormSection title="Community Images">
              <UploadBox
                label="Upload community images"
                accept="image/*"
                multiple
                onChange={handleCommunityImages}
                icon="🖼️"
              />
              {form.community_images.length > 0 && (
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 mt-4">
                  {form.community_images.map((img, i) => (
                    <div
                      key={i}
                      className="border border-[hsl(var(--border))] rounded-2xl p-3 text-xs text-center bg-[hsl(var(--bg-secondary))]"
                    >
                      <img
                        src={img.file ? URL.createObjectURL(img.file) : img.url}
                        alt=""
                        className="w-14 h-14 rounded-xl object-cover mx-auto"
                      />
                      <input
                        type="text"
                        placeholder="Image name"
                        value={img.name}
                        onChange={(e) => {
                          const updated = [...form.community_images];
                          updated[i].name = e.target.value;
                          setForm({ ...form, community_images: updated });
                        }}
                        className="mt-2 w-full border border-[hsl(var(--border))] rounded-lg px-2 py-1.5 text-sm"
                      />
                    </div>
                  ))}
                </div>
              )}
            </FormSection>

            {/* Social Media */}
            <FormSection title="Social Media">
              <Input
                name="linkedin"
                label="LinkedIn URL"
                value={form.socials.linkedin}
                onChange={(e) =>
                  setForm({
                    ...form,
                    socials: { ...form.socials, linkedin: e.target.value },
                  })
                }
              />
              <Input
                name="instagram"
                label="Instagram URL"
                value={form.socials.instagram}
                onChange={(e) =>
                  setForm({
                    ...form,
                    socials: { ...form.socials, instagram: e.target.value },
                  })
                }
              />
              <Input
                name="facebook"
                label="Facebook URL"
                value={form.socials.facebook}
                onChange={(e) =>
                  setForm({
                    ...form,
                    socials: { ...form.socials, facebook: e.target.value },
                  })
                }
              />
              <Input
                name="youtube"
                label="YouTube URL"
                value={form.socials.youtube}
                onChange={(e) =>
                  setForm({
                    ...form,
                    socials: { ...form.socials, youtube: e.target.value },
                  })
                }
              />
            </FormSection>
          </div>

          <div className="sticky bottom-0 bg-[hsl(var(--card-bg))] border-t border-[hsl(var(--border))] px-8 py-5 shadow-lg">
            <button
              type="submit"
              className="w-full bg-[hsl(var(--accent))] hover:bg-[hsl(var(--accent-dark))] text-white dark:text-[#007979] py-3.5 rounded-xl font-semibold shadow-lg transition-all active:scale-[0.98]"
            >
              {isEdit ? "Update Staff Card" : "Save & Assign Card"}
            </button>
          </div>
        </form>

        {/* Preview */}
        {/* <div className="flex justify-center">
          <div className="w-full max-w-[380px] bg-[hsl(var(--card-bg))] rounded-3xl shadow-2xl overflow-hidden border border-[hsl(var(--border))]">
            <div className="relative h-40 bg-gradient-to-br from-[hsl(var(--accent)/0.2)] to-[hsl(var(--bg-secondary))]">
              {coverPreview && <img src={coverPreview} alt="Cover" className="w-full h-full object-cover" />}
              <div className="absolute -bottom-12 left-6">
                <div className="w-24 h-24 rounded-full border-4 border-[hsl(var(--card-bg))] shadow-xl overflow-hidden bg-[hsl(var(--card-bg))]">
                  {profilePreview ? (
                    <img src={profilePreview} alt="Profile" className="w-full h-full object-cover" />
                  ) : (
                    <div className="flex items-center justify-center h-full text-xs text-[hsl(var(--text-primary))]">Profile</div>
                  )}
                </div>
              </div>
            </div>

            <div className="pt-16 px-6 pb-8 space-y-6">
              <div>
                <h3 className="font-bold text-xl text-[hsl(var(--text-primary))]">{form.name || "Full Name"}</h3>
                <p className="text-sm text-[hsl(var(--text-muted))]">{form.designation || "Designation"}</p>
                {form.description && <div className="mt-3 text-sm leading-relaxed text-[hsl(var(--text-secondary))] whitespace-pre-line">{form.description}</div>}
              </div>

              <div className="space-y-4">
                {form.phone && <ContactRow icon={<Phone size={22} />} value={formatPhoneDisplay(form.phone)} />}
                {form.alternate_phone && <ContactRow icon={<Phone size={22} />} value={formatPhoneDisplay(form.alternate_phone)} />}
                {form.email && <ContactRow icon={<Mail size={22} />} value={form.email} />}
                {form.website && <ContactRow icon={<Globe size={22} />} value={form.website} />}
                {(form.address || form.city || form.state || form.country) && (
                  <ContactRow icon={<MapPin size={22} />} value={`${form.address ? `${form.address}, ` : ""}${form.city ? `${form.city}, ` : ""}${form.state ? `${form.state}, ` : ""}${form.country}`} />
                )}
              </div>

              {form.community_images?.length > 0 && (
                <>
                  <Divider />
                  <SectionTitle title="COMMUNITY" />
                  <div className="flex gap-5 flex-wrap">
                    {form.community_images.map((img, i) => (
                      <div key={i} className="text-xs text-center">
                        <div className="w-12 h-12 rounded-full bg-[hsl(var(--bg-secondary))] flex items-center justify-center text-xl border border-[hsl(var(--border))]">💬</div>
                        <div className="truncate w-16 mt-1.5 text-[hsl(var(--text-muted))]">{img.name || "Image"}</div>
                      </div>
                    ))}
                  </div>
                </>
              )}

              {(form.company_name || form.company_email || form.company_phone) && (
                <>
                  <Divider />
                  <SectionTitle title="COMPANY" />
                  <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-[hsl(var(--text-primary))]">
                    {form.company_name && <span className="font-semibold">{form.company_name}</span>}
                    {form.company_email && <span className="break-all">{form.company_email}</span>}
                    {form.company_phone && (
                      <span className="flex items-center gap-2">
                        <Phone size={15} className="text-[hsl(var(--accent))]" />
                        {formatPhoneDisplay(form.company_phone)}
                      </span>
                    )}
                  </div>
                </>
              )}

              {form.services?.length > 0 && (
                <>
                  <Divider />
                  <SectionTitle title="SERVICES" />
                  <div className="space-y-5 text-sm">
                    {parseServices(form.services).map((group, idx) => (
                      <div key={idx} className="space-y-2">
                        {group.heading && <h4 className="font-semibold uppercase tracking-wide">{group.heading}</h4>}
                        {group.items.length > 0 && (
                          <ul className="space-y-1 pl-5 list-disc marker:text-[hsl(var(--accent))]">
                            {group.items.map((item, i) => <li key={i}>{item}</li>)}
                          </ul>
                        )}
                      </div>
                    ))}
                  </div>
                </>
              )}

              {form.brochures?.length > 0 && (
                <>
                  <Divider />
                  <SectionTitle title="BROCHURES" />
                  {form.brochures.map((b, i) => (
                    <div key={i} className="text-sm text-[hsl(var(--accent))]">📄 {b.name || `Brochure ${i + 1}`}</div>
                  ))}
                </>
              )}

              {(form.socials.linkedin || form.socials.instagram || form.socials.facebook || form.socials.youtube || form.socials.whatsapp) && (
                <>
                  <Divider />
                  <div className="flex gap-6 pt-4 justify-center flex-wrap">
                    {form.socials.linkedin && <SocialIcon url={form.socials.linkedin} icon={<Linkedin size={20} />} color="bg-[#0A66C2]" />}
                    {form.socials.instagram && <SocialIcon url={form.socials.instagram} icon={<Instagram size={20} />} color="bg-gradient-to-br from-[#f94f76] via-[#c13584] to-[#833ab4]" />}
                    {form.socials.facebook && <SocialIcon url={form.socials.facebook} icon={<Facebook size={20} />} color="bg-[#1877F2]" />}
                    {form.socials.youtube && <SocialIcon url={form.socials.youtube} icon={<Youtube size={20} />} color="bg-[#FF0000]" />}
                    {form.socials.whatsapp && (
                      <a href={`https://wa.me/${form.phone_code.replace(/\D/g, "")}${form.socials.whatsapp.replace(/\D/g, "")}`} target="_blank" rel="noopener noreferrer" className="w-11 h-11 rounded-full bg-[#25D366] flex items-center justify-center hover:scale-110 transition">
                        <img src="/assets/whatsapp.png" alt="WA" className="w-7 h-7" />
                      </a>
                    )}
                  </div>
                </>
              )}
            </div>
          </div>
        </div> */}

        {/* PREVIEW */}
        {/* <div className="flex justify-center">
          <div className="w-full max-w-[380px] bg-[hsl(var(--card-bg))] rounded-3xl shadow-2xl overflow-hidden border border-[hsl(var(--border))]">
            <div className="relative h-40 bg-gradient-to-br from-[hsl(var(--accent)/0.2)] to-[hsl(var(--bg-secondary))]">
              {coverPreview && <img src={coverPreview} alt="Cover" className="w-full h-full object-cover" />}
              <div className="absolute -bottom-12 left-6">
                <div className="w-24 h-24 rounded-full border-4 border-[hsl(var(--card-bg))] shadow-xl overflow-hidden bg-[hsl(var(--card-bg))]">
                  {profilePreview ? (
                    <img src={profilePreview} alt="Profile" className="w-full h-full object-cover" />
                  ) : (
                    <div className="flex items-center justify-center h-full text-xs text-[hsl(var(--text-primary))]">Profile</div>
                  )}
                </div>
              </div>
            </div>

            <div className="pt-16 px-6 pb-8 space-y-6">
              <div>
                <h3 className="font-bold text-xl text-[hsl(var(--text-primary))]">{form.name || "Full Name"}</h3>
                <p className="text-sm text-[hsl(var(--text-muted))]">{form.designation || "Designation"}</p>
                {form.description && (
                  <div className="mt-3 text-sm leading-relaxed text-[hsl(var(--text-secondary))] whitespace-pre-line">
                    {form.description}
                  </div>
                )}
              </div>

              <div className="space-y-4">
                {form.phone && <ContactRow icon={<Phone size={22} />} value={formatPhoneDisplay(form.phone)} />}
                {form.alternate_phone && <ContactRow icon={<Phone size={22} />} value={formatPhoneDisplay(form.alternate_phone)} />}
                {form.email && <ContactRow icon={<Mail size={22} />} value={form.email} />}
                {form.website && <ContactRow icon={<Globe size={22} />} value={form.website} />}
              </div>

              {form.community_images?.length > 0 && (
                <>
                  <Divider />
                  <SectionTitle title="COMMUNITY" />
                  <div className="flex gap-5 flex-wrap">
                    {form.community_images.map((img, i) => (
                      <div key={i} className="text-xs text-center">
                        <div className="w-12 h-12 rounded-full bg-[hsl(var(--bg-secondary))] flex items-center justify-center text-xl border border-[hsl(var(--border))]">💬</div>
                        <div className="truncate w-16 mt-1.5 text-[hsl(var(--text-muted))]">{img.name || "Image"}</div>
                      </div>
                    ))}
                  </div>
                </>
              )}

              {(form.company_name || form.company_email || form.company_phone) && (
                <>
                  <Divider />
                  <SectionTitle title="COMPANY" />
                  <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-[hsl(var(--text-primary))]">
                    {form.company_name && <span className="font-semibold">{form.company_name}</span>}
                    {form.company_email && <span className="break-all">{form.company_email}</span>}
                    {form.company_phone && (
                      <span className="flex items-center gap-2">
                        <Phone size={15} className="text-[hsl(var(--accent))]" />
                        {formatPhoneDisplay(form.company_phone)}
                      </span>
                    )}
                  </div>
                </>
              )}

              {form.services?.length > 0 && (
                <>
                  <Divider />
                  <SectionTitle title="SERVICES" />
                  <div className="space-y-5 text-sm">
                    {parseServices(form.services).map((group, idx) => (
                      <div key={idx} className="space-y-2">
                        {group.heading && <h4 className="font-semibold uppercase tracking-wide">{group.heading}</h4>}
                        {group.items.length > 0 && (
                          <ul className="space-y-1 pl-5 list-disc marker:text-[hsl(var(--accent))]">
                            {group.items.map((item, i) => <li key={i}>{item}</li>)}
                          </ul>
                        )}
                      </div>
                    ))}
                  </div>
                </>
              )}

              {form.brochures?.length > 0 && (
                <>
                  <Divider />
                  <SectionTitle title="BROCHURES" />
                  {form.brochures.map((b, i) => (
                    <div key={i} className="text-sm text-[hsl(var(--accent))]">📄 {b.name || `Brochure ${i + 1}`}</div>
                  ))}
                </>
              )}

              {(form.socials.linkedin || form.socials.instagram || form.socials.facebook || form.socials.youtube || form.socials.whatsapp) && (
                <>
                  <Divider />
                  <div className="flex gap-6 pt-4 justify-center flex-wrap">
                    {form.socials.linkedin && <SocialIcon url={form.socials.linkedin} icon={<Linkedin size={20} />} color="bg-[#0A66C2]" />}
                    {form.socials.instagram && <SocialIcon url={form.socials.instagram} icon={<Instagram size={20} />} color="bg-gradient-to-br from-[#f94f76] via-[#c13584] to-[#833ab4]" />}
                    {form.socials.facebook && <SocialIcon url={form.socials.facebook} icon={<Facebook size={20} />} color="bg-[#1877F2]" />}
                    {form.socials.youtube && <SocialIcon url={form.socials.youtube} icon={<Youtube size={20} />} color="bg-[#FF0000]" />}
                    {form.socials.whatsapp && (
                      <a href={`https://wa.me/${form.socials.whatsapp.replace(/\D/g, "")}`} target="_blank" rel="noopener noreferrer" className="w-11 h-11 rounded-full bg-[#25D366] flex items-center justify-center hover:scale-110 transition">
                        <img src="/assets/whatsapp.png" alt="WA" className="w-7 h-7" />
                      </a>
                    )}
                  </div>
                </>
              )}
              </div>
          </div> 
     </div>*/}

        {/* Preview Section */}
        <div className="flex justify-center">
          <div className="w-full max-w-[380px] bg-[hsl(var(--card-bg))] rounded-3xl shadow-2xl overflow-hidden border border-[hsl(var(--border))]">
            <div className="relative h-40 bg-gradient-to-br from-[hsl(var(--accent)/0.2)] to-[hsl(var(--bg-secondary))]">
              {coverPreview && (
                <img
                  src={coverPreview}
                  alt="Cover"
                  className="w-full h-full object-cover"
                />
              )}
              <div className="absolute -bottom-12 left-6">
                <div className="w-24 h-24 rounded-full border-4 border-[hsl(var(--card-bg))] shadow-xl overflow-hidden bg-[hsl(var(--card-bg))]">
                  {profilePreview ? (
                    <img
                      src={profilePreview}
                      alt="Profile"
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="flex items-center justify-center h-full text-xs text-[hsl(var(--text-primary))]">
                      Profile
                    </div>
                  )}
                </div>
              </div>
            </div>

            <div className="pt-16 px-6 pb-8 space-y-6">
              <div>
                <h3 className="font-bold text-xl text-[hsl(var(--text-primary))]">
                  {form.name || "Full Name"}
                </h3>
                <p className="text-sm text-[hsl(var(--text-muted))]">
                  {form.designation || "Designation"}
                </p>
                {form.description && (
                  <div className="mt-3 text-sm leading-relaxed text-[hsl(var(--text-secondary))] whitespace-pre-line">
                    {form.description}
                  </div>
                )}
              </div>

              {/* Contact Section */}
              <div className="space-y-4">
                {form.phone && (
                  <ContactRow
                    icon={<Phone size={22} />}
                    value={formatPhoneDisplay(form.phone)}
                  />
                )}
                {form.alternate_phone && (
                  <ContactRow
                    icon={<Phone size={22} />}
                    value={formatPhoneDisplay(form.alternate_phone)}
                  />
                )}

                {/* Additional Phones */}

                {form.email && (
                  <ContactRow icon={<Mail size={22} />} value={form.email} />
                )}
                {form.website && (
                  <ContactRow icon={<Globe size={22} />} value={form.website} />
                )}

                {/* Location - Added below Website */}
                {(form.address || form.city || form.state || form.country) && (
                  <ContactRow
                    icon={<MapPin size={22} />}
                    value={`${form.address ? `${form.address}, ` : ""}${form.city ? `${form.city}, ` : ""}${form.state ? `${form.state}, ` : ""}${form.country}`}
                  />
                )}
              </div>

              {/* Community Section */}
              {form.community_images?.length > 0 && (
                <>
                  <Divider />
                  <SectionTitle title="COMMUNITY" />
                  <div className="flex gap-5 flex-wrap">
                    {form.community_images.map((img, i) => (
                      <div key={i} className="text-xs text-center">
                        <div className="w-12 h-12 rounded-full bg-[hsl(var(--bg-secondary))] flex items-center justify-center text-xl border border-[hsl(var(--border))]">
                          💬
                        </div>
                        <div className="truncate w-16 mt-1.5 text-[hsl(var(--text-muted))]">
                          {img.name || "Image"}
                        </div>
                      </div>
                    ))}
                  </div>
                </>
              )}

              {/* Company Section - Improved Spacing + Additional Phones */}
              {(form.company_name ||
                form.company_email ||
                form.company_phone) && (
                <>
                  <Divider />
                  <SectionTitle title="COMPANY" />
                  <div className="space-y-3 text-sm">
                    {form.company_name && (
                      <div className="font-semibold">{form.company_name}</div>
                    )}

                    {form.company_email && (
                      <ContactRow
                        icon={<Mail size={18} />}
                        value={form.company_email}
                      />
                    )}

                    {form.company_phone && (
                      <ContactRow
                        icon={<Phone size={18} />}
                        value={formatPhoneDisplay(form.company_phone)}
                      />
                    )}

                    {/* Additional Company Phones (if you want to show them) */}
                    {form.additional_phones &&
                      form.additional_phones.map(
                        (ph, index) =>
                          ph && (
                            <ContactRow
                              key={index}
                              icon={<Phone size={22} />}
                              value={formatPhoneDisplay(ph)}
                            />
                          ),
                      )}
                  </div>
                </>
              )}

              {/* Services, Brochures, Socials - unchanged */}
              {form.services?.length > 0 && (
                <>
                  <Divider />
                  <SectionTitle title="SERVICES" />
                  <div className="space-y-5 text-sm">
                    {parseServices(form.services).map((group, idx) => (
                      <div key={idx} className="space-y-2">
                        {group.heading && (
                          <h4 className="font-semibold uppercase tracking-wide">
                            {group.heading}
                          </h4>
                        )}
                        {group.items.length > 0 && (
                          <ul className="space-y-1 pl-5 list-disc marker:text-[hsl(var(--accent))]">
                            {group.items.map((item, i) => (
                              <li key={i}>{item}</li>
                            ))}
                          </ul>
                        )}
                      </div>
                    ))}
                  </div>
                </>
              )}

              {form.brochures?.length > 0 && (
                <>
                  <Divider />
                  <SectionTitle title="BROCHURES" />
                  {form.brochures.map((b, i) => (
                    <div key={i} className="text-sm text-[hsl(var(--accent))]">
                      📄 {b.name || `Brochure ${i + 1}`}
                    </div>
                  ))}
                </>
              )}

              {(form.socials.linkedin ||
                form.socials.instagram ||
                form.socials.facebook ||
                form.socials.youtube ||
                form.socials.whatsapp) && (
                <>
                  <Divider />
                  <div className="flex gap-6 pt-4 justify-center flex-wrap">
                    {form.socials.linkedin && (
                      <SocialIcon
                        url={form.socials.linkedin}
                        icon={<Linkedin size={20} />}
                        color="bg-[#0A66C2]"
                      />
                    )}
                    {form.socials.instagram && (
                      <SocialIcon
                        url={form.socials.instagram}
                        icon={<Instagram size={20} />}
                        color="bg-gradient-to-br from-[#f94f76] via-[#c13584] to-[#833ab4]"
                      />
                    )}
                    {form.socials.facebook && (
                      <SocialIcon
                        url={form.socials.facebook}
                        icon={<Facebook size={20} />}
                        color="bg-[#1877F2]"
                      />
                    )}
                    {form.socials.youtube && (
                      <SocialIcon
                        url={form.socials.youtube}
                        icon={<Youtube size={20} />}
                        color="bg-[#FF0000]"
                      />
                    )}
                    {form.socials.whatsapp && (
                      <a
                        href={`https://wa.me/${form.phone_code.replace(/\D/g, "")}${form.socials.whatsapp.replace(/\D/g, "")}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-11 h-11 rounded-full bg-[#25D366] flex items-center justify-center hover:scale-110 transition"
                      >
                        <img
                          src="/assets/whatsapp.png"
                          alt="WA"
                          className="w-12 h-12"
                        />
                      </a>
                    )}
                  </div>
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    </AdminLayout>
  );
}

/* ====================== HELPER COMPONENTS ====================== */

function FormSection({ title, subtitle, children }) {
  return (
    <div className="space-y-5">
      <div>
        <h4 className="text-sm font-semibold text-[hsl(var(--text-primary))]">
          {title}
        </h4>
        {subtitle && (
          <p className="text-xs text-[hsl(var(--text-muted))] mt-1">
            {subtitle}
          </p>
        )}
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">{children}</div>
    </div>
  );
}

function Input({ label, ...props }) {
  return (
    <div>
      <label className="text-xs font-medium text-[hsl(var(--text-muted))] mb-1.5 block">
        {label}
      </label>
      <input
        {...props}
        className="w-full px-4 py-3 rounded-xl border border-[hsl(var(--border))] bg-[hsl(var(--card-bg))] text-[hsl(var(--text-primary))] focus:border-[hsl(var(--accent))] focus:ring-2 focus:ring-[hsl(var(--accent)/0.3)] outline-none transition-all"
      />
    </div>
  );
}

function PhoneInput({ label, prefix, ...props }) {
  return (
    <div>
      <label className="text-xs font-medium text-[hsl(var(--text-muted))] mb-1.5 block">
        {label}
      </label>
      <div className="flex">
        <span className="px-4 py-3 rounded-l-xl border border-r-0 border-[hsl(var(--border))] bg-[hsl(var(--bg-secondary))] text-[hsl(var(--text-primary))] font-semibold">
          {prefix}
        </span>
        <input
          {...props}
          className="w-full px-4 py-3 rounded-r-xl border border-[hsl(var(--border))] bg-[hsl(var(--card-bg))] text-[hsl(var(--text-primary))] focus:border-[hsl(var(--accent))] focus:ring-2 focus:ring-[hsl(var(--accent)/0.3)] outline-none transition-all"
        />
      </div>
    </div>
  );
}

function Select({ label, options = [], ...props }) {
  return (
    <div>
      <label className="text-xs font-medium text-[hsl(var(--text-muted))] mb-1.5 block">
        {label}
      </label>
      <select
        {...props}
        className="w-full px-4 py-3 rounded-xl border border-[hsl(var(--border))] bg-[hsl(var(--card-bg))] text-[hsl(var(--text-primary))] focus:border-[hsl(var(--accent))] focus:ring-2 focus:ring-[hsl(var(--accent)/0.3)] outline-none transition-all"
      >
        <option value="">Select</option>
        {options.map((item) => (
          <option key={item} value={item}>
            {item}
          </option>
        ))}
      </select>
    </div>
  );
}

function Textarea({ label, ...props }) {
  return (
    <div>
      <label className="text-xs font-medium text-[hsl(var(--text-muted))] mb-1.5 block">
        {label}
      </label>
      <textarea
        {...props}
        className="w-full px-4 py-3 rounded-xl border border-[hsl(var(--border))] bg-[hsl(var(--card-bg))] text-[hsl(var(--text-primary))] focus:border-[hsl(var(--accent))] focus:ring-2 focus:ring-[hsl(var(--accent)/0.3)] outline-none resize-y"
      />
    </div>
  );
}

function UploadBox({ label, icon, ...props }) {
  return (
    <label className="cursor-pointer block">
      <div className="border-2 border-dashed border-[hsl(var(--border))] rounded-2xl p-8 flex flex-col items-center gap-3 hover:border-[hsl(var(--accent))] hover:bg-[hsl(var(--accent)/0.08)] transition-all">
        <div className="w-14 h-14 rounded-xl bg-[hsl(var(--bg-secondary))] flex items-center justify-center text-2xl text-[hsl(var(--accent))]">
          {icon}
        </div>
        <div className="text-sm font-medium">{label}</div>
        <div className="text-xs text-[hsl(var(--text-muted))]">
          (Click or drag files)
        </div>
      </div>
      <input type="file" className="hidden" {...props} />
    </label>
  );
}

function ContactRow({ icon, value }) {
  return (
    <div className="flex items-center gap-3 bg-[hsl(var(--bg-secondary))] rounded-xl px-4 py-3 text-sm border border-[hsl(var(--border))]">
      <span className="text-[hsl(var(--accent))]">{icon}</span>
      <span className="truncate">{value}</span>
    </div>
  );
}

function Divider() {
  return <div className="h-px bg-[hsl(var(--border))] my-5" />;
}

function SectionTitle({ title }) {
  return (
    <div className="text-xs font-semibold text-[hsl(var(--text-muted))] tracking-wider uppercase">
      {title}
    </div>
  );
}

function SocialIcon({ url, icon, color }) {
  return (
    <a
      href={url.startsWith("http") ? url : `https://${url}`}
      target="_blank"
      rel="noopener noreferrer"
      className={`w-11 h-11 rounded-full ${color} text-white flex items-center justify-center shadow-md hover:scale-110 transition-transform`}
    >
      {icon}
    </a>
  );
}
