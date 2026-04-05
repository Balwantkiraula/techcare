import { useState } from "react";

const NAV_LINKS = [
  { id: "overview", label: "Overview" },
  { id: "patients", label: "Patients" },
  { id: "schedule", label: "Schedule" },
  { id: "message", label: "Message" },
  { id: "transactions", label: "Transactions" },
];

const PATIENTS = [
  { id: "1", name: "Emily Williams", gender: "Female", age: 18 },
  { id: "2", name: "Ryan Johnson", gender: "Male", age: 45 },
  { id: "3", name: "Brandon Mitchell", gender: "Male", age: 36 },
  { id: "4", name: "Jessica Taylor", gender: "Female", age: 28 },
  { id: "5", name: "Samantha Johnson", gender: "Female", age: 56 },
  { id: "6", name: "Ashley Martinez", gender: "Female", age: 54 },
  { id: "7", name: "Olivia Brown", gender: "Female", age: 32 },
];

const PROFILE_BY_ID = {
  "4": {
    dob: "August 23, 1996",
    contact: "(415) 555-1234",
    emergency: "(415) 555-5678",
    insurance: "Sunrise Health Assurance",
  },
};

const DEFAULT_PROFILE = {
  dob: "—",
  contact: "—",
  emergency: "—",
  insurance: "—",
};

const DIAGNOSES = [
  { name: "Hypertension", desc: "Chronic high blood pressure", status: "Under Observation" },
  { name: "Type 2 Diabetes", desc: "Insulin resistance and elevated blood sugar", status: "Cured" },
  { name: "Asthma", desc: "Recurrent episodes of bronchial constriction", status: "Inactive" },
];

const BP_MONTHS = ["Oct", "Nov", "Dec", "Jan", "Feb", "Mar"];
const BP_SYSTOLIC = [118, 128, 142, 150, 156, 160];
const BP_DIASTOLIC = [72, 74, 75, 76, 77, 78];

const LAB_RESULTS = [
  { id: "blood-tests", label: "Blood Tests" },
  { id: "ct-scans", label: "CT Scans" },
  { id: "radiology", label: "Radiology Reports" },
  { id: "x-rays", label: "X-Rays" },
  { id: "urine", label: "Urine Test" },
];

function Logo() {
  return (
    <div className="flex items-center gap-2 shrink-0">
      <svg width="40" height="40" viewBox="0 0 40 40" aria-hidden className="shrink-0">
        <rect x="2" y="2" width="16" height="16" rx="3" fill="#2d6cdf" />
        <rect x="22" y="2" width="16" height="16" rx="3" fill="#0bd9b3" />
        <rect x="2" y="22" width="16" height="16" rx="3" fill="#0bd9b3" />
        <rect x="22" y="22" width="16" height="16" rx="3" fill="#2d6cdf" />
      </svg>
      <span className="text-xl font-bold text-slate-800 tracking-tight">Tech.Care</span>
    </div>
  );
}

function IconSearch(props) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className={props.className} aria-hidden>
      <circle cx="11" cy="11" r="7" />
      <path d="M20 20l-4-4" strokeLinecap="round" />
    </svg>
  );
}

function IconMore(props) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={props.className} aria-hidden>
      <circle cx="12" cy="5" r="1.5" />
      <circle cx="12" cy="12" r="1.5" />
      <circle cx="12" cy="19" r="1.5" />
    </svg>
  );
}

function IconGear(props) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className={props.className} aria-hidden>
      <path d="M12 15a3 3 0 100-6 3 3 0 000 6z" />
      <path d="M19.4 15a1.65 1.65 0 00.33 1.82l.06.06a2 2 0 010 2.83 2 2 0 01-2.83 0l-.06-.06a1.65 1.65 0 00-1.82-.33 1.65 1.65 0 00-1 1.51V21a2 2 0 01-4 0v-.09A1.65 1.65 0 009 19.4a1.65 1.65 0 00-1.82.33l-.06.06a2 2 0 01-2.83-2.83l.06-.06a1.65 1.65 0 00-.33-1.82 1.65 1.65 0 00-1.51-1H3a2 2 0 010-4h.09A1.65 1.65 0 004.6 9a1.65 1.65 0 00-.33-1.82l-.06-.06a2 2 0 112.83-2.83l.06.06A1.65 1.65 0 009 4.6a1.65 1.65 0 001-1.51V3a2 2 0 014 0v.09a1.65 1.65 0 001 1.51 1.65 1.65 0 001.82-.33l.06-.06a2 2 0 012.83 2.83l-.06.06a1.65 1.65 0 00.33 1.82V9c.26.604.852.997 1.51 1H21a2 2 0 010 4h-.09a1.65 1.65 0 00-1.51 1z" />
    </svg>
  );
}

function IconMenu(props) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className={props.className} aria-hidden>
      <path d="M4 6h16M4 12h16M4 18h16" strokeLinecap="round" />
    </svg>
  );
}

function IconClose(props) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className={props.className} aria-hidden>
      <path d="M6 6l12 12M18 6L6 18" strokeLinecap="round" />
    </svg>
  );
}

function IconLungs(props) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className={props.className} aria-hidden>
      <path d="M6 3v10a4 4 0 004 4M18 3v10a4 4 0 01-4 4" strokeLinecap="round" />
      <path d="M10 3v14M14 3v14" />
    </svg>
  );
}

function IconThermo(props) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className={props.className} aria-hidden>
      <path d="M14 4v10.5a4 4 0 11-4 0V4a2 2 0 114 0z" />
    </svg>
  );
}

function IconHeart(props) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className={props.className} aria-hidden>
      <path d="M12 21s-7-4.5-7-10a4 4 0 017-2.5A4 4 0 0119 11c0 5.5-7 10-7 10z" />
    </svg>
  );
}

function IconCalendar(props) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className={props.className} aria-hidden>
      <rect x="3" y="5" width="18" height="16" rx="2" />
      <path d="M16 3v4M8 3v4M3 11h18" />
    </svg>
  );
}

function IconPhone(props) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className={props.className} aria-hidden>
      <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6 19.79 19.79 0 01-3.07-8.67A2 2 0 014.11 2h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z" />
    </svg>
  );
}

function IconShield(props) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className={props.className} aria-hidden>
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
    </svg>
  );
}

function IconUser(props) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className={props.className} aria-hidden>
      <circle cx="12" cy="8" r="4" />
      <path d="M6 20v-1a4 4 0 014-4h4a4 4 0 014 4v1" />
    </svg>
  );
}

function IconDownload(props) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className={props.className} aria-hidden>
      <path d="M12 4v11m0 0l-4-4m4 4l4-4" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M5 19h14" strokeLinecap="round" />
    </svg>
  );
}

function buildPolyline(values, width, height, minV, maxV) {
  const pad = 12;
  const h = height - pad * 2;
  const w = width - pad * 2;
  return values
    .map((v, i) => {
      const x = pad + (values.length === 1 ? w / 2 : (i / (values.length - 1)) * w);
      const t = (v - minV) / (maxV - minV);
      const y = pad + (1 - t) * h;
      return `${x},${y}`;
    })
    .join(" ");
}

function BloodPressureChart() {
  const w = 520;
  const h = 200;
  const minV = 60;
  const maxV = 180;
  const sysPts = buildPolyline(BP_SYSTOLIC, w, h, minV, maxV);
  const diaPts = buildPolyline(BP_DIASTOLIC, w, h, minV, maxV);
  const sysArr = sysPts.split(" ").map((p) => p.split(",").map(Number));
  const diaArr = diaPts.split(" ").map((p) => p.split(",").map(Number));

  return (
    <div className="rounded-2xl bg-chart-bg p-4 sm:p-6 w-full min-w-0">
      <div className="flex flex-col lg:flex-row lg:items-stretch gap-4 lg:gap-6">
        <div className="flex-1 min-w-0 overflow-x-auto">
          <h3 className="text-lg font-bold text-slate-800 mb-1">Blood Pressure</h3>
          <p className="text-sm text-slate-500 mb-4">Last 6 months</p>
          <svg
            viewBox={`0 0 ${w} ${h}`}
            className="w-full h-auto min-w-[260px] max-h-[200px]"
            preserveAspectRatio="xMidYMid meet"
            role="img"
            aria-label="Blood pressure trend, last six months"
          >
            <defs>
              <linearGradient id="sysFill" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#e66fd2" stopOpacity="0.25" />
                <stop offset="100%" stopColor="#e66fd2" stopOpacity="0" />
              </linearGradient>
            </defs>
            {[0, 1, 2, 3].map((i) => (
              <line
                key={i}
                x1="12"
                y1={12 + (i * (h - 24)) / 3}
                x2={w - 12}
                y2={12 + (i * (h - 24)) / 3}
                stroke="#e9d5ff"
                strokeWidth="1"
              />
            ))}
            <polyline
              fill="url(#sysFill)"
              stroke="none"
              points={`${sysPts} ${w - 12},${h - 12} 12,${h - 12}`}
            />
            <polyline fill="none" stroke="#e66fd2" strokeWidth="2.5" strokeLinejoin="round" strokeLinecap="round" points={sysPts} />
            <polyline fill="none" stroke="#8c6fc6" strokeWidth="2.5" strokeLinejoin="round" strokeLinecap="round" points={diaPts} />
            {sysArr.map(([x, y], i) => (
              <circle key={`s-${i}`} cx={x} cy={y} r="4" fill="#fff" stroke="#e66fd2" strokeWidth="2" />
            ))}
            {diaArr.map(([x, y], i) => (
              <circle key={`d-${i}`} cx={x} cy={y} r="4" fill="#fff" stroke="#8c6fc6" strokeWidth="2" />
            ))}
          </svg>
          <div className="flex justify-between text-xs text-slate-500 mt-2 px-1 min-w-[260px]">
            {BP_MONTHS.map((m) => (
              <span key={m}>{m}</span>
            ))}
          </div>
        </div>
        <div className="flex flex-row lg:flex-col gap-4 lg:gap-6 lg:justify-center shrink-0 lg:border-l lg:border-violet-200 lg:pl-6">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="h-2 w-2 rounded-full bg-chart-systolic" />
              <span className="text-sm font-medium text-slate-600">Systolic</span>
            </div>
            <p className="text-2xl font-bold text-slate-800">160</p>
            <p className="text-xs text-amber-700 mt-1 flex items-center gap-1">
              <span aria-hidden>▲</span> Higher than Average
            </p>
          </div>
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="h-2 w-2 rounded-full bg-chart-diastolic" />
              <span className="text-sm font-medium text-slate-600">Diastolic</span>
            </div>
            <p className="text-2xl font-bold text-slate-800">78</p>
            <p className="text-xs text-emerald-700 mt-1 flex items-center gap-1">
              <span aria-hidden>▼</span> Lower than Average
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

function LabResultsCard() {
  const [activeId, setActiveId] = useState("ct-scans");

  return (
    <section
      className="bg-white rounded-xl border-2 border-blue-500 shadow-sm overflow-hidden flex flex-col min-h-0"
      aria-labelledby="lab-results-heading"
    >
      <h2 id="lab-results-heading" className="px-4 pt-4 pb-2 text-base font-bold text-slate-900">
        Lab Results
      </h2>
      <ul
        className="px-2 pb-2 max-h-[168px] sm:max-h-[188px] overflow-y-auto overscroll-contain [scrollbar-width:thin] [scrollbar-color:#475569_#e2e8f0] lab-results-scroll"
        role="listbox"
        aria-label="Lab result categories"
      >
        {LAB_RESULTS.map((item) => {
          const selected = activeId === item.id;
          return (
            <li key={item.id}>
              <div
                className={`
                  flex items-center justify-between gap-3 rounded-md px-3 py-2.5 text-left transition-colors
                  ${selected ? "bg-slate-200" : "hover:bg-slate-100"}
                `}
              >
                <button
                  type="button"
                  role="option"
                  aria-selected={selected}
                  onClick={() => setActiveId(item.id)}
                  className="flex-1 min-w-0 text-left text-sm text-slate-600 font-medium focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 rounded"
                >
                  {item.label}
                </button>
                <button
                  type="button"
                  className="p-1.5 rounded-md text-slate-500 hover:text-blue-600 hover:bg-slate-100 shrink-0"
                  aria-label={`Download ${item.label}`}
                  onClick={(e) => e.stopPropagation()}
                >
                  <IconDownload className="w-5 h-5" />
                </button>
              </div>
            </li>
          );
        })}
      </ul>
    </section>
  );
}

function PatientAvatar({ name, size = "md" }) {
  const initials = name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
  const sizeCls = size === "lg" ? "h-24 w-24 text-2xl" : "h-11 w-11 text-sm";
  return (
    <div
      className={`${sizeCls} rounded-full bg-gradient-to-br from-violet-400 to-fuchsia-500 text-white font-semibold flex items-center justify-center shrink-0`}
      aria-hidden
    >
      {initials}
    </div>
  );
}

function App() {
  const [activeNav, setActiveNav] = useState("patients");
  const [selectedId, setSelectedId] = useState("4");
  const [mobileNavOpen, setMobileNavOpen] = useState(false);

  const selected = PATIENTS.find((p) => p.id === selectedId) ?? PATIENTS[0];
  const profile = PROFILE_BY_ID[selected.id] ?? DEFAULT_PROFILE;

  return (
    <div className="min-h-screen bg-slate-100 text-slate-800">
      <header className="sticky top-0 z-40 bg-white border-b border-slate-200 shadow-sm">
        <div className="max-w-[1600px] mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              className="xl:hidden p-2 -ml-2 rounded-lg text-slate-600 hover:bg-slate-100"
              onClick={() => setMobileNavOpen((o) => !o)}
              aria-expanded={mobileNavOpen}
              aria-label={mobileNavOpen ? "Close menu" : "Open menu"}
            >
              {mobileNavOpen ? <IconClose className="w-6 h-6" /> : <IconMenu className="w-6 h-6" />}
            </button>
            <Logo />
          </div>

          <nav
            className={`
              max-xl:fixed max-xl:inset-x-0 max-xl:top-16 max-xl:bg-white max-xl:border-b max-xl:border-slate-200 max-xl:shadow-lg
              max-xl:py-4 max-xl:px-4 max-xl:z-30
              ${mobileNavOpen ? "max-xl:block" : "max-xl:hidden"}
              xl:flex xl:items-center xl:justify-center xl:flex-1 xl:static xl:border-0 xl:shadow-none xl:py-0
            `}
            aria-label="Main"
          >
            <ul className="flex flex-col xl:flex-row xl:items-center gap-1 xl:gap-1">
              {NAV_LINKS.map((link) => (
                <li key={link.id}>
                  <a
                    href={`#${link.id}`}
                    className={`
                      block px-4 py-2.5 rounded-full text-sm font-medium text-center transition-colors
                      ${activeNav === link.id ? "bg-brand-teal text-white" : "text-slate-600 hover:bg-slate-100"}
                    `}
                    onClick={(e) => {
                      e.preventDefault();
                      setActiveNav(link.id);
                      setMobileNavOpen(false);
                    }}
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            <div className="hidden sm:flex items-center gap-3 text-right min-w-0">
              <div className="min-w-0">
                <p className="text-sm font-semibold text-slate-800 truncate">Dr. Jose Simmons</p>
                <p className="text-xs text-slate-500 truncate">General Practitioner</p>
              </div>
              <div
                className="h-10 w-10 rounded-full bg-slate-200 flex items-center justify-center text-slate-600 text-xs font-bold shrink-0"
                aria-hidden
              >
                JS
              </div>
            </div>
            <button type="button" className="p-2 rounded-lg text-slate-500 hover:bg-slate-100" aria-label="Settings">
              <IconGear className="w-5 h-5" />
            </button>
            <button type="button" className="p-2 rounded-lg text-slate-500 hover:bg-slate-100" aria-label="More options">
              <IconMore className="w-5 h-5" />
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-[1600px] mx-auto px-4 sm:px-6 py-4 sm:py-6">
        <div className="flex flex-col xl:flex-row gap-4 sm:gap-6 xl:items-start">
          {/* Patients list */}
          <aside className="w-full xl:w-[min(100%,280px)] xl:shrink-0 xl:max-h-[calc(100vh-5rem)] xl:overflow-y-auto xl:sticky xl:top-20">
            <div className="bg-white rounded-2xl border border-slate-200/80 shadow-sm overflow-hidden">
              <div className="flex items-center justify-between px-4 py-4 border-b border-slate-100">
                <h2 className="text-lg font-bold text-slate-800">Patients</h2>
                <button type="button" className="p-2 text-slate-400 hover:text-slate-600 rounded-lg hover:bg-slate-50" aria-label="Search patients">
                  <IconSearch className="w-5 h-5" />
                </button>
              </div>
              <ul className="divide-y divide-slate-100 max-h-[min(60vh,420px)] overflow-y-auto xl:max-h-none">
                {PATIENTS.map((p) => (
                  <li key={p.id}>
                    <button
                      type="button"
                      onClick={() => setSelectedId(p.id)}
                      className={`
                        w-full flex items-center gap-3 px-4 py-3 text-left transition-colors
                        ${selectedId === p.id ? "bg-brand-muted" : "hover:bg-slate-50"}
                      `}
                    >
                      <PatientAvatar name={p.name} />
                      <div className="flex-1 min-w-0">
                        <p className="font-bold text-slate-800 truncate">{p.name}</p>
                        <p className="text-sm text-slate-500">
                          {p.gender}, {p.age}
                        </p>
                      </div>
                      <IconMore className="w-4 h-4 text-slate-400 shrink-0" />
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          </aside>

          {/* Center column */}
          <div className="flex-1 min-w-0 flex flex-col gap-4 sm:gap-6">
            <section className="bg-white rounded-2xl border border-slate-200/80 shadow-sm p-4 sm:p-6">
              <h2 className="text-xl font-bold text-slate-800 mb-4">Diagnosis History</h2>
              <BloodPressureChart />
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4 mt-4 sm:mt-6">
                <div className="rounded-2xl bg-sky-50 p-4 flex flex-col gap-2">
                  <IconLungs className="w-8 h-8 text-sky-600" />
                  <p className="text-sm text-slate-600">Respiratory Rate</p>
                  <p className="text-xl font-bold text-slate-800">20 bpm</p>
                  <p className="text-sm text-slate-500">Normal</p>
                </div>
                <div className="rounded-2xl bg-rose-50 p-4 flex flex-col gap-2">
                  <IconThermo className="w-8 h-8 text-rose-500" />
                  <p className="text-sm text-slate-600">Temperature</p>
                  <p className="text-xl font-bold text-slate-800">98.6°F</p>
                  <p className="text-sm text-slate-500">Normal</p>
                </div>
                <div className="rounded-2xl bg-pink-50 p-4 flex flex-col gap-2 sm:col-span-1">
                  <IconHeart className="w-8 h-8 text-pink-500" />
                  <p className="text-sm text-slate-600">Heart Rate</p>
                  <p className="text-xl font-bold text-slate-800">78 bpm</p>
                  <p className="text-sm text-amber-800/80">Lower than Average</p>
                </div>
              </div>
            </section>

            <section className="bg-white rounded-2xl border border-slate-200/80 shadow-sm overflow-hidden">
              <div className="px-4 sm:px-6 py-4 border-b border-slate-100">
                <h2 className="text-lg font-bold text-slate-800">Diagnostic List</h2>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-sm min-w-[520px]">
                  <thead>
                    <tr className="bg-slate-50 text-left text-slate-500 font-medium">
                      <th className="px-4 sm:px-6 py-3">Problem/Diagnosis</th>
                      <th className="px-4 py-3 hidden md:table-cell">Description</th>
                      <th className="px-4 sm:px-6 py-3">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {DIAGNOSES.map((row) => (
                      <tr key={row.name} className="hover:bg-slate-50/80">
                        <td className="px-4 sm:px-6 py-3 font-semibold text-slate-800">{row.name}</td>
                        <td className="px-4 py-3 text-slate-600 hidden md:table-cell max-w-xs">{row.desc}</td>
                        <td className="px-4 sm:px-6 py-3 text-slate-700">{row.status}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>
          </div>

          {/* Profile + Lab Results (right column) */}
          <aside className="w-full xl:w-[min(100%,300px)] xl:shrink-0 flex flex-col gap-4 xl:sticky xl:top-20 xl:self-start">
            <div className="bg-white rounded-2xl border border-slate-200/80 shadow-sm p-6 text-center">
              <div className="flex flex-col items-center">
                <PatientAvatar name={selected.name} size="lg" />
                <h2 className="mt-4 text-2xl font-bold text-slate-800">{selected.name}</h2>
              </div>
              <ul className="mt-6 space-y-4 text-left">
                <li className="flex gap-3 items-start">
                  <IconCalendar className="w-5 h-5 text-slate-400 shrink-0 mt-0.5" />
                  <div>
                    <p className="text-xs text-slate-500">Date Of Birth</p>
                    <p className="text-sm font-medium text-slate-800">{profile.dob}</p>
                  </div>
                </li>
                <li className="flex gap-3 items-start">
                  <IconUser className="w-5 h-5 text-slate-400 shrink-0 mt-0.5" />
                  <div>
                    <p className="text-xs text-slate-500">Gender</p>
                    <p className="text-sm font-medium text-slate-800">{selected.gender}</p>
                  </div>
                </li>
                <li className="flex gap-3 items-start">
                  <IconPhone className="w-5 h-5 text-slate-400 shrink-0 mt-0.5" />
                  <div>
                    <p className="text-xs text-slate-500">Contact Info.</p>
                    <p className="text-sm font-medium text-slate-800">{profile.contact}</p>
                  </div>
                </li>
                <li className="flex gap-3 items-start">
                  <IconPhone className="w-5 h-5 text-slate-400 shrink-0 mt-0.5" />
                  <div>
                    <p className="text-xs text-slate-500">Emergency Contacts</p>
                    <p className="text-sm font-medium text-slate-800">{profile.emergency}</p>
                  </div>
                </li>
                <li className="flex gap-3 items-start">
                  <IconShield className="w-5 h-5 text-slate-400 shrink-0 mt-0.5" />
                  <div>
                    <p className="text-xs text-slate-500">Insurance Provider</p>
                    <p className="text-sm font-medium text-slate-800">{profile.insurance}</p>
                  </div>
                </li>
              </ul>
            </div>

            <button
              type="button"
              className="w-full max-w-xs mx-auto rounded-full bg-brand-teal text-slate-900 font-bold py-3 px-6 shadow-sm hover:opacity-95 transition-opacity"
            >
              Show All Information
            </button>

            <LabResultsCard />
          </aside>
        </div>
      </main>
    </div>
  );
}

export default App;
