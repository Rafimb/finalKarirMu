import { useLocation, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";

// ICONS ASSETS
import homeIcon from "../../assets/icons/home.svg";
import pengajuanIcon from "../../assets/icons/ProfilAdminSuper/document-copy.svg";
import usersIcon from "../../assets/icons/ProfilAdminSuper/users.svg";
import menuIcon from "../../assets/icons/menu.svg";
import closeIcon from "../../assets/icons/iconClose.svg";

const SidebarSuperAdmin = () => {
  const location = useLocation();
  const navigate = useNavigate();

  const [open, setOpen] = useState(true);
  const [isMobile, setIsMobile] = useState(false);

  /* ===== RESPONSIVE HANDLER ===== */
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < 1024) {
        setIsMobile(true);
        setOpen(false);
      } else {
        setIsMobile(false);
        setOpen(true);
      }
    };

    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const isActive = (path) => location.pathname.startsWith(path);

  /* ===== SIDEBAR ITEM WITH GRADIENT LOGIC ===== */
  const SidebarItem = ({ icon, text, active, onClick }) => (
    <li
      className="px-2"
      onClick={() => {
        onClick();
        if (isMobile) setOpen(false);
      }}
    >
      <div
        className={`group flex items-center gap-3 h-12 px-3 cursor-pointer rounded-lg transition-all duration-200
          ${active ? "font-semibold shadow-md" : ""}
        `}
        style={{
          background: active
            ? "linear-gradient(90deg, #009B49 0%, #004F8F 100%)"
            : undefined,
        }}
        onMouseEnter={(e) => {
          if (!active) {
            e.currentTarget.style.background =
              "linear-gradient(90deg, #009B49 0%, #004F8F 100%)";
          }
        }}
        onMouseLeave={(e) => {
          if (!active) {
            e.currentTarget.style.background = "transparent";
          }
        }}
      >
        <img
          src={icon}
          className={`w-5 h-5 transition-all
            ${
              active
                ? "filter invert brightness-0"
                : "group-hover:filter group-hover:invert group-hover:brightness-0 opacity-70 group-hover:opacity-100"
            }
          `}
          alt={text}
        />

        {open && (
          <span
            className={`text-sm transition-all
              ${
                active
                  ? "text-white"
                  : "text-gray-700 group-hover:text-white"
              }
            `}
          >
            {text}
          </span>
        )}
      </div>
    </li>
  );

  return (
    <>
      {/* ===== OVERLAY MOBILE ===== */}
      {isMobile && open && (
        <div
          onClick={() => setOpen(false)}
          className="fixed inset-0 bg-black/40 z-40"
        />
      )}

      {/* ===== SIDEBAR ===== */}
      <aside
        className={`fixed lg:static z-50
          ${open ? "w-64" : "w-18"}
          h-[calc(100vh-64px)]
          bg-white
          transition-all duration-300 ease-in-out
          overflow-y-auto
          border-r border-gray-100
        `}
      >
        {/* ===== TOGGLE BUTTON ===== */}
        <div
          className={`flex items-center h-14 px-4 ${
            open ? "justify-end" : "justify-center"
          }`}
        >
          <button
            onClick={() => setOpen(!open)}
            className="flex items-center justify-center rounded-lg transition hover:bg-gray-100 p-2"
          >
            <img
              src={open ? closeIcon : menuIcon}
              className={`transition-all duration-300 ${
                open ? "w-3 h-3" : "w-5 h-5"
              }`}
              alt="toggle"
            />
          </button>
        </div>

        {/* ===== MENU LIST ===== */}
        <ul className="pt-2 space-y-2">
          <SidebarItem
            icon={homeIcon}
            text="Dashboard"
            active={isActive("/super-admin/dashboard")}
            onClick={() => navigate("/super-admin/dashboard")}
          />

          <SidebarItem
            icon={pengajuanIcon}
            text="Pengajuan AUM"
            active={isActive("/super-admin/pengajuan-aum")}
            onClick={() => navigate("/super-admin/pengajuan-aum")}
          />

          <SidebarItem
            icon={usersIcon}
            text="Kelola Bidang"
            active={isActive("/super-admin/job-field")}
            onClick={() => navigate("/super-admin/job-field")}
          />
        </ul>
      </aside>
    </>
  );
};

export default SidebarSuperAdmin;