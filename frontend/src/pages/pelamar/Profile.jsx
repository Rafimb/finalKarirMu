import { useEffect, useState } from "react";
import axios from "axios";
import PelamarLayout from "../../components/layout/PelamarLayout";
import ProfileStepper from "../../components/users/profile/ProfileStepper";

import ProfileForm from "../../components/users/step1/ProfileForm";
import ProfileSection from "../../components/users/step1/ProfileSection";
import DocumentForm from "../../components/users/step1/DocumentForm";
import DocumentSection from "../../components/users/step1/DocumentSection";

import EducationForm from "../../components/users/step2/EducationForm";
import EducationSection from "../../components/users/step2/EducationSection";

import Step3Section from "../../components/users/step3/Step3Section";

// Helper Validasi
const hasText = (v) => typeof v === "string" && v.trim().length > 0;
const validateStep1 = (p) => {
  if (!p) return false;
  return (
    hasText(p.headline) &&
    hasText(p.about_me) &&
    hasText(p.location) &&
    hasText(p.whatsapp) &&
    (p.photo instanceof File || p.resume_cv instanceof File || hasText(p.portofolio_link))
  );
};

export default function Profile() {
  const [activeStep, setActiveStep] = useState(1);

  // ===== STATE DATA =====
  const [profile, setProfile] = useState(null);
  const [document, setDocument] = useState(null);
  const [education, setEducation] = useState([]);
  const [workExperience, setWorkExperience] = useState([]);
  const [skills, setSkills] = useState([]);

  // ===== UI STATE =====
  const [editingProfile, setEditingProfile] = useState(false);
  const [loadingStep1, setLoadingStep1] = useState(false);
  const [step1Submitted, setStep1Submitted] = useState(false);
  const [step2Submitted, setStep2Submitted] = useState(false);

  const [step1Data, setStep1Data] = useState({
    headline: "",
    about_me: "",
    address: "",
    location: "",
    age: "",
    gender: "",
    whatsapp: "",
    photo: null,
    resume_cv: null,
    portofolio_link: "",
  });

  const authHeader = {
    headers: { Authorization: `Bearer ${localStorage.getItem("accessToken")}` },
  };

  const updateStep1Data = (partial) => {
    setStep1Data((prev) => ({ ...prev, ...partial }));
  };

  const handleStepChange = (step) => setActiveStep(step);

  /* ======================
     API LOADERS
  ====================== */
  const refreshProfile = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/user/profile", authHeader);
      setProfile(res.data);
    } catch (err) {
      if (err.response?.status === 404) setProfile(null);
    }
  };

  const refreshDocument = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/user/document", authHeader);
      setDocument(res.data.data);
    } catch (err) {
      if (err.response?.status === 404) setDocument(null);
    }
  };

  const refreshEducation = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/user/education", authHeader);
      setEducation(Array.isArray(res.data.data) ? res.data.data : []);
    } catch (err) {
      if (err.response?.status === 404) setEducation([]);
    }
  };

  useEffect(() => {
    refreshProfile();
    refreshDocument();
    refreshEducation();
  }, []);

  const submitStep1 = async () => {
    try {
      setLoadingStep1(true);
      const profileForm = new FormData();
      const profileFields = ["headline", "about_me", "address", "location", "age", "gender", "whatsapp", "photo"];
      profileFields.forEach((key) => {
        if (step1Data[key]) profileForm.append(key, step1Data[key]);
      });

      await axios.post("http://localhost:5000/api/user/profile", profileForm, authHeader);

      const documentForm = new FormData();
      if (step1Data.resume_cv) documentForm.append("resume_cv", step1Data.resume_cv);
      documentForm.append("portofolio_link", step1Data.portofolio_link || "");
      await axios.post("http://localhost:5000/api/user/document", documentForm, authHeader);

      await refreshProfile();
      await refreshDocument();
      setStep1Submitted(true);
      setActiveStep(2);
      return true;
    } catch (error) {
      alert("Gagal menyimpan profil");
      return false;
    } finally {
      setLoadingStep1(false);
    }
  };

  const step1Complete = validateStep1(step1Data) || !!profile;
  const step2Complete = education.length > 0;
  const step3Complete = false; // Logic di handle di Step3Section

  return (
    <PelamarLayout>
      <div className="max-w-6xl mx-auto space-y-8 pb-24">
        {/* ===== STEPPER ===== */}
        <ProfileStepper
          activeStep={activeStep}
          onStepChange={handleStepChange}
          step1Complete={step1Complete}
          step2Complete={step2Complete}
          step3Complete={step3Complete}
        />

        {/* ================= STEP 1 — PROFILE & DOCUMENT ================= */}
        {activeStep === 1 && (
          <div className="space-y-6">
            <SectionHeader title="Biodata & Dokumen" />
            <div className="bg-white rounded-b-2xl shadow-sm px-8 py-8 space-y-10">
              {/* PROFILE PART */}
              {!profile || editingProfile ? (
                <ProfileForm
                  initialData={profile}
                  value={step1Data}
                  mode={profile ? "edit" : "create"}
                  onChange={updateStep1Data}
                  onCancel={() => setEditingProfile(false)}
                />
              ) : (
                <ProfileSection profile={profile} onEdit={() => setEditingProfile(true)} />
              )}

              <div className="h-px bg-gray-100 w-full" />

              {/* DOCUMENT PART */}
              {document ? (
                <DocumentSection document={document} />
              ) : (
                <DocumentForm initialData={document} onChange={updateStep1Data} />
              )}
            </div>

            {/* ACTION FOOTER */}
            <div className="flex justify-end bg-white rounded-xl shadow px-8 py-5">
              <button
                disabled={!step1Complete || loadingStep1}
                onClick={submitStep1}
                className={`px-8 py-2.5 rounded-md text-sm font-semibold text-white transition-all shadow-md ${
                  step1Complete ? "bg-[#409144] hover:bg-[#347a38]" : "bg-gray-300 text-gray-500 cursor-not-allowed"
                }`}
              >
                {loadingStep1 ? "Menyimpan..." : "Simpan dan Lanjut"}
              </button>
            </div>
          </div>
        )}

        {/* ================= STEP 2 — EDUCATION ================= */}
        {activeStep === 2 && (
          <div className="space-y-6">
            <SectionHeader title="Riwayat Pendidikan" />
            <div className="bg-white rounded-b-2xl shadow-sm px-8 py-8 space-y-8">
              <EducationSection education={education} />
              <div className="h-px bg-gray-100 w-full" />
              <EducationForm onSuccess={refreshEducation} />
            </div>

            {/* ACTION FOOTER */}
            <div className="flex justify-between bg-white rounded-xl shadow px-8 py-5">
              <button
                onClick={() => setActiveStep(1)}
                className="px-8 py-2.5 border border-gray-300 rounded-md text-sm font-semibold text-gray-600 hover:bg-gray-50"
              >
                Kembali
              </button>
              <button
                disabled={!step2Complete}
                onClick={() => setActiveStep(3)}
                className={`px-8 py-2.5 rounded-md text-sm font-semibold text-white transition-all shadow-md ${
                  step2Complete ? "bg-[#409144] hover:bg-[#347a38]" : "bg-gray-300 text-gray-500 cursor-not-allowed"
                }`}
              >
                Simpan dan Lanjut
              </button>
            </div>
          </div>
        )}

        {/* ================= STEP 3 — EXPERIENCE & SKILLS ================= */}
        {activeStep === 3 && (
          <div className="space-y-6">
            <Step3Section onBack={() => setActiveStep(2)} />
          </div>
        )}
      </div>
    </PelamarLayout>
  );
}

/* ======================
   REUSABLE UI COMPONENTS
====================== */
export function SectionHeader({ title }) {
  return (
    <div
      className="px-6 py-4 rounded-t-2xl text-white font-semibold text-lg"
      style={{ background: "linear-gradient(90deg, #004F8F 0%, #009B49 100%)" }}
    >
      {title}
    </div>
  );
}