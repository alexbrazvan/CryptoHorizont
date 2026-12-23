import { useState, useRef, useEffect, useCallback } from "react";
import {
  BookOpen, Link2, Globe, Lightbulb, AlertTriangle,
  GraduationCap, Search, TrendingUp, MessageSquare, Layers,
  ShieldCheck, Clock, CheckCircle, ChevronDown, Menu, X,
  ArrowRight, Mail, Twitter, Linkedin, Youtube, Send,
  Eye, BarChart2, Coins, Network, Lock,
} from "lucide-react";
import * as AccordionPrimitive from "@radix-ui/react-accordion";

// ─── useInView ────────────────────────────────────────────────────────────────

function useInView(options?: IntersectionObserverInit) {
  const ref = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { setInView(true); obs.disconnect(); } },
      { threshold: 0.1, rootMargin: "-60px", ...options }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);
  return { ref, inView };
}

// ─── Nav data ─────────────────────────────────────────────────────────────────

const NAV_LINKS = [
  { label: "About", href: "#about" },
  { label: "Crypto World", href: "#crypto-world" },
  { label: "Timeline", href: "#timeline" },
  { label: "Services", href: "#services" },
  { label: "Articles", href: "#articles" },
  { label: "FAQ", href: "#faq" },
  { label: "Contact", href: "#contact" },
];

// ─── Data ─────────────────────────────────────────────────────────────────────

const CRYPTO_TOPICS = [
  { icon: Coins, label: "Bitcoin & Digital Assets", color: "amber", headline: "The birth of programmable money", body: "In 2009, Bitcoin introduced a new paradigm: digital value transferable peer-to-peer without any bank or government as intermediary. This innovation seeded an entirely new asset class." },
  { icon: Link2, label: "Blockchain Technology", color: "blue", headline: "An immutable, shared ledger", body: "A blockchain is a distributed database replicated across thousands of computers. Once data is written it cannot be altered — giving any digital record the property of permanent, verifiable truth." },
  { icon: Network, label: "Decentralization", color: "indigo", headline: "Power returned to participants", body: "Traditional systems rely on central authorities. Decentralized networks replace that trust with cryptographic proof, removing single points of failure and censorship from the equation." },
  { icon: Lock, label: "Digital Ownership", color: "violet", headline: "True ownership in a digital world", body: "For the first time in computing history, individuals can hold provably scarce digital assets — from currencies to art to contracts — without needing a custodian to maintain the record." },
  { icon: Globe, label: "Web3 & Future Applications", color: "cyan", headline: "A new layer of the internet", body: "Web3 describes a future internet where users own their data and digital identities, applications run on open protocols, and value flows without platform gatekeepers." },
  { icon: AlertTriangle, label: "Risks & Opportunities", color: "rose", headline: "Potential and peril, in equal measure", body: "Crypto markets are volatile, under-regulated, and targets for fraud. At the same time, they have produced genuine technological breakthroughs. Honest understanding of both sides is essential." },
];

const TIMELINE_EVENTS = [
  { year: "2014", title: "CryptoHorizont Begins", desc: "We start closely monitoring the emerging cryptocurrency market. Bitcoin is below $1,000. The ecosystem is small, technical, and largely misunderstood by the mainstream.", tag: "Our Origin", tagColor: "amber" },
  { year: "2017", title: "Global Awareness Wave", desc: "Bitcoin reaches $20,000 for the first time. The word 'crypto' enters daily conversation. We document the first mass-adoption frenzy — and the crash that followed.", tag: "Market Milestone", tagColor: "blue" },
  { year: "2020", title: "Institutional Interest & DeFi", desc: "MicroStrategy, Tesla, and major funds begin accumulating Bitcoin. Decentralized Finance explodes, introducing lending, borrowing, and yield farming without banks.", tag: "Structural Shift", tagColor: "indigo" },
  { year: "2021", title: "NFTs, Web3 & Mainstream Attention", desc: "Non-fungible tokens reach record valuations. Web3 becomes a cultural phenomenon. We cover both the genuine innovation and the speculative excess honestly.", tag: "Cultural Moment", tagColor: "violet" },
  { year: "2024+", title: "Maturity, Regulation & Real-World Adoption", desc: "Spot Bitcoin ETFs launch in the US. Global regulators define clear frameworks. Blockchain quietly powers real supply chains, identity systems, and settlement infrastructure.", tag: "Where We Are Now", tagColor: "emerald" },
];

const SERVICES = [
  { icon: GraduationCap, title: "Crypto Education", desc: "Structured, jargon-free explanations of blockchain fundamentals — from wallets to consensus mechanisms — designed for curious learners at any level." },
  { icon: Layers, title: "Blockchain Awareness", desc: "We contextualise how distributed ledgers are already transforming industries: finance, supply chain, healthcare, digital identity, and more." },
  { icon: Search, title: "Market Research", desc: "Long-form analysis of crypto market cycles, on-chain data interpretation, and macro context — without price predictions or trading signals." },
  { icon: MessageSquare, title: "Digital Asset Consulting", desc: "One-on-one or group sessions to help individuals and businesses understand what digital assets are, how they function, and where they fit in a broader context." },
  { icon: Globe, title: "Web3 Introduction", desc: "A guided walkthrough of the decentralised web: what it promises, what it has delivered so far, and what honest questions remain unanswered." },
  { icon: AlertTriangle, title: "Risk Understanding", desc: "A frank, evidence-based review of the real risks in crypto — volatility, scams, regulatory uncertainty — so readers make informed, eyes-open decisions." },
];

const TRUST_SIGNALS = [
  { icon: Clock, label: "Active Since 2014", desc: "Ten-plus years of continuous observation of the crypto space, from fringe experiment to global asset class." },
  { icon: BookOpen, label: "Educational Mindset", desc: "Every piece of content is built to inform, not to sell. We have no tokens to promote and no trading commissions to earn." },
  { icon: Eye, label: "Clear Explanations", desc: "We translate technical concepts into plain language — without sacrificing accuracy — for readers new to the space." },
  { icon: BarChart2, label: "Long-Term Perspective", desc: "We look beyond daily price movements to the deeper technological, economic, and social changes that blockchain is producing." },
  { icon: ShieldCheck, label: "Responsible Approach", desc: "We acknowledge what we do not know. Uncertainty is stated plainly. Hype is treated with scepticism." },
  { icon: CheckCircle, label: "No Unrealistic Promises", desc: "This website has never promised returns, endorsed specific assets, or suggested crypto is risk-free. That commitment stands." },
];

const ARTICLES = [
  { title: "What is Blockchain? A Plain-Language Guide", excerpt: "The distributed ledger explained from first principles — no prior technical knowledge required.", category: "Fundamentals", readTime: "7 min", img: "https://images.unsplash.com/photo-1639762681057-408e52192e55?w=600&h=340&fit=crop&auto=format", color: "blue" },
  { title: "Bitcoin vs Altcoins: What Sets Them Apart?", excerpt: "Understanding why Bitcoin occupies a unique position and how thousands of alternative coins differ in purpose and design.", category: "Comparison", readTime: "9 min", img: "https://images.unsplash.com/photo-1518546305927-5a555bb7020d?w=600&h=340&fit=crop&auto=format", color: "amber" },
  { title: "Understanding Crypto Risks: A Sober Assessment", excerpt: "Volatility, fraud, regulatory uncertainty — an honest breakdown of every major risk category in the crypto space.", category: "Risk", readTime: "11 min", img: "https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=600&h=340&fit=crop&auto=format", color: "rose" },
  { title: "What is Web3? Beyond the Buzzword", excerpt: "Separating the genuine architectural shift from the marketing hype surrounding the decentralised internet.", category: "Web3", readTime: "8 min", img: "https://images.unsplash.com/photo-1622630998477-20aa696ecb05?w=600&h=340&fit=crop&auto=format", color: "violet" },
  { title: "How Digital Assets Changed Finance", excerpt: "From peer-to-peer payments to programmable money — tracing the decade-long impact on the financial system.", category: "Finance", readTime: "10 min", img: "https://images.unsplash.com/photo-1621761191319-c6fb62004040?w=600&h=340&fit=crop&auto=format", color: "indigo" },
  { title: "The Future of DeFi: Promise and Caution", excerpt: "Decentralised Finance has already demonstrated what open, programmable money can do — and exposed its limits.", category: "DeFi", readTime: "12 min", img: "https://images.unsplash.com/photo-1640340434855-6084b1f4901c?w=600&h=340&fit=crop&auto=format", color: "emerald" },
];

const FAQS = [
  { q: "What is CryptoHorizont?", a: "CryptoHorizont is an independent educational platform dedicated to explaining cryptocurrencies, blockchain technology, and the broader digital asset ecosystem. We have been actively following the crypto space since 2014, and our mission is to help people understand it clearly — without hype, financial advice, or product sales." },
  { q: "Does CryptoHorizont sell cryptocurrencies?", a: "No. CryptoHorizont does not sell, broker, or facilitate the purchase of any cryptocurrency or digital asset. We are a knowledge and research platform only. If you wish to buy or sell crypto, you should use a regulated exchange and seek independent financial guidance." },
  { q: "Can I trade on this website?", a: "No. CryptoHorizont has no trading functionality, no wallets, no exchange, and no investment products. This is a purely informational website. Any links to external resources are provided for educational context only." },
  { q: "Is crypto risky?", a: "Yes — significantly so. Cryptocurrency markets are highly volatile, subject to fraud and scams, and are still developing regulatory frameworks in most jurisdictions. Assets can lose the majority of their value quickly. We believe anyone engaging with crypto should have a clear, honest understanding of these risks." },
  { q: "Who is this website for?", a: "CryptoHorizont is for anyone who wants to understand the crypto and blockchain space without being sold to or overwhelmed by jargon. Whether you are a student, journalist, business professional, or simply curious, our content is written to be accessible and balanced." },
  { q: "How can I learn more about blockchain?", a: "Start with our Crypto World section for accessible overviews of the core concepts. Our Articles section provides longer-form deep dives into specific topics. For personalised guidance, you can reach out via our Contact form to enquire about our educational consulting sessions." },
];

// ─── Shared primitives ────────────────────────────────────────────────────────

function GlassCard({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <div className={`rounded-2xl border border-white/[0.07] bg-white/[0.025] backdrop-blur-xl ${className}`}>
      {children}
    </div>
  );
}

const TAG_COLORS: Record<string, string> = {
  blue: "bg-blue-500/10 text-blue-400 border-blue-500/20",
  amber: "bg-amber-400/10 text-amber-400 border-amber-400/20",
  indigo: "bg-indigo-500/10 text-indigo-400 border-indigo-500/20",
  violet: "bg-violet-500/10 text-violet-400 border-violet-500/20",
  emerald: "bg-emerald-500/10 text-emerald-400 border-emerald-500/20",
  cyan: "bg-cyan-500/10 text-cyan-400 border-cyan-500/20",
  rose: "bg-rose-500/10 text-rose-400 border-rose-500/20",
};

function Tag({ children, color = "blue" }: { children: React.ReactNode; color?: string }) {
  return (
    <span className={`inline-block px-3 py-1 rounded-full text-xs font-semibold tracking-widest uppercase border ${TAG_COLORS[color] ?? TAG_COLORS.blue}`}>
      {children}
    </span>
  );
}

function SectionHeader({ tag, tagColor = "blue", title, subtitle, align = "center" }: { tag: string; tagColor?: string; title: React.ReactNode; subtitle?: string; align?: "center" | "left" }) {
  const cls = align === "center" ? "text-center items-center" : "text-left items-start";
  return (
    <div className={`flex flex-col gap-4 mb-14 ${cls}`}>
      <Tag color={tagColor}>{tag}</Tag>
      <h2 className="text-4xl md:text-5xl font-extrabold text-white leading-tight" style={{ fontFamily: "Outfit, sans-serif" }}>
        {title}
      </h2>
      {subtitle && <p className="text-[#8fa7cc] text-lg max-w-2xl leading-relaxed">{subtitle}</p>}
    </div>
  );
}

function Divider() {
  return (
    <div className="max-w-7xl mx-auto px-6">
      <div className="h-px bg-gradient-to-r from-transparent via-blue-500/20 to-transparent" />
    </div>
  );
}

// css-only fade-up wrapper
function FadeUp({ children, delay = 0, className = "" }: { children: React.ReactNode; delay?: number; className?: string }) {
  const { ref, inView } = useInView();
  return (
    <div
      ref={ref}
      className={`transition-all duration-700 ${className}`}
      style={{
        opacity: inView ? 1 : 0,
        transform: inView ? "translateY(0)" : "translateY(24px)",
        transitionDelay: `${delay}ms`,
      }}
    >
      {children}
    </div>
  );
}

// ─── Navbar ───────────────────────────────────────────────────────────────────

function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const h = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", h, { passive: true });
    return () => window.removeEventListener("scroll", h);
  }, []);

  const scrollTo = useCallback((href: string) => {
    setOpen(false);
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${scrolled ? "bg-[#040c1b]/90 backdrop-blur-2xl border-b border-white/[0.05]" : ""}`}
      style={{ animation: "slideDown 0.5s ease-out 0.1s both" }}
    >
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        <button onClick={() => scrollTo("#hero")} className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center" style={{ boxShadow: "0 0 16px rgba(59,130,246,0.4)" }}>
            <BookOpen size={15} className="text-white" />
          </div>
          <span className="font-bold text-lg text-white tracking-tight" style={{ fontFamily: "Outfit, sans-serif" }}>
            Crypto<span className="text-blue-400">Horizont</span>
          </span>
        </button>

        <nav className="hidden lg:flex items-center gap-0.5">
          {NAV_LINKS.map((l) => (
            <button key={l.href} onClick={() => scrollTo(l.href)} className="px-3.5 py-2 text-sm text-[#8fa7cc] hover:text-white rounded-xl hover:bg-white/[0.04] transition-all">
              {l.label}
            </button>
          ))}
        </nav>

        <div className="hidden lg:block">
          <button onClick={() => scrollTo("#contact")} className="px-5 py-2 rounded-xl text-sm font-semibold border border-blue-500/30 text-blue-400 hover:bg-blue-500/10 hover:border-blue-400/50 transition-all">
            Get in Touch
          </button>
        </div>

        <button onClick={() => setOpen(!open)} className="lg:hidden text-[#8fa7cc] hover:text-white transition-colors">
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {open && (
        <div className="lg:hidden bg-[#040c1b]/97 backdrop-blur-2xl border-b border-white/[0.06]">
          <div className="px-6 py-4 flex flex-col gap-1">
            {NAV_LINKS.map((l) => (
              <button key={l.href} onClick={() => scrollTo(l.href)} className="text-left px-4 py-3 text-[#8fa7cc] hover:text-white rounded-xl hover:bg-white/[0.04] transition-colors">
                {l.label}
              </button>
            ))}
            <button onClick={() => scrollTo("#contact")} className="mt-2 py-3 rounded-xl text-sm font-semibold border border-blue-500/30 text-blue-400">
              Get in Touch
            </button>
          </div>
        </div>
      )}
    </header>
  );
}

// ─── Disclaimer banner ────────────────────────────────────────────────────────

function DisclaimerBanner() {
  const [visible, setVisible] = useState(true);
  if (!visible) return null;
  return (
    <div className="fixed bottom-0 inset-x-0 z-40 px-4 pb-4" style={{ animation: "slideUp 0.5s ease-out 1s both" }}>
      <div className="max-w-4xl mx-auto">
        <GlassCard className="px-5 py-4 border-amber-400/20 bg-amber-400/[0.04] flex gap-4 items-start">
          <AlertTriangle size={15} className="text-amber-400 shrink-0 mt-0.5" />
          <p className="text-xs text-amber-200/70 leading-relaxed flex-1">
            <span className="font-semibold text-amber-300">Educational content only.</span>{" "}
            CryptoHorizont provides informational content and does not offer financial advice, trading services, wallet connection, or cryptocurrency purchases. Crypto markets involve significant risk. Always do your own research.
          </p>
          <button onClick={() => setVisible(false)} className="text-amber-400/50 hover:text-amber-400 shrink-0 transition-colors">
            <X size={14} />
          </button>
        </GlassCard>
      </div>
    </div>
  );
}

// ─── Hero ─────────────────────────────────────────────────────────────────────

function HeroSection() {
  const particles = Array.from({ length: 26 }, (_, i) => ({
    id: i,
    left: `${(i * 37 + 11) % 100}%`,
    top: `${(i * 53 + 7) % 100}%`,
    size: 1.5 + (i % 3),
    dur: `${5 + (i % 4)}s`,
    delay: `${(i * 0.4) % 4}s`,
  }));

  const cards = [
    { icon: Clock, label: "10+ Years Active", sub: "Following crypto since its earliest mainstream moments in 2014", accent: "amber" },
    { icon: BookOpen, label: "Education First", sub: "Every article and guide built to inform — never to sell", accent: "blue" },
    { icon: ShieldCheck, label: "No Financial Advice", sub: "We provide context and clarity. Investment decisions are always yours alone", accent: "indigo" },
  ];

  const ACCENT_ICON: Record<string, string> = {
    amber: "text-amber-400 bg-amber-400/10",
    blue: "text-blue-400 bg-blue-500/10",
    indigo: "text-indigo-400 bg-indigo-500/10",
  };

  return (
    <section id="hero" className="relative min-h-screen flex items-center pt-16 overflow-hidden">
      {/* Background orbs */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-1/4 left-1/5 w-[600px] h-[600px] rounded-full bg-blue-600/7 blur-[140px]" />
        <div className="absolute bottom-1/4 right-1/5 w-[400px] h-[400px] rounded-full bg-indigo-600/8 blur-[100px]" />
        {particles.map((p) => (
          <div
            key={p.id}
            className="absolute rounded-full bg-blue-400/20"
            style={{
              left: p.left, top: p.top,
              width: p.size, height: p.size,
              animation: `pulse ${p.dur} ease-in-out ${p.delay} infinite`,
            }}
          />
        ))}
      </div>

      <div className="relative max-w-7xl mx-auto px-6 py-24 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        {/* Left */}
        <div className="space-y-8" style={{ animation: "fadeUp 0.7s ease-out 0.2s both" }}>
          <Tag color="amber">Established 2014 &nbsp;·&nbsp; Educational Platform</Tag>

          <h1 className="text-5xl md:text-6xl xl:text-[4.2rem] font-black leading-[1.07] tracking-tight text-white" style={{ fontFamily: "Outfit, sans-serif" }}>
            Your Window Into the{" "}
            <span className="bg-gradient-to-r from-blue-400 via-indigo-400 to-violet-400 bg-clip-text text-transparent">
              World of Crypto
            </span>{" "}
            &amp; Blockchain
          </h1>

          <p className="text-[#8fa7cc] text-lg leading-relaxed max-w-lg">
            Trusted, educational insights on digital assets, blockchain technology, and the evolving crypto landscape since 2014 — no hype, no trading, no financial advice.
          </p>

          <div className="flex flex-wrap gap-4">
            <button
              onClick={() => document.querySelector("#crypto-world")?.scrollIntoView({ behavior: "smooth" })}
              className="group flex items-center gap-2 px-7 py-3.5 rounded-xl font-semibold text-white bg-gradient-to-r from-blue-600 to-indigo-600 hover:opacity-90 transition-all duration-200 active:scale-95"
              style={{ boxShadow: "0 0 0 0 rgba(59,130,246,0)" }}
            >
              Explore Our Insights
              <ArrowRight size={15} className="group-hover:translate-x-1 transition-transform" />
            </button>
            <button
              onClick={() => document.querySelector("#about")?.scrollIntoView({ behavior: "smooth" })}
              className="px-7 py-3.5 rounded-xl font-semibold text-[#8fa7cc] border border-white/10 hover:border-blue-500/30 hover:text-white hover:bg-white/[0.03] transition-all duration-200"
            >
              About Us
            </button>
          </div>
        </div>

        {/* Right */}
        <div className="grid grid-cols-1 gap-4" style={{ animation: "fadeLeft 0.8s ease-out 0.4s both" }}>
          {cards.map(({ icon: Icon, label, sub, accent }) => (
            <GlassCard key={label} className="px-5 py-4 flex items-start gap-4 hover:-translate-x-1 transition-transform duration-300">
              <div className={`p-2.5 rounded-xl shrink-0 ${ACCENT_ICON[accent]}`}>
                <Icon size={18} />
              </div>
              <div>
                <p className="font-bold text-white text-sm mb-0.5" style={{ fontFamily: "Outfit, sans-serif" }}>{label}</p>
                <p className="text-[#5d7aa3] text-xs leading-relaxed">{sub}</p>
              </div>
            </GlassCard>
          ))}

          <GlassCard className="px-5 py-4">
            <div className="grid grid-cols-3 divide-x divide-white/[0.06]">
              {[{ n: "2014", label: "Founded" }, { n: "10+", label: "Years Active" }, { n: "0", label: "Products Sold" }].map(({ n, label }) => (
                <div key={label} className="text-center px-4">
                  <p className="text-2xl font-black text-white" style={{ fontFamily: "Outfit, sans-serif" }}>{n}</p>
                  <p className="text-[10px] text-[#5d7aa3] uppercase tracking-widest font-mono mt-0.5">{label}</p>
                </div>
              ))}
            </div>
          </GlassCard>
        </div>
      </div>
    </section>
  );
}

// ─── About ────────────────────────────────────────────────────────────────────

function AboutSection() {
  const { ref, inView } = useInView();

  const pillars = [
    { icon: Clock, text: "Experience since 2014" },
    { icon: TrendingUp, text: "Long-term perspective" },
    { icon: Lightbulb, text: "Understanding of crypto evolution" },
    { icon: GraduationCap, text: "Educational approach" },
    { icon: Eye, text: "Focus on clarity and trust" },
    { icon: ShieldCheck, text: "Responsible information sharing" },
  ];

  return (
    <section id="about" className="relative py-28">
      <div className="max-w-7xl mx-auto px-6">
        <div ref={ref} className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div
            className="space-y-7 transition-all duration-700"
            style={{ opacity: inView ? 1 : 0, transform: inView ? "translateX(0)" : "translateX(-30px)" }}
          >
            <SectionHeader tag="About CryptoHorizont" tagColor="blue" align="left"
              title={<>Over a Decade of <span className="bg-gradient-to-r from-blue-400 to-indigo-400 bg-clip-text text-transparent">Crypto Knowledge</span></>}
            />
            <p className="text-[#8fa7cc] leading-relaxed text-base">
              CryptoHorizont has been actively following the development of cryptocurrencies since 2014 — a time when Bitcoin was still a niche experiment known only to technologists and cypherpunks. We have observed every major cycle: the first exchange boom, the 2017 mania, the bear market of 2018–2019, the institutional awakening of 2020, and the NFT and Web3 explosion of 2021.
            </p>
            <p className="text-[#8fa7cc] leading-relaxed text-base">
              That depth of observation gives us something rare: a long-term perspective. We do not react to daily price movements. We help our readers understand <em className="text-white not-italic">why</em> the technology matters, <em className="text-white not-italic">how</em> it works, and <em className="text-white not-italic">what</em> risks they should genuinely be aware of — without selling them anything.
            </p>
            <blockquote className="border-l-2 border-blue-500/50 pl-5 text-[#8fa7cc] italic text-base leading-relaxed">
              "Our commitment is to clarity, honesty, and the long view. In a space full of noise, we aim to be a trusted signal."
            </blockquote>
          </div>

          <div className="grid grid-cols-2 gap-3">
            {pillars.map(({ icon: Icon, text }, i) => (
              <div
                key={text}
                className="transition-all duration-500"
                style={{ opacity: inView ? 1 : 0, transform: inView ? "translateY(0)" : "translateY(20px)", transitionDelay: `${i * 80}ms` }}
              >
                <GlassCard className="p-5 flex items-start gap-3 hover:-translate-y-1 transition-transform duration-300 group">
                  <div className="p-2 rounded-lg bg-blue-500/10 text-blue-400 shrink-0">
                    <Icon size={16} />
                  </div>
                  <p className="text-sm font-semibold text-white leading-snug mt-0.5">{text}</p>
                </GlassCard>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── Crypto World ─────────────────────────────────────────────────────────────

function CryptoWorldSection() {
  const { ref, inView } = useInView();

  const ICON_COLORS: Record<string, string> = {
    amber: "text-amber-400 bg-amber-400/10 hover:border-amber-400/25",
    blue: "text-blue-400 bg-blue-500/10 hover:border-blue-400/25",
    indigo: "text-indigo-400 bg-indigo-500/10 hover:border-indigo-400/25",
    violet: "text-violet-400 bg-violet-500/10 hover:border-violet-400/25",
    cyan: "text-cyan-400 bg-cyan-500/10 hover:border-cyan-400/25",
    rose: "text-rose-400 bg-rose-500/10 hover:border-rose-400/25",
  };

  return (
    <section id="crypto-world" className="relative py-28 overflow-hidden">
      <div className="absolute right-0 top-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full bg-indigo-600/6 blur-[120px] pointer-events-none" />
      <div className="max-w-7xl mx-auto px-6">
        <FadeUp className="flex flex-col items-center">
          <SectionHeader tag="The Crypto World" tagColor="indigo"
            title={<>The ecosystem, <span className="bg-gradient-to-r from-indigo-400 to-violet-400 bg-clip-text text-transparent">explained clearly</span></>}
            subtitle="Six foundational concepts that every thoughtful observer of the crypto space should understand."
          />
        </FadeUp>

        <div ref={ref} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {CRYPTO_TOPICS.map((t, i) => {
            const Icon = t.icon;
            const c = ICON_COLORS[t.color] ?? ICON_COLORS.blue;
            return (
              <div
                key={t.label}
                className="transition-all duration-600"
                style={{ opacity: inView ? 1 : 0, transform: inView ? "translateY(0)" : "translateY(28px)", transitionDelay: `${i * 80}ms`, transitionDuration: "600ms" }}
              >
                <GlassCard className={`p-7 h-full flex flex-col gap-4 cursor-default border border-white/[0.07] transition-all duration-300 hover:-translate-y-1 ${c.split(" ").find(x => x.startsWith("hover:border")) ?? ""}`}>
                  <div className={`inline-flex p-3 rounded-xl w-fit ${c.split(" ").slice(0, 2).join(" ")}`}>
                    <Icon size={20} />
                  </div>
                  <div className="flex-1">
                    <p className="text-[10px] font-mono uppercase tracking-widest text-[#5d7aa3] mb-1.5">{t.label}</p>
                    <h3 className="font-bold text-white text-lg leading-snug mb-2" style={{ fontFamily: "Outfit, sans-serif" }}>{t.headline}</h3>
                    <p className="text-[#5d7aa3] text-sm leading-relaxed">{t.body}</p>
                  </div>
                  <div className="pt-3 border-t border-white/[0.05]">
                    <button className="flex items-center gap-1.5 text-xs font-semibold text-[#5d7aa3] hover:text-white transition-colors group">
                      Read more <ArrowRight size={11} className="group-hover:translate-x-0.5 transition-transform" />
                    </button>
                  </div>
                </GlassCard>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

// ─── Timeline ─────────────────────────────────────────────────────────────────

function TimelineSection() {
  const { ref, inView } = useInView();

  const DOT_COLORS: Record<string, string> = {
    amber: "bg-amber-400",
    blue: "bg-blue-400",
    indigo: "bg-indigo-400",
    violet: "bg-violet-400",
    emerald: "bg-emerald-400",
  };
  const DOT_SHADOW: Record<string, string> = {
    amber: "0 0 10px rgba(251,191,36,0.7)",
    blue: "0 0 10px rgba(96,165,250,0.7)",
    indigo: "0 0 10px rgba(129,140,248,0.7)",
    violet: "0 0 10px rgba(167,139,250,0.7)",
    emerald: "0 0 10px rgba(52,211,153,0.7)",
  };

  return (
    <section id="timeline" className="relative py-28 overflow-hidden">
      <div className="absolute left-0 top-1/3 w-[400px] h-[400px] rounded-full bg-blue-600/6 blur-[100px] pointer-events-none" />
      <div className="max-w-4xl mx-auto px-6">
        <FadeUp className="flex flex-col items-center">
          <SectionHeader tag="Our Journey" tagColor="blue"
            title={<>Ten years of watching <span className="bg-gradient-to-r from-blue-400 to-indigo-400 bg-clip-text text-transparent">crypto evolve</span></>}
          />
        </FadeUp>

        <div ref={ref} className="relative">
          {/* Vertical line */}
          <div className="absolute left-6 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-blue-500/25 to-transparent" />

          <div className="space-y-10">
            {TIMELINE_EVENTS.map((e, i) => {
              const isLeft = i % 2 === 0;
              return (
                <div
                  key={e.year}
                  className="relative grid grid-cols-1 md:grid-cols-2 gap-6 transition-all duration-700"
                  style={{ opacity: inView ? 1 : 0, transform: inView ? "translateX(0)" : `translateX(${isLeft ? -24 : 24}px)`, transitionDelay: `${i * 120}ms` }}
                >
                  {/* Dot */}
                  <div
                    className={`absolute left-6 md:left-1/2 top-6 w-3 h-3 rounded-full -translate-x-1.5 z-10 border-2 border-[#040c1b] ${DOT_COLORS[e.tagColor]}`}
                    style={{ boxShadow: DOT_SHADOW[e.tagColor] }}
                  />

                  {/* Card */}
                  <div className={`pl-14 md:pl-0 ${isLeft ? "md:pr-10 md:text-right" : "md:col-start-2 md:pl-10"}`}>
                    <GlassCard className="p-6 hover:-translate-y-1 transition-transform duration-300">
                      <div className={`flex items-start gap-3 mb-3 flex-wrap ${isLeft ? "md:flex-row-reverse" : ""}`}>
                        <span className="text-3xl font-black text-white" style={{ fontFamily: "Outfit, sans-serif" }}>{e.year}</span>
                        <Tag color={e.tagColor}>{e.tag}</Tag>
                      </div>
                      <h3 className="font-bold text-white text-lg mb-2" style={{ fontFamily: "Outfit, sans-serif" }}>{e.title}</h3>
                      <p className="text-[#5d7aa3] text-sm leading-relaxed">{e.desc}</p>
                    </GlassCard>
                  </div>

                  {isLeft && <div className="hidden md:block" />}
                  {!isLeft && <div className="hidden md:block md:order-first" />}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── Services ─────────────────────────────────────────────────────────────────

function ServicesSection() {
  const { ref: ref1, inView: inView1 } = useInView();
  const { ref: ref2, inView: inView2 } = useInView();

  return (
    <section id="services" className="relative py-28 overflow-hidden">
      <div className="absolute right-0 bottom-0 w-[400px] h-[400px] rounded-full bg-violet-600/6 blur-[100px] pointer-events-none" />
      <div className="max-w-7xl mx-auto px-6">
        <FadeUp className="flex flex-col items-center">
          <SectionHeader tag="What We Offer" tagColor="violet"
            title={<>Services built on <span className="bg-gradient-to-r from-violet-400 to-indigo-400 bg-clip-text text-transparent">knowledge, not products</span></>}
            subtitle="Everything we offer is informational and educational in nature. We do not sell financial products."
          />
        </FadeUp>

        <div ref={ref1} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 mb-20">
          {SERVICES.map((s, i) => {
            const Icon = s.icon;
            return (
              <div
                key={s.title}
                className="transition-all duration-600"
                style={{ opacity: inView1 ? 1 : 0, transform: inView1 ? "translateY(0)" : "translateY(28px)", transitionDelay: `${i * 80}ms`, transitionDuration: "600ms" }}
              >
                <GlassCard className="p-7 h-full flex flex-col gap-4 hover:border-violet-500/20 hover:-translate-y-1 transition-all duration-300">
                  <div className="p-3 rounded-xl bg-violet-500/10 text-violet-400 w-fit">
                    <Icon size={20} />
                  </div>
                  <div>
                    <h3 className="font-bold text-white text-base mb-2" style={{ fontFamily: "Outfit, sans-serif" }}>{s.title}</h3>
                    <p className="text-[#5d7aa3] text-sm leading-relaxed">{s.desc}</p>
                  </div>
                </GlassCard>
              </div>
            );
          })}
        </div>

        <FadeUp className="flex flex-col items-center">
          <SectionHeader tag="Why Trust Us" tagColor="emerald"
            title={<>Credibility built over <span className="bg-gradient-to-r from-emerald-400 to-cyan-400 bg-clip-text text-transparent">a decade</span></>}
          />
        </FadeUp>

        <div ref={ref2} className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {TRUST_SIGNALS.map((t, i) => {
            const Icon = t.icon;
            return (
              <div
                key={t.label}
                className="transition-all duration-500"
                style={{ opacity: inView2 ? 1 : 0, transform: inView2 ? "scale(1)" : "scale(0.9)", transitionDelay: `${i * 70}ms` }}
              >
                <GlassCard className="p-5 text-center flex flex-col items-center gap-3 h-full hover:border-emerald-500/20 hover:-translate-y-1 transition-all duration-300">
                  <div className="p-2.5 rounded-xl bg-emerald-500/10 text-emerald-400">
                    <Icon size={17} />
                  </div>
                  <p className="font-bold text-white text-xs leading-snug" style={{ fontFamily: "Outfit, sans-serif" }}>{t.label}</p>
                  <p className="text-[#5d7aa3] text-[11px] leading-relaxed">{t.desc}</p>
                </GlassCard>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

// ─── Articles ─────────────────────────────────────────────────────────────────

function ArticlesSection() {
  const { ref, inView } = useInView();

  return (
    <section id="articles" className="relative py-28">
      <div className="max-w-7xl mx-auto px-6">
        <FadeUp className="flex flex-col items-center">
          <SectionHeader tag="Educational Articles" tagColor="amber"
            title={<>Deep reads on <span className="bg-gradient-to-r from-amber-400 to-orange-400 bg-clip-text text-transparent">crypto fundamentals</span></>}
            subtitle="Long-form guides written for readers who want to understand, not just speculate."
          />
        </FadeUp>

        <div ref={ref} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {ARTICLES.map((a, i) => (
            <div
              key={a.title}
              className="transition-all duration-600"
              style={{ opacity: inView ? 1 : 0, transform: inView ? "translateY(0)" : "translateY(28px)", transitionDelay: `${i * 90}ms`, transitionDuration: "600ms" }}
            >
              <GlassCard className="overflow-hidden h-full flex flex-col group cursor-pointer hover:border-white/15 hover:-translate-y-1 transition-all duration-300">
                <div className="relative h-44 overflow-hidden">
                  <img src={a.img} alt={a.title} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#07142a] via-[#07142a]/20 to-transparent" />
                  <div className="absolute top-3 left-3">
                    <Tag color={a.color}>{a.category}</Tag>
                  </div>
                </div>
                <div className="p-6 flex flex-col flex-1 gap-3">
                  <h3 className="font-bold text-white text-base leading-snug group-hover:text-blue-300 transition-colors" style={{ fontFamily: "Outfit, sans-serif" }}>
                    {a.title}
                  </h3>
                  <p className="text-[#5d7aa3] text-sm leading-relaxed flex-1">{a.excerpt}</p>
                  <div className="flex items-center justify-between pt-3 border-t border-white/[0.05]">
                    <span className="text-[11px] text-[#5d7aa3] font-mono flex items-center gap-1.5">
                      <BookOpen size={11} /> {a.readTime} read
                    </span>
                    <button className="flex items-center gap-1 text-xs font-semibold text-blue-400 hover:gap-2 transition-all group/btn">
                      Read <ArrowRight size={12} className="group-hover/btn:translate-x-0.5 transition-transform" />
                    </button>
                  </div>
                </div>
              </GlassCard>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── FAQ ──────────────────────────────────────────────────────────────────────

function FAQSection() {
  const { ref, inView } = useInView();

  return (
    <section id="faq" className="relative py-28 overflow-hidden">
      <div className="absolute right-0 top-1/2 -translate-y-1/2 w-[350px] h-[350px] rounded-full bg-indigo-600/6 blur-[100px] pointer-events-none" />
      <div className="max-w-3xl mx-auto px-6">
        <FadeUp className="flex flex-col items-center">
          <SectionHeader tag="FAQ" tagColor="indigo"
            title={<>Honest answers to <span className="bg-gradient-to-r from-indigo-400 to-violet-400 bg-clip-text text-transparent">common questions</span></>}
          />
        </FadeUp>

        <div ref={ref} className="space-y-3">
          <AccordionPrimitive.Root type="single" collapsible className="space-y-3">
            {FAQS.map((faq, i) => (
              <div
                key={i}
                className="transition-all duration-500"
                style={{ opacity: inView ? 1 : 0, transform: inView ? "translateY(0)" : "translateY(16px)", transitionDelay: `${i * 70}ms` }}
              >
                <AccordionPrimitive.Item value={`item-${i}`}>
                  <GlassCard className="overflow-hidden hover:border-white/12 transition-colors">
                    <AccordionPrimitive.Header>
                      <AccordionPrimitive.Trigger className="w-full flex items-center justify-between px-6 py-5 text-left group gap-4">
                        <span className="font-semibold text-white text-sm md:text-base leading-snug" style={{ fontFamily: "Outfit, sans-serif" }}>
                          {faq.q}
                        </span>
                        <ChevronDown size={17} className="shrink-0 text-[#5d7aa3] group-data-[state=open]:rotate-180 group-data-[state=open]:text-blue-400 transition-all duration-200" />
                      </AccordionPrimitive.Trigger>
                    </AccordionPrimitive.Header>
                    <AccordionPrimitive.Content className="overflow-hidden data-[state=open]:animate-[accordionDown_0.2s_ease-out] data-[state=closed]:animate-[accordionUp_0.2s_ease-out]">
                      <p className="px-6 pb-5 pt-1 text-[#5d7aa3] text-sm leading-relaxed border-t border-white/[0.04]">{faq.a}</p>
                    </AccordionPrimitive.Content>
                  </GlassCard>
                </AccordionPrimitive.Item>
              </div>
            ))}
          </AccordionPrimitive.Root>
        </div>
      </div>
    </section>
  );
}

// ─── Contact ──────────────────────────────────────────────────────────────────

function ContactSection() {
  const { ref, inView } = useInView();
  const [sent, setSent] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState("");
  const [form, setForm] = useState({ name: "", email: "", topic: "", message: "" });

  const TOPICS = ["General Enquiry", "Crypto Education Session", "Market Research Request", "Web3 Consulting", "Media / Press", "Other"];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setSubmitError("");

    try {
      const response = await fetch("https://formsubmit.co/ajax/alexandrurazvan0907@gmail.com", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          name: form.name,
          email: form.email,
          _replyto: form.email,
          topic: form.topic || "General Enquiry",
          message: form.message,
          _subject: `New CryptoHorizont enquiry from ${form.name}`,
          _template: "table",
          _url: "https://cryptohorizont.com/#contact",
        }),
      });

      if (!response.ok) throw new Error("Unable to send message");

      setSent(true);
      setForm({ name: "", email: "", topic: "", message: "" });
    } catch {
      setSubmitError("Your message could not be sent. Please try again in a moment.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="contact" className="relative py-28 overflow-hidden">
      <div className="absolute left-0 bottom-0 w-[500px] h-[500px] rounded-full bg-blue-600/6 blur-[120px] pointer-events-none" />
      <div className="max-w-7xl mx-auto px-6">
        <FadeUp className="flex flex-col items-center">
          <SectionHeader tag="Contact" tagColor="blue"
            title={<>Start a conversation about <span className="bg-gradient-to-r from-blue-400 to-indigo-400 bg-clip-text text-transparent">crypto education</span></>}
            subtitle="We welcome enquiries from individuals, businesses, educators, and journalists."
          />
        </FadeUp>

        <div ref={ref} className="grid grid-cols-1 lg:grid-cols-5 gap-10 items-start">
          {/* Form */}
          <div
            className="lg:col-span-3 transition-all duration-700"
            style={{ opacity: inView ? 1 : 0, transform: inView ? "translateX(0)" : "translateX(-28px)" }}
          >
            <GlassCard className="p-8">
              {sent ? (
                <div className="flex flex-col items-center gap-4 py-12 text-center">
                  <div className="p-4 rounded-full bg-emerald-500/15 text-emerald-400">
                    <CheckCircle size={32} />
                  </div>
                  <h3 className="text-xl font-bold text-white" style={{ fontFamily: "Outfit, sans-serif" }}>Message Received</h3>
                  <p className="text-[#5d7aa3] text-sm max-w-xs">Thank you for reaching out. We will respond within two business days.</p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    {[
                      { key: "name", label: "Name", type: "text", placeholder: "Your name" },
                      { key: "email", label: "Email", type: "email", placeholder: "your@email.com" },
                    ].map(({ key, label, type, placeholder }) => (
                      <div key={key} className="space-y-1.5">
                        <label className="text-xs font-semibold text-[#8fa7cc] uppercase tracking-wider">{label}</label>
                        <input
                          required name={key} type={type} placeholder={placeholder}
                          value={form[key as keyof typeof form]}
                          onChange={(e) => setForm({ ...form, [key]: e.target.value })}
                          className="w-full px-4 py-3 rounded-xl text-sm bg-white/[0.04] border border-white/[0.08] text-white placeholder:text-[#3d5476] focus:outline-none focus:border-blue-500/40 transition-colors"
                        />
                      </div>
                    ))}
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold text-[#8fa7cc] uppercase tracking-wider">Topic</label>
                    <select
                      name="topic"
                      value={form.topic} onChange={(e) => setForm({ ...form, topic: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl text-sm border border-white/[0.08] text-white focus:outline-none focus:border-blue-500/40 transition-colors"
                      style={{ background: "rgba(255,255,255,0.04)" }}
                    >
                      <option value="" style={{ background: "#07142a" }}>Select a topic…</option>
                      {TOPICS.map((t) => <option key={t} value={t} style={{ background: "#07142a" }}>{t}</option>)}
                    </select>
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold text-[#8fa7cc] uppercase tracking-wider">Message</label>
                    <textarea
                      required name="message" rows={5} placeholder="Tell us what you would like to discuss…"
                      value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl text-sm bg-white/[0.04] border border-white/[0.08] text-white placeholder:text-[#3d5476] focus:outline-none focus:border-blue-500/40 transition-colors resize-none"
                    />
                  </div>
                  {submitError && <p role="alert" className="text-sm text-rose-400">{submitError}</p>}
                  <button disabled={submitting} type="submit" className="group w-full flex items-center justify-center gap-2 py-3.5 rounded-xl font-semibold text-white bg-gradient-to-r from-blue-600 to-indigo-600 hover:opacity-90 transition-all duration-200 active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-60">
                    {submitting ? "Sending…" : "Send Message"}
                    <Send size={15} className="group-hover:translate-x-0.5 transition-transform" />
                  </button>
                </form>
              )}
            </GlassCard>
          </div>

          {/* Info */}
          <div
            className="lg:col-span-2 space-y-5 transition-all duration-700"
            style={{ opacity: inView ? 1 : 0, transform: inView ? "translateX(0)" : "translateX(28px)", transitionDelay: "150ms" }}
          >
            <GlassCard className="p-6 space-y-5">
              <h3 className="font-bold text-white text-lg" style={{ fontFamily: "Outfit, sans-serif" }}>Get in touch</h3>
              {[
                { icon: Mail, label: "Email", value: "alexandrurazvan0907@gmail.com", href: "mailto:alexandrurazvan0907@gmail.com" },
                { icon: MessageSquare, label: "Response time", value: "Within 2 business days", href: undefined },
              ].map(({ icon: Icon, label, value, href }) => (
                <div key={label} className="flex items-start gap-3">
                  <div className="p-2.5 rounded-xl bg-blue-500/10 text-blue-400 shrink-0 mt-0.5"><Icon size={16} /></div>
                  <div>
                    <p className="text-xs text-[#5d7aa3] mb-0.5 uppercase tracking-wider font-mono">{label}</p>
                    {href ? (
                      <a href={href} className="text-white text-sm hover:text-blue-400 transition-colors">{value}</a>
                    ) : (
                      <p className="text-white text-sm">{value}</p>
                    )}
                  </div>
                </div>
              ))}
            </GlassCard>

            <GlassCard className="p-6 space-y-4">
              <p className="text-xs text-[#5d7aa3] uppercase tracking-wider font-mono">Follow Us</p>
              {[
                { icon: Twitter, label: "Twitter / X", handle: "@CryptoHorizont" },
                { icon: Linkedin, label: "LinkedIn", handle: "CryptoHorizont" },
                { icon: Youtube, label: "YouTube", handle: "CryptoHorizont" },
              ].map(({ icon: Icon, label, handle }) => (
                <a key={label} href="#" className="flex items-center gap-3 group">
                  <div className="p-2.5 rounded-xl bg-white/[0.04] text-[#5d7aa3] group-hover:bg-blue-500/10 group-hover:text-blue-400 transition-all">
                    <Icon size={15} />
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-white">{label}</p>
                    <p className="text-[11px] text-[#5d7aa3]">{handle}</p>
                  </div>
                </a>
              ))}
            </GlassCard>

            <GlassCard className="p-5 border-amber-400/15 bg-amber-400/[0.03]">
              <div className="flex gap-3">
                <AlertTriangle size={14} className="text-amber-400 shrink-0 mt-0.5" />
                <p className="text-[11px] text-amber-200/60 leading-relaxed">CryptoHorizont provides educational content only. We do not offer financial advice, trading services, or cryptocurrency products.</p>
              </div>
            </GlassCard>
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── Footer ───────────────────────────────────────────────────────────────────

function Footer() {
  const footerLinks = {
    "Learn": ["What is Blockchain?", "Bitcoin Explained", "Understanding DeFi", "Web3 Basics", "Crypto Risks"],
    "Platform": ["About Us", "Our Services", "Article Archive", "Timeline", "FAQ"],
    "Legal": ["Privacy Policy", "Terms of Use", "Cookie Policy", "Disclaimer"],
  };

  return (
    <footer className="relative border-t border-white/[0.05]">
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 mb-14">
          <div className="lg:col-span-2 space-y-5">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center">
                <BookOpen size={15} className="text-white" />
              </div>
              <span className="font-bold text-lg text-white" style={{ fontFamily: "Outfit, sans-serif" }}>
                Crypto<span className="text-blue-400">Horizont</span>
              </span>
            </div>
            <p className="text-[#5d7aa3] text-sm leading-relaxed max-w-xs">An independent educational platform for the crypto and blockchain space. Following the market with care since 2014.</p>
            <div className="flex gap-2">
              {[Twitter, Linkedin, Youtube].map((Icon, i) => (
                <a key={i} href="#" className="p-2.5 rounded-xl border border-white/[0.07] text-[#5d7aa3] hover:text-blue-400 hover:border-blue-500/25 transition-all">
                  <Icon size={14} />
                </a>
              ))}
            </div>
          </div>

          {Object.entries(footerLinks).map(([section, links]) => (
            <div key={section}>
              <p className="text-[11px] font-semibold uppercase tracking-widest text-[#3d5476] mb-4 font-mono">{section}</p>
              <ul className="space-y-2.5">
                {links.map((l) => <li key={l}><a href="#" className="text-sm text-[#5d7aa3] hover:text-white transition-colors">{l}</a></li>)}
              </ul>
            </div>
          ))}
        </div>

        <div className="mb-10 p-5 rounded-2xl border border-amber-400/15 bg-amber-400/[0.03]">
          <div className="flex gap-3 items-start">
            <AlertTriangle size={14} className="text-amber-400 shrink-0 mt-0.5" />
            <p className="text-xs text-amber-200/50 leading-relaxed">
              <span className="font-semibold text-amber-300/70">Educational Disclaimer: </span>
              CryptoHorizont provides educational and informational content only. This website does not offer financial advice, trading services, wallet connection, or direct cryptocurrency purchases. Cryptocurrency markets involve significant risk, and users should always conduct their own research before making any financial decisions. Nothing on this site constitutes investment advice.
            </p>
          </div>
        </div>

        <div className="flex flex-col md:flex-row justify-between items-center gap-4 pt-6 border-t border-white/[0.04]">
          <p className="text-xs text-[#3d5476] font-mono">© 2026 CryptoHorizont. All rights reserved. Active since 2014.</p>
          <div className="flex gap-4">
            {["Privacy Policy", "Terms of Use", "Cookie Policy"].map((l) => (
              <a key={l} href="#" className="text-xs text-[#3d5476] hover:text-[#5d7aa3] transition-colors">{l}</a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}

// ─── App ──────────────────────────────────────────────────────────────────────

export default function App() {
  return (
    <div className="min-h-screen bg-[#040c1b] text-foreground overflow-x-hidden" style={{ fontFamily: "Inter, sans-serif" }}>
      <style>{`
        @keyframes slideDown { from { transform: translateY(-60px); opacity: 0; } to { transform: translateY(0); opacity: 1; } }
        @keyframes slideUp { from { transform: translateY(40px); opacity: 0; } to { transform: translateY(0); opacity: 1; } }
        @keyframes fadeUp { from { transform: translateY(30px); opacity: 0; } to { transform: translateY(0); opacity: 1; } }
        @keyframes fadeLeft { from { transform: translateX(40px); opacity: 0; } to { transform: translateX(0); opacity: 1; } }
        @keyframes pulse { 0%, 100% { opacity: 0.15; transform: scale(1); } 50% { opacity: 0.55; transform: scale(1.4); } }
        @keyframes accordionDown { from { height: 0; opacity: 0; } to { height: var(--radix-accordion-content-height); opacity: 1; } }
        @keyframes accordionUp { from { height: var(--radix-accordion-content-height); opacity: 1; } to { height: 0; opacity: 0; } }
      `}</style>

      <Navbar />
      <HeroSection />
      <Divider />
      <AboutSection />
      <Divider />
      <CryptoWorldSection />
      <Divider />
      <TimelineSection />
      <Divider />
      <ServicesSection />
      <Divider />
      <ArticlesSection />
      <Divider />
      <FAQSection />
      <Divider />
      <ContactSection />
      <Footer />
      <DisclaimerBanner />
    </div>
  );
}
