import { useEffect, useState } from "react";
import axios from "axios";
import WorkExperienceForm from "./WorkExperienceForm";
import SkillForm from "./SkillForm";

// ICON
import deleteIcon from "../../../assets/icons/ProfilPelamar/trash.svg";
import plusIcon from "../../../assets/icons/ProfilPelamar/add-circle.svg";

export default function Step3Section() {
  const [workExperience, setWorkExperience] = useState([]);
  const [skills, setSkills] = useState([]);
  const [loading, setLoading] = useState(false);

  const token = localStorage.getItem("accessToken");
  const headers = { Authorization: `Bearer ${token}` };

  const fetchWorkExperience = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/user/work-experience", { headers });
      setWorkExperience(res.data || []);
    } catch (err) {
      console.error("Gagal load pengalaman kerja:", err);
    }
  };

  const fetchSkills = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/user/skill", { headers });
      setSkills(res.data.data || []);
    } catch (err) {
      console.error("Gagal load skills:", err);
    }
  };

  useEffect(() => {
    fetchWorkExperience();
    fetchSkills();
  }, []);

  const handleSubmitAll = async () => {
    if (workExperience.length === 0 && skills.length === 0) {
      return alert("Tambahkan minimal 1 pengalaman kerja atau skill");
    }

    try {
      setLoading(true);
      for (const we of workExperience) {
        if (we._id) continue;
        await axios.post("http://localhost:5000/api/user/work-experience", we, { headers });
      }

      for (const sk of skills) {
        if (sk._id) continue;
        await axios.post("http://localhost:5000/api/user/skill", { name_skill: sk.name_skill }, { headers });
      }

      alert("Profil lengkap 🎉");
      fetchWorkExperience();
      fetchSkills();
    } catch (err) {
      console.error(err);
      alert("Gagal menyimpan data step 3");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* ================= HEADER RIWAYAT ================= */}
    

      {/* ================= LIST PREVIEW ================= */}
      <div className="bg-white rounded-b-2xl shadow-sm px-6 py-6 space-y-6">
        {/* Preview Work Experience */}
        <div className="space-y-4">
          <h3 className="text-sm font-bold text-gray-700">Riwayat Pengalaman Kerja</h3>
          {workExperience.length > 0 ? (
            workExperience.map((we, idx) => (
              <div key={we._id || idx} className="border border-gray-200 rounded-xl px-6 py-4 flex justify-between items-center">
                <div className="space-y-1">
                  <p className="text-sm font-semibold">{we.job_title}</p>
                  <p className="text-sm text-gray-600">{we.company_name}</p>
                  <p className="text-xs text-gray-400">
                    {we.start_date} – {we.end_date || "Sekarang"}
                  </p>
                </div>
                <button
                  onClick={() => setWorkExperience(prev => prev.filter((_, i) => i !== idx))}
                  className="flex items-center gap-2 text-red-600 text-sm font-medium hover:bg-red-50 p-2 rounded-lg transition-all"
                >
                  <img src={deleteIcon} className="w-4 h-4" alt="delete" />
                  Hapus
                </button>
              </div>
            ))
          ) : (
            <p className="text-sm text-gray-400 italic">Belum ada pengalaman kerja.</p>
          )}
        </div>

        <div className="h-px bg-gray-100" />

        {/* Preview Skills */}
        <div className="space-y-4">
          <h3 className="text-sm font-bold text-gray-700">Keahlian (Skills)</h3>
          <div className="flex flex-wrap gap-2">
            {skills.length > 0 ? (
              skills.map((sk, idx) => (
                <div
                  key={sk._id || idx}
                  className="bg-[#409144] text-white px-4 py-1.5 rounded-full text-xs flex items-center gap-2 shadow-sm"
                >
                  <span>{sk.name_skill}</span>
                  <button
                    className="font-bold hover:text-red-200 transition-colors"
                    onClick={() => setSkills(prev => prev.filter((_, i) => i !== idx))}
                  >
                    ✕
                  </button>
                </div>
              ))
            ) : (
              <p className="text-sm text-gray-400 italic">Belum ada skill ditambahkan.</p>
            )}
          </div>
        </div>
      </div>

      {/* ================= FORMS ================= */}
      <div className="space-y-6">
        <WorkExperienceForm onSaved={(we) => setWorkExperience(prev => [...prev, we])} />
        <SkillForm onSaved={(sk) => setSkills(prev => [...prev, sk])} />
      </div>

      {/* ================= FINAL ACTION ================= */}
      <div className="flex justify-end bg-white rounded-xl shadow px-8 py-5">
        <button
          onClick={handleSubmitAll}
          disabled={loading || (workExperience.length === 0 && skills.length === 0)}
          className={`px-8 py-2.5 rounded-md text-sm font-semibold text-white transition-all shadow-md ${
            workExperience.length > 0 || skills.length > 0
              ? "bg-[#409144] hover:bg-[#347a38]"
              : "bg-gray-300 cursor-not-allowed text-gray-500 shadow-none"
          }`}
        >
          {loading ? "Menyimpan..." : "Simpan dan Selesai"}
        </button>
      </div>
    </div>
  );
}