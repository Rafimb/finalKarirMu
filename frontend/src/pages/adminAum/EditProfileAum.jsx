import React, { useEffect, useState } from "react";
import axios from "axios";
import closeIcon from "../../assets/icons/iconClose.svg";
import userIcon from "../../assets/icons/ProfilAum/user.svg";

const EditProfileAum = ({
  open,
  initialData,
  onClose,
  onSuccess,
}) => {
  const [formData, setFormData] = useState({});
  const [previewLogo, setPreviewLogo] = useState(null);
  const [logoFile, setLogoFile] = useState(null);
  const [loading, setLoading] = useState(false);

  const [industry, setIndustry] = useState([]);
  const [provinces, setProvinces] = useState([]);
  const [cities, setCities] = useState([]);

  /* ================= INIT FORM ================= */
  useEffect(() => {
    if (open && initialData) {
      setFormData({
        company_name: initialData.company_name || "",
        company_phone: initialData.company_phone || "",
        company_email: initialData.company_email || "",
        company_url: initialData.company_url || "",
        province: initialData.province || "",
        city: initialData.city || "",
        industry_id: initialData.industry_id || "",
        employee_range: initialData.employee_range || "",
        description: initialData.description || "",
        address: initialData.address || "",
      });
      setPreviewLogo(initialData.logo_url || null);
      setLogoFile(null);
    }
  }, [open, initialData]);

  /* ================= FETCH DATA ================= */
  useEffect(() => {
    if (!open) return;
    const fetchIndustry = async () => {
      try {
        const res = await axios.get(`http://localhost:5000/api/industries/`);
        setIndustry(res.data.data || []);
      } catch (err) { console.error(err); }
    };
    const fetchProvinces = async () => {
      try {
        const res = await axios.get("https://www.emsifa.com/api-wilayah-indonesia/api/provinces.json");
        setProvinces(res.data || []);
      } catch (err) { console.error(err); }
    };
    fetchIndustry();
    fetchProvinces();
  }, [open]);

  useEffect(() => {
    if (!formData.province) return;
    const province = provinces.find(p => p.name === formData.province);
    if (!province) return;
    const fetchCities = async () => {
      try {
        const res = await axios.get(`https://www.emsifa.com/api-wilayah-indonesia/api/regencies/${province.id}.json`);
        setCities(res.data || []);
      } catch (err) { console.error(err); }
    };
    fetchCities();
  }, [formData.province, provinces]);

  /* ================= HANDLERS ================= */
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleLogoChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setLogoFile(file);
      setPreviewLogo(URL.createObjectURL(file));
    }
  };

  const handleSave = async () => {
    if (loading) return;
    setLoading(true);
    try {
      const payload = new FormData();
      Object.entries(formData).forEach(([k, v]) => payload.append(k, v));
      if (logoFile) payload.append("logo", logoFile);

      await axios.put("http://localhost:5000/api/admin-aum/company/edit-profile", payload, {
        headers: { Authorization: `Bearer ${localStorage.getItem("accessToken")}` },
      });
      onSuccess();
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
      onClose();
    }
  };

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black/40 backdrop-blur-sm flex items-center justify-center px-4">
      <div className="bg-white w-full max-w-2xl max-h-[90vh] rounded-xl shadow-2xl grid grid-rows-[auto_1fr_auto] overflow-hidden border border-gray-200">
        
        {/* HEADER */}
       {/* HEADER DENGAN GRADASI */}
<div 
  className="px-6 py-4 flex justify-between items-center shadow-sm"
  style={{ background: "linear-gradient(90deg, #004F8F, #009B49)" }}
>
  <h3 className="text-lg font-bold text-white">Edit Profil Perusahaan</h3>
  <img 
    src={closeIcon} 
    className="w-5 h-5 cursor-pointer opacity-80 hover:opacity-100 transition-opacity filter brightness-0 invert" 
    onClick={onClose} 
    alt="close"
  />
</div>

        {/* BODY */}
        <div className="overflow-y-auto bg-white p-6">
          {/* FOTO */}
          <div className="mb-8 flex items-center gap-5">
            <div className="w-24 h-24 rounded-full bg-gray-50 border border-gray-200 overflow-hidden flex items-center justify-center shadow-sm">
              {previewLogo ? (
                <img src={previewLogo} className="w-full h-full object-cover" />
              ) : (
                <img src={userIcon} className="w-10 h-10 opacity-30" />
              )}
            </div>
            <div>
              <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">Logo Perusahaan</p>
              <label className="inline-flex items-center px-4 py-2 border border-gray-300 rounded-lg cursor-pointer text-sm font-medium text-gray-600 hover:bg-gray-50 hover:border-gray-400 transition-all">
                Ganti Logo
                <input type="file" accept="image/*" onChange={handleLogoChange} className="hidden" />
              </label>
            </div>
          </div>

          {/* FORM GRID */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-5">
            <Input label="Nama Perusahaan" name="company_name" value={formData.company_name} onChange={handleChange} />
            <Input label="No Telepon" name="company_phone" value={formData.company_phone} onChange={handleChange} />
            <Input label="Email Perusahaan" name="company_email" value={formData.company_email} onChange={handleChange} />
            <Input label="Website Resmi" name="company_url" value={formData.company_url} onChange={handleChange} />

            <Select label="Provinsi" name="province" value={formData.province} onChange={handleChange}>
              <option value="">Pilih Provinsi</option>
              {provinces.map(p => <option key={p.id} value={p.name}>{p.name}</option>)}
            </Select>

            <Select label="Kota / Kabupaten" name="city" value={formData.city} onChange={handleChange}>
              <option value="">Pilih Kota</option>
              {cities.map(c => <option key={c.id} value={c.name}>{c.name}</option>)}
            </Select>

            <Select label="Bidang Industri" name="industry_id" value={formData.industry_id} onChange={handleChange}>
              <option value="">Pilih Industri</option>
              {industry.map((j) => <option key={j._id} value={j._id}>{j.name}</option>)}
            </Select>

            <Select label="Jumlah Karyawan" name="employee_range" value={formData.employee_range} onChange={handleChange}>
              <option value="">Pilih Jumlah</option>
              <option value="1">1 - 10 Karyawan</option>
              <option value="11">11 - 50 Karyawan</option>
              <option value="51">51 - 200 Karyawan</option>
              <option value="201">200+ Karyawan</option>
            </Select>

            <div className="md:col-span-2">
              <label className="text-[11px] font-bold text-gray-400 uppercase tracking-widest mb-1.5 block">Deskripsi</label>
              <textarea
                name="description"
                value={formData.description}
                onChange={handleChange}
                rows={3}
                className="w-full border border-gray-200 rounded-lg px-4 py-3 text-sm text-gray-600 font-normal outline-none focus:border-gray-400 transition-all resize-none"
              />
            </div>

            <div className="md:col-span-2">
              <label className="text-[11px] font-bold text-gray-400 uppercase tracking-widest mb-1.5 block">Alamat Lengkap</label>
              <textarea
                name="address"
                value={formData.address}
                onChange={handleChange}
                rows={2}
                className="w-full border border-gray-200 rounded-lg px-4 py-3 text-sm text-gray-600 font-normal outline-none focus:border-gray-400 transition-all resize-none"
              />
            </div>
          </div>
        </div>

        {/* FOOTER */}
        <div className="px-8 py-5 bg-gray-50/50 border-t border-gray-100 flex justify-end gap-3">
          <button
            onClick={onClose}
            className="px-6 py-2 text-sm font-medium text-gray-500 hover:text-gray-700 transition-colors"
          >
            Batal
          </button>
          <button
            onClick={handleSave}
            disabled={loading}
            className={`px-8 py-2 rounded-lg text-sm font-semibold shadow-sm transition-all
              ${loading ? "bg-gray-300 cursor-not-allowed" : "bg-[#409144] text-white hover:bg-[#367a39] hover:shadow-md"}`}
          >
            {loading ? "Menyimpan..." : "Simpan Perubahan"}
          </button>
        </div>
      </div>
    </div>
  );
};

/* ================= MINI COMPONENTS ================= */

const Input = ({ label, ...props }) => (
  <div className="flex flex-col">
    <label className="text-[11px] font-bold text-gray-400 uppercase tracking-widest mb-1.5 block">{label}</label>
    <input 
      {...props} 
      className="w-full border border-gray-200 rounded-lg px-4 py-2.5 text-sm text-gray-600 font-normal outline-none focus:border-gray-400 transition-all bg-white" 
    />
  </div>
);

const Select = ({ label, children, ...props }) => (
  <div className="flex flex-col">
    <label className="text-[11px] font-bold text-gray-400 uppercase tracking-widest mb-1.5 block">{label}</label>
    <select 
      {...props} 
      className="w-full border border-gray-200 rounded-lg px-4 py-2.5 text-sm text-gray-600 font-normal outline-none focus:border-gray-400 transition-all bg-white appearance-none cursor-pointer"
    >
      {children}
    </select>
  </div>
);

export default EditProfileAum;