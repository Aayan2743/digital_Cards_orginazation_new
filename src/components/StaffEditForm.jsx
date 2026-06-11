// src/components/StaffEditForm.jsx
import { useState, useEffect } from "react";
import UserLayout from "./layout/user/UserLayout";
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
  FileText,
  ImageIcon,
  Plus,
  Trash2,
  X,
  MapPin,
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
      "Andhra Pradesh": ["Vijayawada", "Visakhapatnam", "Guntur"],
      Delhi: ["New Delhi", "Delhi"],
      Gujarat: ["Ahmedabad", "Surat", "Vadodara"],
      Rajasthan: ["Jaipur", "Udaipur", "Jodhpur"],
      "Uttar Pradesh": ["Lucknow", "Noida", "Kanpur"],
      "West Bengal": ["Kolkata", "Howrah"],
    },
  },
};

  export default function StaffCardForm() {
  const [form, setForm] = useState({
    name: "",
    designation: "",
    description: "",
    country: "",
    phone_code: "+91",
    state: "",
    city: "",
    address: "",
    pincode: "",
    phone: "",
    alternate_phone: "",
    additional_phones: [],
    email: "",
    website: "",
    company_name: "",
    company_phone: "",
    company_email: "",
    services: [],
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
  const [loadingLocation, setLoadingLocation] = useState(false);

  const countries = Object.keys(countryData);
  const states = Object.keys(countryData[form.country]?.states || {});
  const cities = countryData[form.country]?.states?.[form.state] || [];

  const cleanPhone = (value) => {
    if (!value) return "";
    const digits = String(value).replace(/\D/g, "");

    if (digits.startsWith("91") && digits.length > 10) {
      return digits.slice(2, 12);
    }

    return digits.slice(-10);
  };

  const formatPhoneDisplay = (digits) => {
    if (!digits) return "";
    return `${form.phone_code} ${cleanPhone(digits)}`;
  };

  const normalizeServices = (services = []) => {
    if (!Array.isArray(services)) return [];

    if (
      services.length &&
      typeof services[0] === "object" &&
      services[0].items
    ) {
      return services.map((group) => ({
        heading: group.heading || "",
        items: Array.isArray(group.items) ? group.items : [""],
      }));
    }

    if (services.length && typeof services[0] === "object") {
      return services.map((service) => ({
        heading: service.heading || service.service_name || "",
        items: service.items || [service.description || ""],
      }));
    }

    return services.map((service) => ({
      heading: service || "",
      items: [""],
    }));
  };

  useEffect(() => {
    const fetchMyCard = async () => {
      try {
        const res = await api.get("/orginazation-dashboard/my-staff-card");

        if (!res.data.success) return;

        const data = res.data.data;
        const selectedCountry = data.country || "India";
        const selectedCode =
          data.phone_code || countryData[selectedCountry]?.code || "+91";

        // Parse additional_phones - it might be a JSON string
        let parsedAdditionalPhones = [];
        if (data.additional_phones) {
          try {
            parsedAdditionalPhones = typeof data.additional_phones === 'string'
              ? JSON.parse(data.additional_phones)
              : data.additional_phones;
            if (!Array.isArray(parsedAdditionalPhones)) {
              parsedAdditionalPhones = [];
            }
          } catch (e) {
            console.error('Error parsing additional_phones:', e);
            parsedAdditionalPhones = [];
          }
        }

        // Parse services - service_details might be JSON strings
        let parsedServices = [];
        if (Array.isArray(data.services)) {
          parsedServices = data.services.map(service => {
            if (typeof service.service_details === 'string') {
              try {
                return JSON.parse(service.service_details);
              } catch (e) {
                console.error('Error parsing service_details:', e);
                return { heading: '', items: [] };
              }
            }
            return service;
          });
        }

        setForm({
          name: data.name || "",
          designation: data.designation || "",
          description: data.bio || data.description || "",
          country: selectedCountry,
          phone_code: selectedCode,
          state: data.state || "",
          city: data.city || "",
          address: data.address || "",
          pincode: data.pincode || "",
          phone: cleanPhone(data.phone || ""),
          alternate_phone: cleanPhone(data.alternate_phone || ""),
          additional_phones: parsedAdditionalPhones.map((phone) => cleanPhone(phone)),
          email: data.email || "",
          website: data.website || "",
          company_name: data.company_name || "",
          company_email: data.company_email || "",
          company_phone: cleanPhone(data.company_phone || ""),
          services: normalizeServices(parsedServices || []),
          profile_image: null,
          cover_image: null,
          brochures: data.brochures || [],
          community_images: data.community_images || [],
          socials: {
            linkedin: data.linkedin || "",
            instagram: data.instagram || "",
            facebook: data.facebook || "",
            youtube: data.youtube || "",
            whatsapp: cleanPhone(data.whatsapp || data.WhatsApp || ""),
          },
        });

        setProfilePreview(data.profile_image_url || null);
        setCoverPreview(data.cover_image_url || null);
        setRemoveProfile(false);
        setRemoveCover(false);
      } catch (error) {
        console.error(error);
      }
    };

    fetchMyCard();
  }, []);

  const handlePincodeChange = async (e) => {
    const value = e.target.value;
    setForm((prev) => ({ ...prev, pincode: value }));

    // Fetch location data when pincode is 6 digits
    if (value.length === 6) {
      setLoadingLocation(true);
      try {
        const response = await fetch(
          `https://api.postalpincode.in/pincode/${value}`
        );
        const data = await response.json();

        if (data[0]?.Status === "Success" && data[0]?.PostOffice?.[0]) {
          const location = data[0].PostOffice[0];
          setForm((prev) => ({
            ...prev,
            country: location.Country || "",
            state: location.State || "",
            city: location.District || "",
          }));
        }
      } catch (error) {
        console.error("Error fetching pincode data:", error);
      } finally {
        setLoadingLocation(false);
      }
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;

    if (name === "country") {
      setForm((prev) => ({
        ...prev,
        country: value,
        phone_code: countryData[value]?.code || "+91",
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

  const removeAdditionalPhone = (index) => {
    setForm((prev) => ({
      ...prev,
      additional_phones: prev.additional_phones.filter((_, i) => i !== index),
    }));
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

    if (updated[groupIndex].items.length === 0) {
      updated[groupIndex].items = [""];
    }

    setForm((prev) => ({ ...prev, services: updated }));
  };

  const removeServiceGroup = (groupIndex) => {
    setForm((prev) => ({
      ...prev,
      services: prev.services.filter((_, i) => i !== groupIndex),
    }));
  };

  const parseServices = (services) => {
    return services
      .map((group) => ({
        heading: group.heading || "",
        items: (group.items || []).filter((item) => item.trim() !== ""),
      }))
      .filter((group) => group.heading || group.items.length > 0);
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

    if (newFiles.length + currentCount > 5) {
      errorAlert("Limit Reached", "Maximum 5 community images allowed");
      return;
    }

    const formatted = newFiles.map((file) => ({ file, name: "" }));

    setForm((prev) => ({
      ...prev,
      community_images: [...prev.community_images, ...formatted],
    }));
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
      formData.append("country", form.country || "");
      formData.append("phone_code", form.phone_code || "");
      formData.append("state", form.state || "");
      formData.append("city", form.city || "");
      formData.append("address", form.address || "");
      formData.append("pincode", form.pincode || "");
      formData.append("phone", form.phone || "");
      formData.append("alternate_phone", form.alternate_phone || "");

      form.additional_phones.forEach((phone) => {
        if (phone) formData.append("additional_phones[]", phone);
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

      if (form.profile_image) {
        formData.append("profile_image", form.profile_image);
      }

      if (form.cover_image) {
        formData.append("cover_image", form.cover_image);
      }

      form.brochures.forEach((brochure) => {
        if (brochure.file) {
          formData.append("brochures[]", brochure.file);
          formData.append("brochure_names[]", brochure.name || "");
        }
      });

      form.community_images.forEach((image) => {
        if (image.file) {
          formData.append("community_images[]", image.file);
          formData.append("community_names[]", image.name || "");
        }
      });

      const res = await api.post(
        "/orginazation-dashboard/update-my-staff-card",
        formData,
        { headers: { "Content-Type": "multipart/form-data" } },
      );

      successAlert("Success!", res.data.message);
    } catch (error) {
      console.error(error);
      errorAlert(
        "Error",
        error.response?.data?.message || "Something went wrong",
      );
    }
  };

  return (
    <UserLayout>
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-10 p-4 md:p-6 lg:p-8">
        <form
          onSubmit={handleSubmit}
          className="bg-[hsl(var(--card-bg))] rounded-3xl shadow-2xl border border-[hsl(var(--border))] overflow-hidden"
        >
          <div className="px-8 py-6 border-b border-[hsl(var(--border))] bg-[hsl(var(--bg-secondary)/0.6)]">
            <h2 className="text-2xl font-semibold text-[hsl(var(--text-primary))]">
              Edit Staff Card
            </h2>
            <p className="text-sm text-[hsl(var(--text-muted))] mt-1">
              Fill staff details and instantly preview the digital card
            </p>
          </div>

          <div className="p-8 space-y-10">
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

            <FormSection title="Company Details">
              <Input
                name="company_name"
                label="Company Name"
                value={form.company_name}
                onChange={handleChange}
              />

              <div>
                <label className="text-xs font-medium text-[hsl(var(--text-muted))] mb-1.5 block">
                  Company Email <span className="text-red-500">*</span>
                </label>
                <Input
                  name="company_email"
                  type="email"
                  value={form.company_email}
                  onChange={handleChange}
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

            <FormSection title="Location Details">
              <div>
                <label className="text-xs font-medium text-[hsl(var(--text-muted))] mb-1.5 block">
                  Pincode <span className="text-[hsl(var(--accent))]">(Auto-fill location)</span>
                </label>
                <input
                  type="text"
                  name="pincode"
                  value={form.pincode}
                  onChange={handlePincodeChange}
                  maxLength={6}
                  placeholder="Enter 6-digit pincode"
                  className="w-full px-4 py-3 rounded-xl border border-[hsl(var(--border))] bg-[hsl(var(--card-bg))] text-[hsl(var(--text-primary))] placeholder-[hsl(var(--text-muted))] focus:border-[hsl(var(--accent))] focus:ring-2 focus:ring-[hsl(var(--accent)/0.3)] outline-none transition-all"
                />
                {loadingLocation && (
                  <p className="text-xs text-[hsl(var(--accent))] mt-1">
                    Fetching location data...
                  </p>
                )}
              </div>

              <Input
                name="country"
                label="Country"
                value={form.country}
                onChange={handleChange}
                placeholder="Country"
              />

              <Input
                name="state"
                label="State"
                value={form.state}
                onChange={handleChange}
                placeholder="State"
              />

              <Input
                name="city"
                label="City"
                value={form.city}
                onChange={handleChange}
                placeholder="City"
              />
            </FormSection>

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
                label="Phone Number"
                prefix={form.phone_code}
                value={form.phone}
                onChange={handleChange}
              />

              {form.additional_phones.map((phone, index) => (
                <div key={index} className="flex gap-2">
                  <PhoneInput
                    label={`Additional Phone ${index + 1}`}
                    prefix={form.phone_code}
                    value={phone}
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
                <Plus size={18} /> Add Phone
              </button>
            </FormSection>

            <FormSection title="Services">
              <div className="space-y-5 sm:space-y-8">
                {form.services.map((group, groupIndex) => (
                  <div
                    key={groupIndex}
                    className="border border-[hsl(var(--border))] rounded-2xl p-4 sm:p-6 bg-[hsl(var(--bg-secondary)/0.3)]"
                  >
                    <div className="flex items-center justify-between gap-3 mb-4">
                      <label className="text-sm font-medium text-[hsl(var(--text-muted))]">
                        Service Group {groupIndex + 1}
                      </label>

                      <button
                        type="button"
                        onClick={() => removeServiceGroup(groupIndex)}
                        className="shrink-0 w-9 h-9 rounded-full flex items-center justify-center text-red-500 hover:text-red-600 hover:bg-red-50 transition"
                      >
                        <Trash2 size={18} />
                      </button>
                    </div>

                    <Input
                      label="Heading"
                      value={group.heading || ""}
                      onChange={(e) =>
                        updateServiceHeading(groupIndex, e.target.value)
                      }
                      placeholder="Heading in UPPERCASE recommended"
                    />

                    <div className="mt-5">
                      <label className="text-xs font-medium text-[hsl(var(--text-muted))] mb-2 block">
                        Sub Services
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
                            className="w-full px-4 py-3 rounded-xl border border-[hsl(var(--border))] bg-[hsl(var(--card-bg))] text-[hsl(var(--text-primary))] outline-none focus:border-[hsl(var(--accent))] focus:ring-2 focus:ring-[hsl(var(--accent)/0.25)]"
                            placeholder="Sub service description..."
                          />

                          <button
                            type="button"
                            onClick={() =>
                              removeSubService(groupIndex, itemIndex)
                            }
                            className="w-full sm:w-12 h-11 rounded-xl flex items-center justify-center text-red-500 hover:text-red-600 hover:bg-red-50 border border-red-100 sm:border-transparent transition"
                          >
                            <Trash2 size={18} />
                          </button>
                        </div>
                      ))}

                      <button
                        type="button"
                        onClick={() => addSubService(groupIndex)}
                        className="w-full sm:w-auto flex items-center justify-center gap-2 text-sm text-[hsl(var(--accent))] hover:text-[hsl(var(--accent-dark))] mt-4 px-4 py-2.5 rounded-xl border border-dashed border-[hsl(var(--accent)/0.45)] hover:bg-[hsl(var(--accent)/0.08)] transition"
                      >
                        <Plus size={16} /> Add Sub Service
                      </button>
                    </div>
                  </div>
                ))}

                <button
                  type="button"
                  onClick={addServiceGroup}
                  className="w-full flex items-center justify-center gap-2 px-4 sm:px-6 py-3.5 border border-dashed border-[hsl(var(--accent))] text-[hsl(var(--accent))] hover:bg-[hsl(var(--accent)/0.08)] rounded-2xl transition-all text-sm sm:text-base"
                >
                  <Plus size={20} /> Add New Service Group
                </button>
              </div>
            </FormSection>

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
                  {form.brochures.map((brochure, index) => (
                    <div
                      key={index}
                      className="border border-[hsl(var(--border))] rounded-2xl p-3 text-xs text-center bg-[hsl(var(--bg-secondary))]"
                    >
                      <div className="w-14 h-14 mx-auto rounded-xl bg-rose-900/40 flex items-center justify-center text-xl text-rose-400">
                        📄
                      </div>
                      <input
                        type="text"
                        placeholder="Brochure name"
                        value={brochure.name}
                        onChange={(e) => {
                          const updated = [...form.brochures];
                          updated[index].name = e.target.value;
                          setForm({ ...form, brochures: updated });
                        }}
                        className="mt-2 w-full border border-[hsl(var(--border))] rounded-lg px-2 py-1.5 text-sm bg-[hsl(var(--card-bg))] text-[hsl(var(--text-primary))]"
                      />
                    </div>
                  ))}
                </div>
              )}
            </FormSection>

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
                  {form.community_images.map((image, index) => (
                    <div
                      key={index}
                      className="border border-[hsl(var(--border))] rounded-2xl p-3 text-xs text-center bg-[hsl(var(--bg-secondary))]"
                    >
                      <img
                        src={
                          image.file
                            ? URL.createObjectURL(image.file)
                            : image.url
                        }
                        alt=""
                        className="w-14 h-14 rounded-xl object-cover mx-auto"
                      />
                      <input
                        type="text"
                        placeholder="Image name"
                        value={image.name}
                        onChange={(e) => {
                          const updated = [...form.community_images];
                          updated[index].name = e.target.value;
                          setForm({ ...form, community_images: updated });
                        }}
                        className="mt-2 w-full border border-[hsl(var(--border))] rounded-lg px-2 py-1.5 text-sm bg-[hsl(var(--card-bg))] text-[hsl(var(--text-primary))]"
                      />
                    </div>
                  ))}
                </div>
              )}
            </FormSection>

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
              className="w-full bg-[hsl(var(--accent))] hover:bg-[hsl(var(--accent-dark))] text-white dark:text-[#032A33] py-3.5 rounded-xl font-semibold shadow-lg transition-all active:scale-[0.98]"
            >
              Update Staff Card
            </button>
          </div>
        </form>

        <div className="flex justify-center">
          <div className="w-full max-w-[380px] bg-[hsl(var(--card-bg))] rounded-3xl shadow-2xl overflow-hidden border border-[hsl(var(--border))]">
            {(coverPreview || profilePreview) && (
              <div className="relative h-40 bg-gradient-to-br from-[hsl(var(--accent)/0.2)] to-[hsl(var(--bg-secondary))]">
                {coverPreview && (
                  <img
                    src={coverPreview}
                    alt="Cover"
                    className="w-full h-full object-cover"
                  />
                )}

                {profilePreview && (
                  <div className="absolute -bottom-12 left-6">
                    <div className="w-24 h-24 rounded-full border-4 border-[hsl(var(--card-bg))] shadow-xl overflow-hidden bg-[hsl(var(--card-bg))]">
                      <img
                        src={profilePreview}
                        alt="Profile"
                        className="w-full h-full object-cover"
                      />
                    </div>
                  </div>
                )}
              </div>
            )}

            <div
              className={`px-6 pb-8 space-y-6 ${
                coverPreview || profilePreview ? "pt-16" : "pt-8"
              }`}
            >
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

              <div className="space-y-4">
                {form.phone && (
                  <ContactRow
                    icon={<Phone size={22} />}
                    value={formatPhoneDisplay(form.phone)}
                  />
                )}

                {form.additional_phones.map(
                  (phone, index) =>
                    phone && (
                      <ContactRow
                        key={index}
                        icon={<Phone size={22} />}
                        value={formatPhoneDisplay(phone)}
                      />
                    ),
                )}

                {form.email && (
                  <ContactRow icon={<Mail size={22} />} value={form.email} />
                )}

                {form.website && (
                  <ContactRow icon={<Globe size={22} />} value={form.website} />
                )}

                {(form.address || form.city || form.state || form.country) && (
                  <ContactRow
                    icon={<MapPin size={22} />}
                    value={`${form.address ? `${form.address}, ` : ""}${
                      form.city ? `${form.city}, ` : ""
                    }${form.state ? `${form.state}, ` : ""}${form.country}`}
                  />
                )}
              </div>

              {(form.company_name ||
                form.company_email ||
                form.company_phone) && (
                <>
                  <Divider />
                  <SectionTitle title="COMPANY" />

                  <div className="space-y-3 text-sm">
                    {form.company_name && (
                      <div className="font-semibold text-[hsl(var(--text-primary))]">
                        {form.company_name}
                      </div>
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

                    {form.alternate_phone && (
                      <ContactRow
                        icon={<Phone size={22} />}
                        value={formatPhoneDisplay(form.alternate_phone)}
                      />
                    )}
                  </div>
                </>
              )}

              {form.services?.length > 0 && (
                <>
                  <Divider />
                  <SectionTitle title="SERVICES" />

                  <div className="space-y-5 text-sm">
                    {parseServices(form.services).map((group, index) => (
                      <div key={index} className="space-y-2">
                        {group.heading && (
                          <h4 className="font-semibold uppercase tracking-wide text-[hsl(var(--text-primary))]">
                            {group.heading}
                          </h4>
                        )}

                        {group.items.length > 0 && (
                          <ul className="space-y-1 pl-5 list-disc marker:text-[hsl(var(--accent))] text-[hsl(var(--text-secondary))]">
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

                  {form.brochures.map((brochure, index) => (
                    <div
                      key={index}
                      className="text-sm text-[hsl(var(--accent))]"
                    >
                      📄 {brochure.name || `Brochure ${index + 1}`}
                    </div>
                  ))}
                </>
              )}

              {form.community_images?.length > 0 && (
                <>
                  <Divider />
                  <SectionTitle title="COMMUNITY" />

                  <div className="flex gap-5 flex-wrap">
                    {form.community_images.map((image, index) => (
                      <div key={index} className="text-xs text-center">
                        <div className="w-12 h-12 rounded-full bg-[hsl(var(--bg-secondary))] flex items-center justify-center text-xl border border-[hsl(var(--border))]">
                          💬
                        </div>
                        <div className="truncate w-16 mt-1.5 text-[hsl(var(--text-muted))]">
                          {image.name || "Image"}
                        </div>
                      </div>
                    ))}
                  </div>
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
                        className="w-11 h-11 rounded-full bg-[#25D366] flex items-center justify-center hover:scale-110 transition overflow-hidden"
                      >
                        <img
                          src="/assets/whatsapp.png"
                          alt="WhatsApp"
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
    </UserLayout>
  );
}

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
      {label && (
        <label className="text-xs font-medium text-[hsl(var(--text-muted))] mb-1.5 block">
          {label}
        </label>
      )}
      <input
        {...props}
        className="w-full px-4 py-3 rounded-xl border border-[hsl(var(--border))] bg-[hsl(var(--card-bg))] text-[hsl(var(--text-primary))] placeholder-[hsl(var(--text-muted))] focus:border-[hsl(var(--accent))] focus:ring-2 focus:ring-[hsl(var(--accent)/0.3)] outline-none transition-all"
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
          maxLength={10}
          className="w-full px-4 py-3 rounded-r-xl border border-[hsl(var(--border))] bg-[hsl(var(--card-bg))] text-[hsl(var(--text-primary))] placeholder-[hsl(var(--text-muted))] focus:border-[hsl(var(--accent))] focus:ring-2 focus:ring-[hsl(var(--accent)/0.3)] outline-none transition-all"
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
        className="w-full px-4 py-3 rounded-xl border border-[hsl(var(--border))] bg-[hsl(var(--card-bg))] text-[hsl(var(--text-primary))] placeholder-[hsl(var(--text-muted))] focus:border-[hsl(var(--accent))] focus:ring-2 focus:ring-[hsl(var(--accent)/0.3)] outline-none transition-all resize-y"
      />
    </div>
  );
}

function UploadBox({ label, icon, ...props }) {
  return (
    <label className="cursor-pointer block">
      <div className="border-2 border-dashed border-[hsl(var(--border))] rounded-2xl p-8 flex flex-col items-center gap-3 hover:border-[hsl(var(--accent))] hover:bg-[hsl(var(--accent)/0.08)] transition-all text-center">
        <div className="w-14 h-14 rounded-xl bg-[hsl(var(--bg-secondary))] flex items-center justify-center text-2xl text-[hsl(var(--accent))] shadow-sm">
          {icon}
        </div>
        <div className="text-sm font-medium text-[hsl(var(--text-primary))]">
          {label}
        </div>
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
      <span className="truncate text-[hsl(var(--text-primary))]">{value}</span>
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

function SocialIcon({ url, icon, color = "bg-gray-600" }) {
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
