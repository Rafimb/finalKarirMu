import pieIcon from "../../../assets/icons/ProfilAum/pie-chart-alt.svg";

export default function ProfileStepper({
  activeStep,
  onStepChange,
  step1Complete,
  step2Complete,
  step3Complete,
}) {
  const steps = [
    { id: 1, title: "Profil & Dokumen", done: step1Complete },
    { id: 2, title: "Pendidikan", done: step2Complete },
    { id: 3, title: "Pengalaman & Keahlian", done: step3Complete },
  ];

  return (
    <div className="relative bg-white rounded-b-xl shadow-sm px-6 py-5 overflow-hidden">
      
      {/* ===== GARIS PROGRESS ATAS (GRADIENT) ===== */}
      <div className="absolute top-0 left-0 w-full h-1">
        <div
          className="h-full transition-all duration-500"
          style={{
            width: `${(activeStep / steps.length) * 100}%`,
            background: "linear-gradient(90deg, #004F8F 0%, #009B49 100%)",
          }}
        />
      </div>

      {/* ===== ISI STEPPER ===== */}
      <div className="flex items-center pt-4">
        {steps.map((step, index) => {
          const isActive = activeStep === step.id;
          const isDone = step.done;

          return (
            <div key={step.id} className="flex items-center flex-1">
              <button
                type="button"
                onClick={() => onStepChange(step.id)}
                className="flex items-center gap-3 focus:outline-none text-left"
              >
                {/* ICON LOGIC */}
                {isDone ? (
                  /* SVG Centang Hijau (Pengganti TickCircle agar tidak error) */
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M12 22C17.5 22 22 17.5 22 12C22 6.5 17.5 2 12 2C6.5 2 2 6.5 2 12C2 17.5 6.5 22 12 22Z" fill="#22C55E"/>
                    <path d="M7.75 12.0001L10.58 14.8301L16.25 9.17004" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                ) : (
                  <img
                    src={pieIcon}
                    alt="step"
                    className="w-4 h-4"
                    style={{
                      filter: isActive 
                        ? "none" 
                        : "brightness(0) saturate(100%) invert(18%) sepia(97%) saturate(5196%) hue-rotate(349deg) brightness(93%) contrast(95%)",
                    }}
                  />
                )}

                {/* TEXT */}
                <div>
                  <p
                    className={`text-sm font-semibold transition-colors ${
                      isActive ? "text-blue-700" : isDone ? "text-gray-800" : "text-[#DA1E28]"
                    }`}
                  >
                    {step.id}. {step.title}
                  </p>
                  <p className={`text-xs ${isDone ? "text-gray-500" : "text-[#DA1E28]"}`}>
                    {isDone ? "Selesai" : "Belum Lengkap"}
                  </p>
                </div>
              </button>

              {/* ===== GARIS HORIZONTAL ===== */}
              {index !== steps.length - 1 && (
                <div className="flex-1 mx-6 h-px bg-gray-200" />
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}