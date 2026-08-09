
import { Upload, Cpu, Sparkles } from "lucide-react";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const steps = [
  {
    icon: Upload,
    title: "Upload a Photo",
    description: "Take a selfie or answer quick questions about your features",
    number: "01",
    tag: "Start here",
  },
  {
    icon: Cpu,
    title: "AI Analysis",
    description: "Our AI analyzes your skin tone, undertone, and body type",
    number: "02",
    tag: "Instant results",
  },
  {
    icon: Sparkles,
    title: "Get Recommendations",
    description: "Receive personalized outfit and color recommendations",
    number: "03",
    tag: "Just for you",
  },
];

const HowItWorks = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section className="py-28 bg-[#FAF8F5] overflow-hidden relative">

      {/* Soft background orbs */}
      <div className="absolute top-0 left-1/4 w-96 h-96 rounded-full pointer-events-none"
           style={{ background: "radial-gradient(circle, #f0e8dc 0%, transparent 70%)", opacity: 0.6 }} />
      <div className="absolute bottom-0 right-1/4 w-80 h-80 rounded-full pointer-events-none"
           style={{ background: "radial-gradient(circle, #e8dfd4 0%, transparent 70%)", opacity: 0.5 }} />

      <div className="max-w-6xl mx-auto px-6 relative z-10">

        {/* Heading */}
        <motion.div
          className="text-center mb-20"
          initial={{ opacity: 0, y: 32 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          ref={ref}
        >
      

          <h2 className="text-5xl font-serif font-bold text-black mb-4 leading-tight">
            How It Works
          </h2>
          <p className="text-[#9a8a7a] max-w-md mx-auto text-base leading-relaxed">
            Three simple steps to discover your perfect style
          </p>
        </motion.div>

        {/* Steps */}
        <div className="grid md:grid-cols-3 gap-6 relative">

          {/* Connector line (desktop only) */}
          <div className="hidden md:block absolute top-14 left-[22%] right-[22%] h-px"
               style={{ background: "linear-gradient(90deg, transparent, #ddd0be 20%, #ddd0be 80%, transparent)" }} />

          {steps.map((step, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{
                duration: 0.65,
                delay: 0.2 + index * 0.13,
                ease: [0.22, 1, 0.36, 1],
              }}
              whileHover={{ y: -6, transition: { duration: 0.25, ease: "easeOut" } }}
              className="relative group"
            >
              {/* Card */}
              <div
                className="rounded-3xl p-8 h-full flex flex-col relative overflow-hidden transition-shadow duration-300 group-hover:shadow-2xl"
                style={{
                  backgroundColor: "#ffffff",
                  border: "1px solid #ede5d8",
                  boxShadow: "0 2px 20px rgba(180,150,120,0.08)",
                }}
              >
                {/* Hover shimmer */}
                <motion.div
                  className="absolute inset-0 opacity-0 group-hover:opacity-100 pointer-events-none rounded-3xl transition-opacity duration-300"
                  style={{ background: "linear-gradient(135deg, rgba(240,232,220,0.4) 0%, transparent 60%)" }}
                />

                {/* Step number (top right) */}
                <span
                  className="absolute top-6 right-7 text-[11px] font-bold tracking-[0.18em] tabular-nums"
                  style={{ color: "#d4c4b0" }}
                >
                  {step.number}
                </span>

                {/* Icon bubble */}
                <motion.div
                  className="w-16 h-16 rounded-2xl flex items-center justify-center mb-7 relative z-10"
                  style={{ backgroundColor: "#EEE8DD" }}
                  whileHover={{ rotate: [0, -6, 6, 0], transition: { duration: 0.4 } }}
                >
                  <step.icon className="w-7 h-7" style={{ color: "#6b5240" }} />
                </motion.div>

                {/* Tag */}
                <span
                  className="inline-block text-[10px] uppercase tracking-[0.2em] font-semibold px-3 py-1 rounded-full mb-3 w-fit"
                  style={{ backgroundColor: "#f7f2ec", color: "#a08060" }}
                >
                  {step.tag}
                </span>

                {/* Title */}
                <h3 className="text-xl font-semibold text-black mb-2 leading-snug relative z-10">
                  {step.title}
                </h3>

                {/* Description */}
                <p className="text-sm leading-relaxed relative z-10" style={{ color: "#9a8a7a" }}>
                  {step.description}
                </p>

                {/* Bottom accent bar (animates on hover) */}
                <motion.div
                  className="absolute bottom-0 left-0 h-0.75 rounded-b-3xl"
                  style={{ background: "linear-gradient(90deg, #C8A080, #ce927e)" }}
                  initial={{ width: "0%" }}
                  whileHover={{ width: "100%" }}
                  transition={{ duration: 0.35, ease: "easeOut" }}
                />
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default HowItWorks;
