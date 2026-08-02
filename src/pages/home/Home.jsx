import { useEffect, useState } from "react";
import { Play, ArrowRight, Download, Loader2 } from "lucide-react";
import Hero from "../../components/Hero";
import { useLanguage } from "../../context/LanguageContext";
import { supabase } from "../../lib/supabaseClient";

const content = {
  holdingLabel: { id: "BUMN Industri Pertahanan", en: "State-Owned Defense Industry" },
  memberOf: { id: "(Member of DEFEND ID)", en: "(Member of DEFEND ID)" },
  playVideoLabel: { id: "Putar video profil", en: "Play profile video" },
  profileTitle: { id: "Profil", en: "Profile" },
  profileDesc: {
    id: "PT Akar Emas bergerak di bidang teknologi, bisnis, dan solusi digital untuk mendukung pertumbuhan perusahaan yang modern dan berkelanjutan.",
    en: "PT Akar Emas operates in technology, business, and digital solutions to support modern and sustainable company growth.",
  },
  readMore: { id: "Baca Selanjutnya", en: "Read More" },
  techBusinessTitle: { id: "Teknologi & Bisnis", en: "Technology & Business" },
  techBusinessEmpty: {
    id: "Belum ada konten teknologi & bisnis.",
    en: "No technology & business content yet.",
  },
  annualReportLabel: { id: "Annual Report 2024", en: "Annual Report 2024" },
  annualReportTitle: {
    id: "Transformasi Pertahanan Menuju Masa Depan",
    en: "Transforming Defense Toward the Future",
  },
  download: { id: "Unduh", en: "Download" },
  newsTitle: { id: "Berita", en: "News" },
  newsEmpty: { id: "Belum ada berita yang dipublikasikan.", en: "No news published yet." },
  readMoreShort: { id: "Baca Selengkapnya", en: "Read More" },
  gcgTitle: { id: "Pedoman Struktur GCG", en: "GCG Structure Guidelines" },
  gcgDesc: {
    id: "Panduan Pedoman Struktur Corporate Governance PT Akar Emas dalam menjalankan pengelolaan perusahaan yang bersih dan berlandaskan Good Corporate Governance.",
    en: "PT Akar Emas's Corporate Governance Structure guidelines for running clean company management based on Good Corporate Governance.",
  },
  readFurther: { id: "Baca Selengkapnya", en: "Read Further" },
  childCompaniesTitle: { id: "Anak Perusahaan Akar Emas", en: "Akar Emas Subsidiaries" },
  childCompaniesEmpty: {
    id: "Belum ada data anak perusahaan.",
    en: "No subsidiary data yet.",
  },
};

// Logo statis holding (bukan bagian konten yang dikelola admin,
// jadi tetap hardcode di sini)
const holdingSubsidiaries = [
  { name: "Dahana", logo: "/assets/logos/dahana.png" },
  { name: "Pindad", logo: "/assets/logos/pindad.png" },
  { name: "Dirgantara Indonesia", logo: "/assets/logos/dirgantara.png" },
  { name: "PAL Indonesia", logo: "/assets/logos/pal.png" },
];

const LOGOS_PER_PAGE = 4;

function formatDate(dateStr, language) {
  if (!dateStr) return "";
  return new Date(dateStr).toLocaleDateString(language === "id" ? "id-ID" : "en-US", {
    day: "numeric", month: "long", year: "numeric",
  });
}

export default function Home() {
  const { language } = useLanguage();

  // ---- Data dari Supabase ----
  const [news, setNews] = useState([]);
  const [loadingNews, setLoadingNews] = useState(true);

  const [techHighlights, setTechHighlights] = useState([]);
  const [loadingTech, setLoadingTech] = useState(true);

  const [subsidiaries, setSubsidiaries] = useState([]);
  const [loadingSubsidiaries, setLoadingSubsidiaries] = useState(true);

  const [childPage, setChildPage] = useState(0);
  const totalPages = Math.max(1, Math.ceil(subsidiaries.length / LOGOS_PER_PAGE));

  useEffect(() => {
    let isMounted = true;
    async function fetchNews() {
      setLoadingNews(true);
      const { data, error } = await supabase
        .from("news")
        .select("*")
        .order("published_date", { ascending: false })
        .limit(3);
      if (isMounted && !error) setNews(data || []);
      setLoadingNews(false);
    }
    fetchNews();
    return () => { isMounted = false; };
  }, []);

  useEffect(() => {
    let isMounted = true;
    async function fetchTech() {
      setLoadingTech(true);
      const { data, error } = await supabase
        .from("business_highlights")
        .select("*")
        .order("sort_order", { ascending: true })
        .limit(4);
      if (isMounted && !error) setTechHighlights(data || []);
      setLoadingTech(false);
    }
    fetchTech();
    return () => { isMounted = false; };
  }, []);

  useEffect(() => {
    let isMounted = true;
    async function fetchSubsidiaries() {
      setLoadingSubsidiaries(true);
      const { data, error } = await supabase
        .from("subsidiaries")
        .select("*")
        .order("sort_order", { ascending: true });
      if (isMounted && !error) setSubsidiaries(data || []);
      setLoadingSubsidiaries(false);
    }
    fetchSubsidiaries();
    return () => { isMounted = false; };
  }, []);

  useEffect(() => {
    if (totalPages <= 1) return;
    const t = setInterval(() => {
      setChildPage((p) => (p + 1) % totalPages);
    }, 4000);
    return () => clearInterval(t);
  }, [totalPages]);

  return (
    <div className="min-h-screen bg-white">
      <Hero />

      {/* Holding Danantara */}
      <section className="border-b border-slate-100 py-10">
        <div className="mx-auto flex max-w-7xl items-center justify-center px-4">
          <img
            src="/assets/logos/danantara-indonesia.png"
            alt="Danantara Indonesia"
            className="h-10 w-auto opacity-90"
          />
        </div>
      </section>

      {/* BUMN Industri Pertahanan / DEFEND ID + anak usaha holding (statis) */}
      <section className="py-14">
        <div className="mx-auto max-w-7xl px-4 text-center">
          <h2 className="text-lg font-medium text-slate-500">
            {content.holdingLabel[language]}{" "}
            <span className="font-semibold text-slate-700">
              {content.memberOf[language]}
            </span>
          </h2>

          <div className="mt-6 flex items-center justify-center gap-6">
            <img src="/assets/logos/defend-id.png" alt="DEFEND ID - Defence Industry Indonesia" className="h-14 w-auto" />
            <span className="h-10 w-px bg-slate-200" />
            <img src="/assets/logos/akar-emas.png" alt="PT Akar Emas" className="h-14 w-auto" />
          </div>

          <div className="mt-10 grid grid-cols-2 items-center gap-x-8 gap-y-10 sm:grid-cols-4">
            {holdingSubsidiaries.map((s) => (
              <div key={s.name} className="flex items-center justify-center">
                <img src={s.logo} alt={s.name} title={s.name} className="h-12 w-auto grayscale transition hover:grayscale-0" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Profil */}
      <section className="bg-gradient-to-r from-red-800 via-red-700 to-red-600">
        <div className="mx-auto grid max-w-7xl items-center gap-8 px-4 py-16 lg:grid-cols-2 lg:px-8">
          <button
            aria-label={content.playVideoLabel[language]}
            className="group relative flex aspect-video w-full items-center justify-center overflow-hidden rounded-xl bg-slate-900"
          >
            <img
              src="/assets/profile/video-thumbnail.jpg"
              alt={content.playVideoLabel[language]}
              className="absolute inset-0 h-full w-full object-cover opacity-70"
            />
            <span className="relative flex h-16 w-16 items-center justify-center rounded-full bg-white/90 transition group-hover:scale-105">
              <Play className="h-6 w-6 fill-red-600 text-red-600" />
            </span>
          </button>

          <div className="text-white">
            <h2 className="text-3xl font-bold sm:text-4xl">{content.profileTitle[language]}</h2>
            <p className="mt-4 text-sm leading-relaxed text-red-50 sm:text-base">
              {content.profileDesc[language]}
            </p>
            <a
              href="/company/profile"
              className="mt-6 inline-flex items-center gap-2 rounded-md bg-slate-900 px-6 py-3 text-sm font-semibold text-white transition hover:bg-slate-800"
            >
              {content.readMore[language]}
              <ArrowRight className="h-4 w-4" />
            </a>
          </div>
        </div>
      </section>

      {/* Teknologi & Bisnis - dari Supabase */}
      <section className="py-16">
        <div className="mx-auto max-w-7xl px-4 lg:px-8">
          <h2 className="text-center text-3xl font-bold text-slate-800">
            {content.techBusinessTitle[language]}
          </h2>

          {loadingTech ? (
            <div className="flex justify-center py-16 text-slate-400">
              <Loader2 className="h-6 w-6 animate-spin" />
            </div>
          ) : techHighlights.length === 0 ? (
            <p className="py-10 text-center text-sm text-slate-500">{content.techBusinessEmpty[language]}</p>
          ) : (
            <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2">
              {techHighlights.map((t) => {
                const title = language === "id" ? t.title_id : t.title_en;
                return (
                  <a
                    key={t.id}
                    href={t.link || "/technology"}
                    className="group relative aspect-[16/10] overflow-hidden rounded-xl"
                  >
                    <img
                      src={t.image_url || "/assets/tech/placeholder.jpg"}
                      alt={title}
                      className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-900/70 via-slate-900/0 to-transparent" />
                    <span className="absolute bottom-4 left-4 text-sm font-semibold text-white">
                      {title}
                    </span>
                  </a>
                );
              })}
            </div>
          )}
        </div>
      </section>

      {/* Annual Report (statis, 1 dokumen tetap) */}
      <section className="bg-slate-50 py-16">
        <div className="mx-auto flex max-w-7xl flex-col items-center gap-8 px-4 lg:flex-row lg:justify-center lg:gap-16">
          <img
            src="/assets/annual-report/cover-2024.jpg"
            alt={content.annualReportTitle[language]}
            className="h-72 w-auto rounded-md shadow-xl"
          />
          <div className="text-center lg:text-left">
            <p className="text-sm font-semibold uppercase tracking-wide text-red-600">
              {content.annualReportLabel[language]}
            </p>
            <h3 className="mt-2 max-w-sm text-2xl font-bold text-slate-800">
              {content.annualReportTitle[language]}
            </h3>
            <a
              href="/assets/annual-report/annual-report-2024.pdf"
              target="_blank"
              rel="noreferrer"
              className="mt-6 inline-flex items-center gap-2 rounded-md bg-red-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-red-700"
            >
              <Download className="h-4 w-4" />
              {content.download[language]}
            </a>
          </div>
        </div>
      </section>

      {/* Berita - dari Supabase */}
      <section className="py-16">
        <div className="mx-auto max-w-7xl px-4 lg:px-8">
          <h2 className="text-center text-3xl font-bold text-slate-800">
            {content.newsTitle[language]}
          </h2>

          {loadingNews ? (
            <div className="flex justify-center py-16 text-slate-400">
              <Loader2 className="h-6 w-6 animate-spin" />
            </div>
          ) : news.length === 0 ? (
            <p className="py-10 text-center text-sm text-slate-500">{content.newsEmpty[language]}</p>
          ) : (
            <div className="mt-10 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
              {news.map((item) => {
                const title = language === "id" ? item.title_id : item.title_en;
                const excerpt = language === "id" ? item.excerpt_id : item.excerpt_en;
                return (
                  <a
                    key={item.id}
                    href={`/media/news/${item.slug}`}
                    className="group flex flex-col overflow-hidden rounded-xl border border-slate-100 transition hover:shadow-lg"
                  >
                    <div className="aspect-[16/10] overflow-hidden">
                      <img
                        src={item.image_url || "/assets/news/placeholder.jpg"}
                        alt={title}
                        className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                      />
                    </div>
                    <div className="flex flex-1 flex-col p-5">
                      <h3 className="line-clamp-2 text-base font-bold text-slate-800 group-hover:text-red-600">
                        {title}
                      </h3>
                      <p className="mt-2 line-clamp-3 flex-1 text-sm text-slate-500">
                        {excerpt}
                      </p>
                      <span className="mt-4 text-xs font-medium text-slate-400">
                        {formatDate(item.published_date, language)}
                      </span>
                    </div>
                  </a>
                );
              })}
            </div>
          )}
        </div>
      </section>

      {/* Pedoman Struktur GCG (statis) */}
      <section className="relative overflow-hidden py-24">
        <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: "url(/assets/gcg/gcg-background.jpg)" }} />
        <div className="absolute inset-0 bg-slate-900/70" />
        <div className="relative mx-auto max-w-2xl px-4 text-center">
          <h2 className="text-2xl font-bold text-white sm:text-3xl">{content.gcgTitle[language]}</h2>
          <p className="mt-3 text-sm leading-relaxed text-slate-200 sm:text-base">
            {content.gcgDesc[language]}
          </p>
          <a
            href="/company/governance"
            className="mt-6 inline-flex items-center gap-2 rounded-md bg-red-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-red-700"
          >
            {content.readFurther[language]}
          </a>
        </div>
      </section>

      {/* Anak Perusahaan - dari Supabase */}
      <section className="py-16">
        <div className="mx-auto max-w-5xl px-4">
          <h2 className="text-center text-2xl font-bold text-slate-800 sm:text-3xl">
            {content.childCompaniesTitle[language]}
          </h2>

          {loadingSubsidiaries ? (
            <div className="flex justify-center py-16 text-slate-400">
              <Loader2 className="h-6 w-6 animate-spin" />
            </div>
          ) : subsidiaries.length === 0 ? (
            <p className="py-10 text-center text-sm text-slate-500">{content.childCompaniesEmpty[language]}</p>
          ) : (
            <>
              <div className="relative mt-10 overflow-hidden">
                <div
                  className="flex transition-transform duration-700 ease-out"
                  style={{ transform: `translateX(-${childPage * 100}%)` }}
                >
                  {Array.from({ length: totalPages }).map((_, pageIdx) => (
                    <div key={pageIdx} className="grid w-full shrink-0 grid-cols-2 gap-x-6 gap-y-8 sm:grid-cols-4">
                      {subsidiaries
                        .slice(pageIdx * LOGOS_PER_PAGE, pageIdx * LOGOS_PER_PAGE + LOGOS_PER_PAGE)
                        .map((c) => (
                          <div key={c.id} className="flex flex-col items-center gap-3">
                            <div className="flex h-24 w-24 items-center justify-center rounded-full border border-slate-100 bg-white shadow-md">
                              <img
                                src={c.logo_url || "/assets/logos/placeholder.png"}
                                alt={c.name}
                                title={c.name}
                                className="h-14 w-14 object-contain"
                              />
                            </div>
                          </div>
                        ))}
                    </div>
                  ))}
                </div>
              </div>

              {totalPages > 1 && (
                <div className="mt-8 flex items-center justify-center gap-2">
                  {Array.from({ length: totalPages }).map((_, i) => (
                    <button
                      key={i}
                      onClick={() => setChildPage(i)}
                      aria-label={`Page ${i + 1}`}
                      className={`h-2 rounded-full transition-all ${i === childPage ? "w-6 bg-red-600" : "w-2 bg-slate-300"}`}
                    />
                  ))}
                </div>
              )}
            </>
          )}
        </div>
      </section>
    </div>
  );
}