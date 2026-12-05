import { useEffect, useMemo, useRef, useState } from "react";
import ProjectScreenCarousel from "./ProjectScreenCarousel";
import { scrollToSection } from "../utils/scrollToSection";

const PROJECTS = [
  {
    id: "karyaflow",
    num: "01",
    title: "KaryaFlow",
    stack: "nextjs",
    stackLabel: "Next.js 16 · Prisma 7",
    category: "Employee Portal & HRIS Platform",
    url: "https://karyaflow.vercel.app",
    githubUrl: "https://github.com/reyhanhmdani/KaryaFLow",
    specHighlight: "Next.js 16 App Router · Prisma v7 PostgreSQL · Haversine 100m Geofence · A4 Payroll Engine",
    desc: "Platform ESS & HRIS full-stack multi-role (Employee, HR Admin, Executive Read-Only) dengan presensi GPS geofence 100m & peta interaktif Leaflet/OpenStreetMap, approval cuti transaksional ($transaction), serta kalkulasi payroll deterministik lengkap dengan slip gaji A4 resmi.",
    tags: ["#NextJS16", "#TypeScript", "#PrismaORM", "#PostgreSQL", "#Leaflet"],
    screens: [
      {
        src: "/image/karyaflow/01-login-desktop.png",
        label: "Login Portal",
        caption: "Split-screen workspace authentication & akses cepat demo multi-role",
        orientation: "desktop",
      },
      {
        src: "/image/karyaflow/02-emp-overview-mobile.png",
        label: "Employee Home",
        caption: "Ringkasan workspace karyawan, status presensi WIB & saldo cuti tahunan",
        orientation: "mobile",
      },
      {
        src: "/image/karyaflow/03-emp-presensi-mobile.png",
        label: "Clock Terminal",
        caption: "Terminal presensi jam WIB real-time dengan rekap bulanan & toleransi radius",
        orientation: "mobile",
      },
      {
        src: "/image/karyaflow/03b-emp-presensi-radar-mobile.png",
        label: "Geofence Radar",
        caption: "Peta radar OpenStreetMap Leaflet dengan validasi jarak Haversine & mode demo GPS",
        orientation: "mobile",
      },
      {
        src: "/image/karyaflow/04-hr-payroll-desktop.png",
        label: "HR Payroll",
        caption: "Manajemen penggajian HR Admin: denda telat, potongan BPJS 5% & status cair",
        orientation: "desktop",
      },
      {
        src: "/image/karyaflow/05-payslip-a4-desktop.png",
        label: "A4 Payslip",
        caption: "Cetak slip gaji A4 resmi berformat audit dengan rincian penerimaan & potongan",
        orientation: "desktop",
      },
      {
        src: "/image/karyaflow/06-bos-overview-desktop.png",
        label: "Executive View",
        caption: "Dashboard read-only direktur untuk audit disiplin absensi HR, SLA cuti & KPI",
        orientation: "desktop",
      },
    ],
  },
  {
    id: "ayobuatbaik",
    num: "02",
    title: "ayobuatbaik.com",
    stack: "laravel",
    stackLabel: "Laravel 11 · MySQL",
    category: "Crowdfunding & Social Impact Platform",
    url: "https://ayobuatbaik.com",
    specHighlight: "Rp 95Jt+ Dana Terkumpul · 538+ Transaksi Terverifikasi · Dual CMS & Mobile",
    desc: "Platform donasi publik mobile-first beserta Admin CMS komprehensif untuk pengelolaan program kampanye, rekonsiliasi transaksi Midtrans (gross/fee/net), ekspor data CSV, dan otomasi notifikasi WhatsApp API.",
    tags: ["#Laravel11", "#AdminCMS", "#MySQL", "#Tailwind", "#Midtrans"],
    screens: [
      {
        src: "/image/ayobuatbaik_admin_dashboard.png",
        label: "Admin CMS",
        caption: "Dashboard kontrol kampanye, total dana & transaksi donasi",
        orientation: "desktop",
      },
      {
        src: "/image/ayobuatbaik_admin_programs.png",
        label: "Program Mgr",
        caption: "Pengelolaan status kampanye, target & penggalang dana",
        orientation: "desktop",
      },
      {
        src: "/image/ayobuatbaik_admin_transactions.png",
        label: "Transactions",
        caption: "Audit fee transaksi Midtrans & ekspor CSV donatur",
        orientation: "desktop",
      },
      {
        src: "/image/ayobuatbaik_1.png",
        label: "Public Home",
        caption: "Tampilan publik mobile-first & program pilihan",
        orientation: "mobile",
      },
      {
        src: "/image/ayobuatbaik_2.png",
        label: "Campaign Flow",
        caption: "Detail progres donasi & alur sedekah instan",
        orientation: "mobile",
      },
    ],
  },
  {
    id: "reyclinic",
    num: "03",
    title: "ReyClinic",
    stack: "golang",
    stackLabel: "Go 1.24 · React 19",
    category: "Full-Stack Healthcare Management System",
    url: "https://reyclinic.vercel.app",
    githubUrl: "https://github.com/reyhanhmdani/Clinic_APP_BOOTCAMPS",
    specHighlight: "10.29 MB RAM Idle Alpine Binary · Native WebSockets · 3-Tier Clean Architecture",
    desc: "Sistem Informasi & Manajemen Klinik Medis end-to-end dengan antrean WebSocket real-time tanpa refresh, Electronic Medical Records (EMR), pemotongan stok apotek otomatis, dan integrasi kasir Midtrans QRIS.",
    tags: ["#Golang", "#React19", "#WebSocket", "#PostgreSQL", "#Midtrans"],
    screens: [
      {
        src: "/image/clinic_admin_1.png",
        label: "Admin Queue",
        caption: "Dashboard operasional & antrean pasien real-time",
        orientation: "desktop",
      },
      {
        src: "/image/clinic_admin_2.png",
        label: "EMR Master",
        caption: "Database rekam medis & profil pasien terstruktur",
        orientation: "desktop",
      },
      {
        src: "/image/clinic_admin_3.png",
        label: "QRIS Cashier",
        caption: "Rekapitulasi kasir, faktur tagihan & pelunasan QRIS",
        orientation: "desktop",
      },
      {
        src: "/image/clinic_patient_1.png",
        label: "Patient Portal",
        caption: "Antarmuka mobile pasien & pendaftaran poli dokter",
        orientation: "mobile",
      },
      {
        src: "/image/clinic_patient_2.png",
        label: "E-Prescription",
        caption: "Riwayat diagnosa, rincian obat & bayar tagihan QRIS",
        orientation: "mobile",
      },
    ],
  },
  {
    id: "andreraditya",
    num: "04",
    title: "andreraditya.guru",
    stack: "laravel",
    stackLabel: "Laravel · Blade SSR",
    category: "Personal & Educational Media Portal",
    url: "https://andreraditya.guru",
    specHighlight: "Server-Side Rendered · Structured SEO · Book & Kajian Portal",
    desc: "Portal personal dan literasi untuk Ust. Andre Raditya yang menggabungkan modul artikel kajian, etalase karya buku, profil dakwah, serta optimasi struktur SEO untuk perayapan mesin pencari.",
    tags: ["#Laravel", "#Blade", "#SEO", "#MySQL"],
    screens: [
      {
        src: "/image/andreraditya_1.png",
        label: "Editorial Hero",
        caption: "Halaman pembuka profil personal & navigasi kajian",
        orientation: "desktop",
      },
      {
        src: "/image/andreraditya_2.png",
        label: "Book Showcase",
        caption: "Bagian etalase karya buku Rezeki Level 9",
        orientation: "desktop",
      },
    ],
  },
  {
    id: "selfa",
    num: "05",
    title: "selfa.sch.id",
    stack: "react",
    stackLabel: "React · Vite SPA",
    category: "Institutional & School Portal",
    url: "https://selfa.sch.id",
    specHighlight: "Zero-Bloat SPA · Responsive Campus Portal · Fast Asset Delivery",
    desc: "Situs web resmi Sekolah Alam & Pondok Pesantren Sayf El Falah di Klaten yang dibangun dengan React SPA ringan untuk menyajikan profil lembaga, program unggulan, dan informasi penerimaan santri.",
    tags: ["#React", "#Vite", "#Tailwind", "#SPA"],
    screens: [
      {
        src: "/image/porto-selfa.avif",
        label: "School Hero",
        caption: "Landing utama Sekolah Sayf El Falah Klaten",
        orientation: "desktop",
      },
      {
        src: "/image/selfa.avif",
        label: "Full Campus",
        caption: "Visual lingkungan kampus & alur pengenalan program",
        orientation: "desktop",
      },
    ],
  },
];

const FILTER_TABS = [
  { id: "all", label: "All Works" },
  { id: "nextjs", label: "Next.js" },
  { id: "golang", label: "Go" },
  { id: "laravel", label: "Laravel" },
  { id: "react", label: "React" },
];

export default function Projects() {
  const [filter, setFilter] = useState("all");
  const [activeId, setActiveId] = useState(PROJECTS[0].id);
  const stageRefs = useRef({});

  const filteredProjects = useMemo(() => {
    if (filter === "all") return PROJECTS;
    return PROJECTS.filter((project) => project.stack === filter);
  }, [filter]);

  const handleFilterChange = (nextFilter) => {
    setFilter(nextFilter);
    const nextList =
      nextFilter === "all"
        ? PROJECTS
        : PROJECTS.filter((project) => project.stack === nextFilter);
    if (nextList.length > 0 && !nextList.some((p) => p.id === activeId)) {
      setActiveId(nextList[0].id);
    }
  };

  // Track which project stage sits in the upper-middle desktop viewport
  useEffect(() => {
    const elements = filteredProjects
      .map((p) => stageRefs.current[p.id])
      .filter(Boolean);

    if (elements.length === 0) return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);

        if (visible.length > 0) {
          const id = visible[0].target.getAttribute("data-project-id");
          if (id) setActiveId(id);
        }
      },
      {
        rootMargin: "-20% 0px -45% 0px",
        threshold: [0.15, 0.45],
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [filteredProjects]);

  const activeProject =
    filteredProjects.find((p) => p.id === activeId) || filteredProjects[0];

  const handleJumpToStage = (projectId) => {
    setActiveId(projectId);
    scrollToSection(`#stage-${projectId}`, { offset: 96 });
  };

  return (
    <section id="projects" className="space-y-10 pt-6">
      {/* Portfolio Section Header + Stack Filter */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-white/10 pb-6">
        <div>
          <span className="font-mono text-xs font-bold text-[#E86642] uppercase tracking-[0.2em] block mb-1.5">
            Selected Works
          </span>
          <h2 className="font-syne font-black text-[1.75rem] sm:text-4xl lg:text-5xl tracking-tight text-white uppercase">
            Engineering Projects
          </h2>
          <p className="text-xs sm:text-sm text-neutral-400 max-w-[60ch] mt-2 leading-relaxed font-sans font-light">
            Sistem produksi dan studi kasus full-stack. Geser galeri per proyek untuk meninjau tampilan Admin CMS hingga antarmuka mobile pengguna.
          </p>
        </div>

        {/* Filter Tabs */}
        <div
          role="tablist"
          aria-label="Filter proyek berdasarkan teknologi"
          className="flex flex-wrap items-center gap-1 bg-[#121212] p-1 rounded-sm border border-white/15 font-mono text-xs text-neutral-300 w-fit self-start md:self-end"
        >
          {FILTER_TABS.map((tab) => {
            const count =
              tab.id === "all"
                ? PROJECTS.length
                : PROJECTS.filter((p) => p.stack === tab.id).length;
            const isSelected = filter === tab.id;

            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => handleFilterChange(tab.id)}
                className={`px-3 sm:px-3.5 py-1.5 rounded-sm font-semibold transition-all duration-200 cursor-pointer uppercase tracking-wider text-[11px] flex items-center gap-1.5 ${
                  isSelected
                    ? "bg-[#C94320] text-white font-bold shadow-sm"
                    : "text-neutral-400 hover:text-white"
                }`}
              >
                <span>{tab.label}</span>
                <span className={`text-[9px] tabular-nums ${isSelected ? "text-white/80" : "text-neutral-500"}`}>
                  {count}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Desktop Sticky Split Layout + Mobile Clean Editorial Flow */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
        
        {/* LEFT COLUMN: STICKY ACTIVE CASE DOSSIER (DESKTOP ONLY) */}
        {activeProject && (
          <aside className="hidden lg:flex lg:col-span-5 lg:sticky lg:top-24 min-w-0 overflow-hidden flex-col gap-6 bg-[#111111] border border-white/15 rounded-sm p-6 xl:p-7 shadow-[0_24px_60px_-24px_rgba(0,0,0,0.9)]">
            {/* Interactive Project Switcher Rail */}
            <nav aria-label="Navigasi daftar proyek" className="flex flex-wrap gap-1.5 pb-4 border-b border-white/10">
              {filteredProjects.map((proj) => {
                const isCurrent = proj.id === activeProject.id;
                return (
                  <button
                    key={proj.id}
                    type="button"
                    aria-current={isCurrent ? "true" : undefined}
                    onClick={() => handleJumpToStage(proj.id)}
                    className={`px-2.5 py-1 rounded-sm font-mono text-[10px] uppercase tracking-wider transition-colors cursor-pointer flex items-center gap-1.5 border ${
                      isCurrent
                        ? "bg-[#C94320] text-white border-[#C94320] font-bold"
                        : "bg-black/40 text-neutral-400 hover:text-white border-white/10"
                    }`}
                  >
                    <span className="tabular-nums opacity-75">{proj.num}</span>
                    <span>{proj.title}</span>
                  </button>
                );
              })}
            </nav>

            {/* Active Project Details (smooth entrance on active case change) */}
            <div key={activeProject.id} className="panel-enter space-y-4 min-w-0">
              <div className="flex items-center justify-between font-mono text-[11px] text-neutral-400 uppercase tracking-wider gap-2">
                <span className="text-[#E86642] font-bold truncate">{activeProject.stackLabel}</span>
                <span className="tabular-nums shrink-0">
                  Case {activeProject.num} / {String(PROJECTS.length).padStart(2, "0")}
                </span>
              </div>

              <div className="min-w-0">
                <h3 className="font-syne font-black text-[clamp(1.2rem,1.65vw,1.7rem)] text-white uppercase tracking-[-0.03em] leading-[1.08] break-words">
                  {activeProject.title}
                </h3>
                <p className="font-mono text-xs text-neutral-400 mt-2">
                  {activeProject.category}
                </p>
              </div>

              <div className="border-y border-white/10 py-3 font-mono text-[11px] text-neutral-200 leading-snug">
                {activeProject.specHighlight}
              </div>

              <p className="text-sm text-neutral-300 leading-relaxed font-sans">
                {activeProject.desc}
              </p>

              <div className="flex flex-wrap gap-1.5 pt-1">
                {activeProject.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-2.5 py-1 rounded-sm bg-white/[0.04] border border-white/10 text-neutral-300 font-mono text-[10px]"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            {/* Direct Action Buttons */}
            <div className="pt-2 flex flex-wrap items-center gap-3">
              {activeProject.url && (
                <a
                  href={activeProject.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 min-w-[140px] px-5 py-3 rounded-sm bg-[#C94320] hover:bg-[#DF522D] text-white font-mono font-bold text-xs uppercase tracking-wider transition-all active:scale-[0.99] flex items-center justify-center gap-2 shadow-sm"
                >
                  <span>Buka Live Demo</span>
                  <i className="fa-solid fa-arrow-up-right-from-square text-[10px]" aria-hidden="true"></i>
                </a>
              )}
              {activeProject.githubUrl && (
                <a
                  href={activeProject.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`${
                    activeProject.url
                      ? "px-4 bg-neutral-900 hover:bg-neutral-800 border border-white/15 text-neutral-200 hover:text-white"
                      : "flex-1 min-w-[140px] px-5 bg-[#C94320] hover:bg-[#DF522D] text-white font-bold"
                  } py-3 rounded-sm font-mono text-xs uppercase tracking-wider transition-colors flex items-center justify-center gap-2`}
                >
                  <i className="fa-brands fa-github text-sm" aria-hidden="true"></i>
                  <span>Repo</span>
                </a>
              )}
            </div>
          </aside>
        )}

        {/* RIGHT COLUMN: SCROLLING MULTI-SCREEN STAGES */}
        <div className="lg:col-span-7 min-w-0 space-y-14 lg:space-y-20">
          {filteredProjects.map((project) => {
            const isActive = activeProject?.id === project.id;
            const externalUrl = project.url || project.githubUrl;
            const externalLabel = project.url
              ? project.url.replace(/^https?:\/\//, "")
              : "github.com/reyhanhmdani";

            return (
              <article
                id={`stage-${project.id}`}
                key={project.id}
                ref={(el) => {
                  stageRefs.current[project.id] = el;
                }}
                data-project-id={project.id}
                className={`space-y-5 transition-all duration-300 ${
                  filteredProjects.length > 1 && !isActive
                    ? "lg:opacity-65 hover:opacity-100"
                    : "opacity-100"
                }`}
              >
                {/* Stage Header (Full metadata inline on Mobile/Tablet, compact title bar on Desktop) */}
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-3">
                  <div className="flex items-center gap-3 min-w-0">
                    <span className="font-mono text-xs font-bold text-[#E86642] tabular-nums shrink-0">
                      [{project.num}]
                    </span>
                    <h3 className="font-syne font-bold text-lg sm:text-2xl text-white uppercase tracking-tight break-words">
                      {project.title}
                    </h3>
                  </div>
                  {externalUrl && (
                    <a
                      href={externalUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-mono text-[11px] text-neutral-300 hover:text-white uppercase tracking-wider flex items-center gap-1.5 transition-colors"
                    >
                      <span>{externalLabel}</span>
                      <i className="fa-solid fa-arrow-up-right-from-square text-[9px]" aria-hidden="true"></i>
                    </a>
                  )}
                </div>

                {/* Mobile/Tablet Narrative Block (< lg) */}
                <div className="lg:hidden space-y-3">
                  <div className="flex flex-wrap items-center gap-2 font-mono text-[10px] uppercase tracking-wider">
                    <span className="text-[#E86642] font-bold">{project.stackLabel}</span>
                    <span className="text-neutral-600">·</span>
                    <span className="text-neutral-400">{project.category}</span>
                  </div>
                  <p className="text-xs sm:text-sm text-neutral-300 leading-relaxed font-sans">
                    {project.desc}
                  </p>
                  <div className="font-mono text-[10px] text-neutral-300 border-y border-white/10 py-2">
                    {project.specHighlight}
                  </div>
                </div>

                {/* Horizontal Snap Multi-Screen Showcase */}
                <ProjectScreenCarousel title={project.title} screens={project.screens} />

                {/* Mobile/Tablet Tags + Action Buttons (< lg) */}
                <div className="lg:hidden flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-1">
                  <div className="flex flex-wrap gap-1.5">
                    {project.tags.slice(0, 4).map((tag) => (
                      <span
                        key={tag}
                        className="px-2 py-0.5 rounded-sm bg-white/5 border border-white/10 text-neutral-300 font-mono text-[10px]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    {project.githubUrl && (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="px-3 py-2 rounded-sm bg-neutral-900 border border-white/15 text-neutral-200 font-mono text-[11px] uppercase tracking-wider flex items-center gap-1.5"
                      >
                        <i className="fa-brands fa-github text-xs" aria-hidden="true"></i>
                        <span>Repo</span>
                      </a>
                    )}
                    {project.url && (
                      <a
                        href={project.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="px-4 py-2 rounded-sm bg-[#C94320] hover:bg-[#DF522D] text-white font-mono font-bold text-[11px] uppercase tracking-wider flex items-center gap-1.5 transition-colors"
                      >
                        <span>Live</span>
                        <i className="fa-solid fa-arrow-up-right-from-square text-[9px]" aria-hidden="true"></i>
                      </a>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
