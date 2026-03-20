"use client";

import { useEffect, useState } from "react";
import { Camera, Mail, Phone, ShieldCheck, User } from "lucide-react";

export default function AdminProfilePage() {
  const [image, setImage] = useState<string | null>(null);

  const [form, setForm] = useState({
    fullName: "Admin",
    email: "admin@syntrix.com",
    phone: "+855 12 345 678",
    role: "Administrator",
  });

  useEffect(() => {
    const savedImage = localStorage.getItem("adminProfileImage");
    const savedProfile = localStorage.getItem("adminProfileData");

    if (savedImage) {
      setImage(savedImage);
    }

    if (savedProfile) {
      try {
        setForm(JSON.parse(savedProfile));
      } catch (error) {
        console.error("Failed to parse adminProfileData", error);
      }
    }
  }, []);

  const handleImageUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();

    reader.onloadend = () => {
      const base64 = reader.result as string;
      setImage(base64);
      localStorage.setItem("adminProfileImage", base64);
      window.dispatchEvent(new Event("admin-profile-updated"));
    };

    reader.readAsDataURL(file);
  };

  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = event.target;
    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSave = () => {
    localStorage.setItem("adminProfileData", JSON.stringify(form));
    window.dispatchEvent(new Event("admin-profile-updated"));
    alert("Profile updated successfully!");
  };

  return (
    <>
      <section className="mb-8">
        <h1 className="text-4xl font-medium tracking-wide md:text-6xl">
          Profile
        </h1>
        <p className="mt-2 text-sm text-[#6b6b6b] md:text-base">
          Manage your admin profile information.
        </p>
      </section>

      <section className="grid grid-cols-1 gap-6 xl:grid-cols-12">
        <div className="xl:col-span-4">
          <div className="rounded-[30px] bg-white p-6 shadow-[0_8px_20px_rgba(0,0,0,0.06)]">
            <div className="flex flex-col items-center text-center">
              <div className="relative">
                <img
                  src={image || "https://i.pravatar.cc/160?img=12"}
                  alt="Admin profile"
                  className="h-32 w-32 rounded-full object-cover shadow-[0_8px_20px_rgba(0,0,0,0.12)]"
                />

                <label className="absolute bottom-1 right-1 flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-[#F0D55B] text-[#1f1f1f] shadow-[0_8px_18px_rgba(0,0,0,0.12)] transition hover:opacity-90">
                  <Camera size={18} />
                  <input
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={handleImageUpload}
                  />
                </label>
              </div>

              <h2 className="mt-5 text-2xl font-semibold">{form.fullName}</h2>
              <p className="mt-1 text-sm text-[#6b6b6b]">{form.role}</p>

              <label className="mt-6 cursor-pointer rounded-full bg-[#2a2927] px-5 py-3 text-sm font-medium text-white shadow-[0_10px_24px_rgba(0,0,0,0.20)] transition hover:opacity-95">
                Change Photo
                <input
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={handleImageUpload}
                />
              </label>
            </div>
          </div>
        </div>

        <div className="xl:col-span-8">
          <div className="rounded-[30px] bg-white p-6 shadow-[0_8px_20px_rgba(0,0,0,0.06)]">
            <div className="mb-6 flex items-center justify-between">
              <div>
                <h2 className="text-2xl font-semibold">Personal Information</h2>
                <p className="mt-1 text-sm text-[#6b6b6b]">
                  Update your account details below
                </p>
              </div>

              <div className="rounded-full bg-[#FFFBE7] px-4 py-2 text-xs font-medium text-[#8a7420]">
                Admin Account
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              <div className="rounded-[24px] bg-[#fafafa] p-5">
                <label className="mb-3 flex items-center gap-2 text-sm font-medium text-[#2b2b2b]">
                  <User size={16} />
                  Full Name
                </label>
                <input
                  type="text"
                  name="fullName"
                  value={form.fullName}
                  onChange={handleChange}
                  className="h-11 w-full rounded-full bg-[#f1f1f1] px-4 text-sm outline-none"
                />
              </div>

              <div className="rounded-[24px] bg-[#fafafa] p-5">
                <label className="mb-3 flex items-center gap-2 text-sm font-medium text-[#2b2b2b]">
                  <Mail size={16} />
                  Email Address
                </label>
                <input
                  type="email"
                  name="email"
                  value={form.email}
                  onChange={handleChange}
                  className="h-11 w-full rounded-full bg-[#f1f1f1] px-4 text-sm outline-none"
                />
              </div>

              <div className="rounded-[24px] bg-[#fafafa] p-5">
                <label className="mb-3 flex items-center gap-2 text-sm font-medium text-[#2b2b2b]">
                  <Phone size={16} />
                  Phone Number
                </label>
                <input
                  type="text"
                  name="phone"
                  value={form.phone}
                  onChange={handleChange}
                  className="h-11 w-full rounded-full bg-[#f1f1f1] px-4 text-sm outline-none"
                />
              </div>

              <div className="rounded-[24px] bg-[#fafafa] p-5">
                <label className="mb-3 flex items-center gap-2 text-sm font-medium text-[#2b2b2b]">
                  <ShieldCheck size={16} />
                  Role
                </label>
                <input
                  type="text"
                  name="role"
                  value={form.role}
                  onChange={handleChange}
                  className="h-11 w-full rounded-full bg-[#f1f1f1] px-4 text-sm outline-none"
                />
              </div>
            </div>

            <div className="mt-6 rounded-[24px] border border-[#F0D55B] bg-[#FFFBE7] p-5">
              <h3 className="text-lg font-semibold text-[#1f1f1f]">
                Profile Tip
              </h3>
              <p className="mt-2 text-sm leading-7 text-[#666]">
                Keep your personal details updated so your account remains easy
                to identify and professional inside the Syntrix admin platform.
              </p>
            </div>

            <div className="mt-6 flex justify-end">
              <button
                onClick={handleSave}
                className="rounded-full bg-[#F0D55B] px-6 py-3 text-sm font-medium text-[#1f1f1f] shadow-[0_8px_18px_rgba(0,0,0,0.08)] transition hover:opacity-90"
              >
                Save Changes
              </button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}