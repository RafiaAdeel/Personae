import React from "react";
import { Palette, User, Shirt, Sparkles, Heart, RefreshCw } from "lucide-react";

const features = [
  {
    icon: <Palette className="w-5 h-5" style={{ color: "#7a3020" }} />,
    iconBg: "#f2d5ca",
    glowColor: "rgba(220,110,80,0.45)",
    number: "01",
    title: "AI Skin Tone Detection",
    description:
      "Advanced image analysis to determine your exact skin tone and undertone for perfect color matching.",
  },
  {
    icon: <User className="w-5 h-5" style={{ color: "#2a5030" }} />,
    iconBg: "#d8e8d0",
    glowColor: "rgba(80,160,100,0.4)",
    number: "02",
    title: "Body Shape Analysis",
    description:
      "Identify your body type to find silhouettes and cuts that flatter your unique proportions.",
  },
  {
    icon: <Shirt className="w-5 h-5" style={{ color: "#6a4818" }} />,
    iconBg: "#f0e8d8",
    glowColor: "rgba(200,150,80,0.45)",
    number: "03",
    title: "Personalized Outfit Suggestions",
    description:
      "Get tailored recommendations for tops, bottoms, dresses, and outerwear that suit you.",
  },
  {
    icon: <Sparkles className="w-5 h-5" style={{ color: "#2a5030" }} />,
    iconBg: "#d8e8d0",
    glowColor: "rgba(80,160,100,0.4)",
    number: "04",
    title: "Color Matching Intelligence",
    description:
      "Discover which colors make you glow and which to avoid for a cohesive wardrobe.",
  },
  {
    icon: <Heart className="w-5 h-5" style={{ color: "#7a3020" }} />,
    iconBg: "#f2d5ca",
    glowColor: "rgba(220,110,80,0.45)",
    number: "05",
    title: "Smart AI Stylist Chat",
    description:
      "Ask our AI stylist anything — from wedding outfits to casual weekend looks.",
  },
  {
    icon: <RefreshCw className="w-5 h-5" style={{ color: "#2a5030" }} />,
    iconBg: "#d8e8d0",
    glowColor: "rgba(80,160,100,0.4)",
    number: "06",
    title: "Save & Update Profile",
    description:
      "Your style profile evolves with you. Update preferences anytime for fresh recommendations.",
  },
];

const FeaturesHighlight = () => {
  return (
    <section
      className="w-full py-20 px-6"
      style={{
        background: "linear-gradient(135deg, #2b1a1a 0%, #3d2020 40%, #2a1520 80%, #1e1225 100%)",
      }}
    >
      <style>{`
        @keyframes iconPulse {
          0%, 100% { box-shadow: 0 0 10px 2px var(--glow), 0 0 22px 4px var(--glow); }
          50%       { box-shadow: 0 0 18px 5px var(--glow), 0 0 36px 8px var(--glow); }
        }
        .icon-glow {
          animation: iconPulse 2.8s ease-in-out infinite;
        }
        .feat-card:hover .icon-glow {
          animation: iconPulse 1.4s ease-in-out infinite;
        }
      `}</style>

      <div className="max-w-6xl mx-auto">

        {/* Header */}
        <div className="text-center mb-14">
          <p
            className="text-[10px] font-bold uppercase tracking-[0.2em] mb-3"
            style={{ color: "rgba(232,144,122,0.6)" }}
          >
            AI Fashion Stylist
          </p>
          <h2
            className="font-light mb-3 tracking-tight"
            style={{
              fontFamily: "'Cormorant Garamond', Georgia, serif",
              fontSize: "clamp(2rem, 4vw, 3rem)",
              fontStyle: "italic",
              color: "#fdf0e8",
            }}
          >
            Features to Highlight
          </h2>
          <p
            className="text-sm font-light max-w-md mx-auto"
            style={{ color: "rgba(240,190,160,0.58)" }}
          >
            Everything you need for personalized style guidance
          </p>
          <div
            className="mx-auto mt-5"
            style={{
              width: 48,
              height: 1,
              background: "linear-gradient(90deg, transparent, #e8907a, transparent)",
            }}
          />
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {features.map((feature, index) => (
            <div
              key={index}
              className="feat-card group relative rounded-2xl p-7 transition-all duration-300 ease-out hover:-translate-y-1"
              style={{
                background: "#f9ede8",
                border: "1px solid rgba(220,110,80,0.18)",
                boxShadow: "0 2px 12px rgba(180,60,30,0.06)",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.boxShadow = "0 20px 56px rgba(180,60,30,0.16)";
                e.currentTarget.style.borderColor = "rgba(220,110,80,0.38)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.boxShadow = "0 2px 12px rgba(180,60,30,0.06)";
                e.currentTarget.style.borderColor = "rgba(220,110,80,0.18)";
              }}
            >
              {/* Number */}
              <p
                className="text-[10px] font-bold tracking-[0.14em] mb-3"
                style={{ color: "rgba(180,80,50,0.4)" }}
              >
                {feature.number}
              </p>

              {/* Icon with glow */}
              <div
                className="icon-glow w-12 h-12 rounded-2xl flex items-center justify-center mb-5"
                style={{
                  background: feature.iconBg,
                  "--glow": feature.glowColor,
                }}
              >
                {feature.icon}
              </div>

              {/* Text */}
              <h3
                className="font-semibold mb-2 leading-snug"
                style={{
                  fontFamily: "'Cormorant Garamond', Georgia, serif",
                  fontSize: "1.1rem",
                  color: "#4a2010",
                }}
              >
                {feature.title}
              </h3>
              <p
                className="text-sm leading-relaxed font-light"
                style={{ color: "#8a5040" }}
              >
                {feature.description}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default FeaturesHighlight;