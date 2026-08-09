import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { useRef } from "react";

const CARD_THEMES = {
  "/skin-tone": {
    tag: "Complexion",
    glow: "rgba(220,110,80,0.4)",
    border: "rgba(220,110,80,0.32)",
    tagBg: "rgba(220,110,80,0.16)",
    tagColor: "#e8907a",
    btnColor: "#e8907a",
  },
  "/under-tone": {
    tag: "Color Theory",
    glow: "rgba(200,100,150,0.4)",
    border: "rgba(200,100,150,0.32)",
    tagBg: "rgba(200,100,150,0.16)",
    tagColor: "#d88ab0",
    btnColor: "#d88ab0",
  },
  "/body-type": {
    tag: "Silhouette",
    glow: "rgba(100,160,190,0.4)",
    border: "rgba(100,160,190,0.32)",
    tagBg: "rgba(100,160,190,0.16)",
    tagColor: "#8abcd4",
    btnColor: "#8abcd4",
  },
  "/face-shape": {
    tag: "Structure",
    glow: "rgba(200,150,80,0.4)",
    border: "rgba(200,150,80,0.32)",
    tagBg: "rgba(200,150,80,0.16)",
    tagColor: "#d4aa6a",
    btnColor: "#d4aa6a",
  },
};

const AnalysisCard = ({ path, title, description, content }) => {
  const cardRef = useRef(null);
  const foilRef = useRef(null);
  const theme = CARD_THEMES[path] || CARD_THEMES["/skin-tone"];

  const handleMouseMove = (e) => {
    const card = cardRef.current;
    const foil = foilRef.current;
    if (!card || !foil) return;
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const cx = rect.width / 2;
    const cy = rect.height / 2;
    const rotY = ((x - cx) / cx) * 12;
    const rotX = -((y - cy) / cy) * 10;
    card.style.transform = `rotateY(${rotY}deg) rotateX(${rotX}deg) translateZ(10px)`;
    card.style.transition = "transform 0.1s ease-out, box-shadow 0.4s ease";
    foil.style.setProperty("--mx", `${(x / rect.width) * 100}%`);
    foil.style.setProperty("--my", `${(y / rect.height) * 100}%`);
  };

  const handleMouseLeave = () => {
    const card = cardRef.current;
    if (!card) return;
    card.style.transform = "rotateY(0deg) rotateX(0deg) translateZ(0px)";
    card.style.transition = "transform 0.5s cubic-bezier(0.23,1,0.32,1), box-shadow 0.4s ease";
  };

  return (
    <div
      className="h-full"
      style={{ perspective: "900px" }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      <div
        ref={cardRef}
        className="relative rounded-2xl overflow-hidden cursor-pointer group h-full flex flex-col"
        style={{
          background: "#2e1a18",
          border: "1px solid rgba(255,255,255,0.07)",
          transformStyle: "preserve-3d",
          willChange: "transform",
          boxShadow: "0 20px 60px rgba(0,0,0,0.55), 0 0 0 1px rgba(255,255,255,0.03)",
          transition: "transform 0.5s cubic-bezier(0.23,1,0.32,1), box-shadow 0.4s ease",
        }}
      >
        {/* Border glow on hover */}
        <div
          className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-50 transition-opacity duration-500 pointer-events-none z-0"
          style={{
            background: `linear-gradient(135deg, ${theme.glow}, transparent 60%, ${theme.glow})`,
          }}
        />

        {/* Inner card surface */}
        <div
          className="relative z-10 rounded-2xl overflow-hidden flex flex-col flex-1"
          style={{ background: "#2e1a18" }}
        >
          {/* Image area */}
          <div className="relative w-full h-64 shrink-0 overflow-hidden">
            {content}
          </div>

          {/* Foil reflection */}
          <div
            ref={foilRef}
            className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
            style={{
              background:
                "radial-gradient(ellipse at var(--mx, 50%) var(--my, 50%), rgba(255,210,180,0.1) 0%, transparent 65%)",
              mixBlendMode: "overlay",
              zIndex: 20,
              "--mx": "50%",
              "--my": "50%",
            }}
          />

          {/* Card body */}
          <div className="p-6 relative z-10 flex flex-col flex-1">
            <span
              className="inline-block text-[10px] font-bold uppercase tracking-widest px-3 py-1 rounded-full mb-3 self-start"
              style={{ background: theme.tagBg, color: theme.tagColor }}
            >
              {theme.tag}
            </span>

            <h3
              className="text-lg font-bold mb-2 leading-snug tracking-tight"
              style={{ color: "#fdf0e8" }}
            >
              {title}
            </h3>

            <p
              className="text-sm mb-5 leading-relaxed flex-1"
              style={{ color: "rgba(240,185,160,0.6)" }}
            >
              {description}
            </p>

            <div>
              <Link to={path}>
                <button
                  className="inline-flex items-center gap-2 text-xs font-semibold px-4 py-2 rounded-xl border transition-all duration-300 group/btn hover:-translate-y-0.5"
                  style={{
                    color: theme.btnColor,
                    background: "rgba(255,255,255,0.04)",
                    borderColor: theme.border,
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.background = theme.tagBg;
                    e.currentTarget.style.boxShadow = `0 0 20px ${theme.glow}`;
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.background = "rgba(255,255,255,0.04)";
                    e.currentTarget.style.boxShadow = "none";
                  }}
                >
                  Start Analysis
                  <ArrowRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover/btn:translate-x-1" />
                </button>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AnalysisCard;