import {
  ArrowRight,
  PlayCircle,
  ShieldCheck,
  GraduationCap,
  BriefcaseBusiness,
} from "lucide-react";
import { motion } from "framer-motion";

export default function InteractiveHero() {
  const fadeInUp = {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] },
  };

  const staggerContainer = {
    animate: {
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-[#fafafa] pt-38 pb-20">
      {/* Background Blur Effects */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full max-w-[1400px] pointer-events-none">
        <div className="absolute top-[-10%] right-[-5%] w-[600px] h-[600px] bg-emerald-50/50 rounded-full blur-[120px]" />
        <div className="absolute bottom-[10%] left-[-5%] w-[500px] h-[500px] bg-sky-50/60 rounded-full blur-[100px]" />
      </div>

      {/* Grid Background */}
      <div className="absolute inset-0 opacity-[0.4] [mask-image:radial-gradient(ellipse_at_center,black,transparent_75%)] bg-[linear-gradient(to_right,#e2e8f0_1px,transparent_1px),linear-gradient(to_bottom,#e2e8f0_1px,transparent_1px)] bg-[size:64px_64px]" />

      <div className="relative z-10 w-full max-w-7xl mx-auto px-6">
        <motion.div
          initial="initial"
          animate="animate"
          variants={staggerContainer}
          className="flex flex-col items-center text-center"
        >
         

          {/* Heading */}
          <motion.h1
            variants={fadeInUp}
            className="text-5xl md:text-7xl lg:text-7xl font-medium tracking-tight text-slate-900 max-w-5xl leading-tight"
          >
            Building
            <span className="italic font-serif text-sky-600">
              {" "}
              stronger{" "}
            </span>
            contracts for
            <span className="relative inline-block ml-3">
              sustainable growth
              <svg
                className="absolute -bottom-2 left-0 w-full h-3 text-emerald-400/30"
                viewBox="0 0 100 10"
                preserveAspectRatio="none"
              >
                <path
                  d="M0 5 Q 25 0 50 5 T 100 5"
                  stroke="currentColor"
                  strokeWidth="4"
                  fill="transparent"
                />
              </svg>
            </span>
          </motion.h1>

          {/* Description */}
          <motion.p
            variants={fadeInUp}
            className="mt-10 max-w-2xl text-lg md:text-xl text-slate-500 font-light leading-relaxed"
          >
            Plana Terrae integrates strategic planning with future-ready
            contract architectures, bridging the gap between corporate trust
            and sustainable development.
          </motion.p>

          {/* Buttons */}
          <motion.div
            variants={fadeInUp}
            className="mt-12 flex flex-col sm:flex-row items-center gap-4"
          >
            <motion.button
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.98 }}
              className="px-8 py-4 bg-slate-900 text-white rounded-xl font-medium flex items-center gap-3 transition-shadow hover:shadow-xl hover:shadow-slate-200"
            >
              Start Your Project
              <ArrowRight size={18} />
            </motion.button>

            <motion.button
              whileHover={{ scale: 1.02 }}
              className="px-8 py-4 bg-white/70 backdrop-blur-md border border-slate-200 text-slate-700 rounded-xl font-medium flex items-center gap-3 transition-all"
            >
              <PlayCircle size={18} className="text-sky-500" />
              Watch Methodology
            </motion.button>
          </motion.div>

         

          
        </motion.div>
      </div>
    </section>
  );
}

function FeatureCard({ icon, title, desc, featured }) {
  return (
    <motion.div
      whileHover={{ y: -8 }}
      className={`
        group p-8 rounded-3xl text-left transition-all duration-300 border
        ${
          featured
            ? "bg-white border-emerald-100 shadow-[0_20px_50px_rgba(16,185,129,0.05)]"
            : "bg-transparent border-slate-100 hover:bg-white hover:border-slate-200 hover:shadow-lg"
        }
      `}
    >
      <div
        className={`w-12 h-12 rounded-xl flex items-center justify-center mb-6 transition-colors ${
          featured
            ? "bg-emerald-50"
            : "bg-slate-50 group-hover:bg-sky-50"
        }`}
      >
        {icon}
      </div>

      <h3 className="text-xl font-semibold text-slate-900 mb-3">
        {title}
      </h3>

      <p className="text-slate-500 leading-relaxed text-sm">
        {desc}
      </p>
    </motion.div>
  );
}

function Stat({ value, label }) {
  return (
    <div className="flex flex-col items-center">
      <span className="text-3xl font-bold text-slate-900 tracking-tight">
        {value}
      </span>

      <span className="text-[10px] uppercase tracking-[0.2em] text-slate-400 font-bold mt-1">
        {label}
      </span>
    </div>
  );
}