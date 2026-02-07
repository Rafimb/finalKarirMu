import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import RegisterImage from "../assets/img/auth.svg";

const RegisterAum = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [fullName, setFullName] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!email) {
      setMessage("Email admin wajib diisi");
      return;
    }

    setLoading(true);
    setMessage("");

    try {
      const res = await fetch("http://localhost:5000/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email,
          fullName,
          password,
          register_as: "company_hrd", // Logic tetap untuk Admin AUM
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.message || "Registrasi gagal");
      }

      setMessage(
        "Registrasi Admin AUM berhasil. Silakan cek email untuk aktivasi akun."
      );
      navigate("/auth/check-email");
    } catch (error) {
      setMessage(error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#ffffff] flex items-center justify-center relative">
      <div className="flex flex-col md:flex-row w-full max-w-360 bg-white rounded-[48px] overflow-hidden px-4">
        
        {/* IMAGE - Style persis UI lainnya */}
        <div className="hidden md:block md:w-150 bg-white rounded-tr-[70px] rounded-br-[70px] overflow-hidden">
          <img
            src={RegisterImage}
            alt="Register Admin"
            className="w-full h-full object-cover"
          />
        </div>

        {/* FORM - Style persis UI lainnya */}
        <div className="w-full md:w-180 p-8 md:p-16 flex flex-col gap-6 justify-center">
          <h1 className="text-xl md:text-2xl font-bold text-center md:text-left">
            Daftar Akun Admin AUM
          </h1>

          {message && (
            <div className="text-sm text-center text-red-600 bg-red-50 border border-red-200 rounded-md py-2 px-3 animate-fadeIn">
              {message}
            </div>
          )}

          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            
            {/* FULL NAME */}
            <div className="flex flex-col gap-1">
              <label className="text-sm text-gray-600">Nama Lengkap</label>
              <input
                type="text"
                placeholder="Masukkan nama lengkap"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                className="px-4 py-3 bg-gray-100 rounded outline-none focus:ring-2 focus:ring-blue-500"
                required
              />
            </div>

            {/* EMAIL */}
            <div className="flex flex-col gap-1">
              <label className="text-sm text-gray-600">Email Admin</label>
              <input
                type="email"
                placeholder="Masukkan email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="px-4 py-3 bg-gray-100 rounded outline-none focus:ring-2 focus:ring-blue-500"
                required
              />
            </div>

            {/* PASSWORD */}
            <div className="flex flex-col gap-1">
              <label className="text-sm text-gray-600">Password</label>
              <input
                type="password"
                placeholder="Minimal 6 karakter"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="px-4 py-3 bg-gray-100 rounded outline-none focus:ring-2 focus:ring-blue-500"
                required
              />
            </div>

            {/* BUTTON - Gradient Style */}
            <button
              type="submit"
              disabled={loading}
              style={{
                background: "linear-gradient(90deg, #004F8F 0%, #009B49 100%)",
              }}
              className="mt-2 w-full text-white py-3 rounded font-semibold hover:opacity-90 transition disabled:opacity-60 shadow-md"
            >
              {loading ? "Memproses..." : "Daftar Admin"}
            </button>

            <div className="my-2 border-t border-gray-300"></div>
          </form>

          {/* FOOTER LINKS */}
          <div className="flex flex-col gap-2">
            <p className="text-sm text-gray-600 text-center">
              Sudah punya akun?{" "}
              <Link to="/auth/login" className="text-blue-600 font-medium hover:underline">
                Login
              </Link>
            </p>

            <p className="text-center text-sm text-gray-600">
              Bukan Admin AUM?{" "}
              <Link
                to="/auth/register"
                className="text-blue-600 font-semibold hover:underline"
              >
                Daftar sebagai user
              </Link>
            </p>
          </div>

        </div>
      </div>
    </div>
  );
};

export default RegisterAum;