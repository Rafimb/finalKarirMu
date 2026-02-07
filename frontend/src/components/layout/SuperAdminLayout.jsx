import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

// COMPONENTS
import SidebarSuperAdmin from "../sidebar/SidebarSuperAdmin";

// ASSETS
import notificationIcon from "../../assets/icons/notification.svg";
import profileCircleIcon from "../../assets/icons/profile-circle.svg";
import logoKarirMu from "../../assets/img/logoz2.svg";

export default function SuperAdminLayout({ children }) {
  const navigate = useNavigate();
  const [open, setOpen] = useState(true);

  // LOGIC: AUTH CHECK (Tetap dari kode pertama)
  useEffect(() => {
    const token = localStorage.getItem("adminAccessToken");
    if (!token) {
      navigate("/super-admin/login");
    }
  }, [navigate]);

  // LOGIC: GET DATA
  const admin = JSON.parse(localStorage.getItem("adminData")) || {};

  // LOGIC: LOGOUT
  const logout = () => {
    localStorage.removeItem("adminAccessToken");
    localStorage.removeItem("adminData");
    navigate("/super-admin/login");
  };

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col">
      {/* TOPBAR */}
      <div 
        className="h-16 flex items-center justify-between px-6 bg-white border-b border-gray-200 sticky top-0 z-50"
      >
        {/* LEFT: LOGO */}
        <div className="flex items-center gap-3">
          <img
            src={logoKarirMu}
            alt="KarirMU Logo"
            className="h-10 max-w-180px object-contain cursor-pointer"
            onClick={() => navigate("/super-admin/dashboard")}
          />
        </div>

        {/* RIGHT: NOTIF & PROFILE */}
        <div className="flex items-center gap-4">
          <img
            src={notificationIcon}
            className="w-5 h-5 cursor-pointer"
            alt="Notification"
          />

          <span className="text-sm text-gray-600 font-medium">
            Halo, {admin.name || "Admin Super"}
          </span>

          <div className="h-8 w-1px bg-gray-200 mx-2" />

          {/* LOGOUT BUTTON */}
          <button
            onClick={logout}
            className="flex items-center gap-2 hover:opacity-80 transition-opacity outline-none"
          >
            <img
              src={profileCircleIcon}
              className="w-8 h-8"
              alt="Profile"
            />
            <span className="text-sm font-semibold text-gray-700">Logout</span>
          </button>
        </div>
      </div>

      {/* BODY SECTION */}
      <div className="flex flex-1 overflow-hidden">
        {/* SIDEBAR (Sesuai pemanggilan kode pertama) */}
        <SidebarSuperAdmin open={open} setOpen={setOpen} />

        {/* MAIN CONTENT */}
        <main 
          className="flex-1 p-6 overflow-y-auto"
          style={{ backgroundColor: '#E0EAE7' }} // Menggantikan bg-[#E0EAE7] jika bermasalah
        >
          {/* HEADER SECTION (Contoh penggunaan liner gradient manual jika dibutuhkan di dalam) */}
          <div className="mb-6">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
}