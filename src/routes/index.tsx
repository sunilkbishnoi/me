import { createFileRoute } from "@tanstack/react-router";
import { useRef, useState } from "react";
import { Download } from "lucide-react";
import { Hero } from "@/components/portfolio/Hero";
import { ToolMarquee } from "@/components/portfolio/Marquee";
import { FocusSectors } from "@/components/portfolio/FocusSectors";
import { SkillsMatrix } from "@/components/portfolio/SkillsMatrix";
import { LiveStatus } from "@/components/portfolio/LiveStatus";
import { ReceiptResume } from "@/components/portfolio/ReceiptResume";

const NAV_LINKS = [
  { href: "#sectors", label: "SECTORS" },
  { href: "#matrix", label: "MATRIX" },
  { href: "#status", label: "STATUS" },
  { href: "#receipt", label: "RESUME" },
];

const PERSON_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Sunil Bishnoi",
  jobTitle: "Cybersecurity & Infrastructure",
  url: "https://sunilbishnoi.in",
  email: "mailto:sunilkbishnoi83@gmail.com",
  telephone: "+91-9687055205",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Vadodara",
    addressRegion: "Gujarat",
    addressCountry: "IN",
  },
  worksFor: { "@type": "Organization", name: "IndianOil Corporation Limited" },
  alumniOf: { "@type": "CollegeOrUniversity", name: "ITM (SLS) Baroda University" },
  sameAs: [
    "https://www.linkedin.com/in/sunilkbishnoi",
    "https://tryhackme.com/p/sunilbishnoi",
    "https://github.com/sunilkbishnoi",
    "https://sunilbishnoi.in",
  ],
  knowsAbout: [
    "Cybersecurity",
    "Network Operations",
    "Data Center Operations",
    "Identity and Access Management",
    "Vulnerability Assessment and Penetration Testing",
    "Security Information and Event Management",
    "Cloud Security",
    "Incident Response",
  ],
};

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Sunil Bishnoi — Cybersecurity & Infrastructure" },
      {
        name: "description",
        content:
          "Resume and portfolio of Sunil Bishnoi — networking, data center operations and IAM at IndianOil Gujarat Refinery, with hands-on blue-team, VAPT, automation and security research work.",
      },
      {
        name: "keywords",
        content:
          "Sunil Bishnoi, cybersecurity, network operations, data center, IAM, VAPT, SIEM, SOC, cloud security, Vadodara, IndianOil, resume",
      },
      { property: "og:title", content: "Sunil Bishnoi — Cybersecurity & Infrastructure" },
      {
        property: "og:description",
        content:
          "Networking, data center and IAM professional at IndianOil Gujarat Refinery — blue team, VAPT, automation and security research in detail.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://sunilbishnoi.in/" },
      { name: "twitter:card", content: "summary" },
    ],
    links: [{ rel: "canonical", href: "https://sunilbishnoi.in/" }],
    scripts: [{ type: "application/ld+json", children: JSON.stringify(PERSON_SCHEMA) }],
  }),
  component: ResumePage,
});

function ResumePage() {
  const [exporting, setExporting] = useState(false);
  const receiptRef = useRef<HTMLDivElement>(null);

  const today = new Date().toLocaleDateString("en-GB", {
    day: "numeric",
    month: "numeric",
    year: "numeric",
  });

  const handleExport = async () => {
    if (exporting) return;
    setExporting(true);
    try {
      const [{ default: html2canvas }, { default: jsPDF }] = await Promise.all([
        import("html2canvas-pro"),
        import("jspdf"),
      ]);
      const node = receiptRef.current;
      if (!node) return;
      document.body.classList.add("pdf-capturing");
      await new Promise((r) => setTimeout(r, 50));

      // A long receipt captured at 2x can exceed mobile canvas area limits.
      const canvas = await html2canvas(node, {
        backgroundColor: "#ffffff",
        scale: node.scrollHeight > 4800 ? 1.5 : 2,
        useCORS: true,
        windowWidth: 900,
      });
      const imgData = canvas.toDataURL("image/jpeg", 0.95);
      const pdf = new jsPDF({ orientation: "p", unit: "pt", format: "a4" });
      const pageW = pdf.internal.pageSize.getWidth();
      const pageH = pdf.internal.pageSize.getHeight();
      const imgW = pageW;
      const imgH = (canvas.height * imgW) / canvas.width;
      let heightLeft = imgH;
      let position = 0;
      pdf.addImage(imgData, "JPEG", 0, position, imgW, imgH, undefined, "FAST");
      heightLeft -= pageH;
      while (heightLeft > 0) {
        position = heightLeft - imgH;
        pdf.addPage();
        pdf.addImage(imgData, "JPEG", 0, position, imgW, imgH, undefined, "FAST");
        heightLeft -= pageH;
      }
      pdf.save("Sunil-Bishnoi-Resume.pdf");
    } catch (e) {
      console.error("PDF export failed", e);
      window.print();
    } finally {
      document.body.classList.remove("pdf-capturing");
      setExporting(false);
    }
  };

  const scrollToReceipt = () => {
    document.getElementById("receipt")?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <div className="min-h-screen bg-black font-sans text-white antialiased">
      <a
        href="#receipt"
        className="sr-only z-[60] focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:rounded-full focus:bg-white focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-black"
      >
        Skip to resume
      </a>

      <nav
        aria-label="Primary"
        className="no-print fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-black/90 backdrop-blur-md"
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-4 sm:px-8">
          <a
            href="#top"
            className="font-mono text-[11px] tracking-[0.25em] text-white/70 transition-colors hover:text-white focus-visible:ring-2 focus-visible:ring-white focus-visible:outline-none"
          >
            SB / PROFILE_2026
          </a>

          <div className="hidden items-center gap-7 font-mono text-[10px] tracking-[0.3em] text-white/50 md:flex">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="transition-colors hover:text-white focus-visible:ring-2 focus-visible:ring-white focus-visible:outline-none"
              >
                {link.label}
              </a>
            ))}
          </div>

          <button
            type="button"
            onClick={handleExport}
            disabled={exporting}
            className="group inline-flex items-center gap-2 rounded-full bg-white py-2 pr-3 pl-4 text-[12px] font-medium text-black transition hover:bg-white/90 focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-black focus-visible:outline-none disabled:cursor-wait disabled:opacity-60 sm:text-[13px]"
          >
            <span className="font-mono">{exporting ? "GENERATING…" : "EXPORT PDF"}</span>
            <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-black text-white">
              <Download
                aria-hidden="true"
                className={`h-3 w-3 ${exporting ? "animate-bounce" : ""}`}
              />
            </span>
          </button>
        </div>
      </nav>

      <main>
        <Hero exporting={exporting} onExport={handleExport} onOpenResume={scrollToReceipt} />

        <ToolMarquee />

        <FocusSectors />

        <SkillsMatrix />

        <LiveStatus />

        {/* RECEIPT / RESUME DOCUMENT */}
        <section
          id="receipt"
          aria-label="Full resume document"
          className="relative scroll-mt-20 bg-black px-4 py-20 sm:px-8 sm:py-28"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-[0.06]"
            style={{
              backgroundImage:
                "linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)",
              backgroundSize: "48px 48px",
            }}
          />

          <div className="relative mx-auto max-w-3xl">
            <ReceiptResume receiptRef={receiptRef} today={today} />

            {/* receipt shadow */}
            <div
              aria-hidden="true"
              className="absolute -inset-4 -z-10 rounded-3xl bg-white/5 blur-2xl"
            />
          </div>

          <footer className="no-print mt-16 text-center font-mono text-[10px] tracking-[0.35em] text-white/40">
            // END_OF_FILE — BUILT WITH SECURE INTENT
          </footer>
        </section>
      </main>
    </div>
  );
}
