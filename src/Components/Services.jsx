import {
  GraduationCap,
  BriefcaseBusiness,
  FileText,
  Lightbulb,
  ArrowUpRight,
  Users,
} from "lucide-react";
import { motion } from "framer-motion";

export default function Services() {
  const services = [
    {
      icon: <FileText size={24} />,
      title: "Contract Architecture",
      description: "Drafting high-stakes agreements with a focus on long-term structural integrity and clarity.",
      color: "group-hover:bg-sky-50 group-hover:text-sky-600",
      index: "01"
    },
    {
      icon: <BriefcaseBusiness size={24} />,
      title: "Operational Advisory",
      description: "Aligning internal workflows with global standards to ensure sustainable corporate growth.",
      color: "group-hover:bg-emerald-50 group-hover:text-emerald-600",
      index: "02"
    },
    {
      icon: <GraduationCap size={24} />,
      title: "Executive Pedagogy",
      description: "Premium educational frameworks designed to elevate organizational leadership and intelligence.",
      color: "group-hover:bg-slate-900 group-hover:text-white",
      index: "03"
    },
    {
      icon: <Lightbulb size={24} />,
      title: "Strategic Foresight",
      description: "Utilizing data-driven planning to navigate market shifts and future-proof your business model.",
      color: "group-hover:bg-sky-50 group-hover:text-sky-600",
      index: "04"
    },
    {
      icon: <Users size={24} />,
      title: "Partnership Curation",
      description: "Strengthening B2B relationships through professional guidance and trust-based frameworks.",
      color: "group-hover:bg-emerald-50 group-hover:text-emerald-600",
      index: "05"
    },
    {
      icon: <ArrowUpRight size={24} />,
      title: "Scalability Systems",
      description: "Integrated solutions that support transition from boutique operations to enterprise scale.",
      color: "group-hover:bg-slate-900 group-hover:text-white",
      index: "06"
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } },
  };

  return (
    <section id="services" className="relative py-24 pt-15 bg-[#fafafa] overflow-hidden">
      {/* Background Refinement */}
      <div className="absolute top-0 left-1/4 w-px h-full bg-slate-200/60" />
      <div className="absolute top-0 right-1/4 w-px h-full bg-slate-200/60" />
      
      <div className="relative z-10 max-w-7xl mx-auto px-6">
        
        {/* Header Section */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-24 gap-8">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white border border-slate-200 shadow-sm mb-6">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
              <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-slate-500">
                Service Ecosystem
              </span>
            </div>
            <h2 className="text-5xl md:text-7xl font-medium tracking-tight text-slate-900 leading-none">
              A comprehensive <br />
              <span className="italic font-serif text-sky-600 leading-tight">suite of excellence.</span>
            </h2>
          </div>
          <p className="max-w-xs text-slate-500 text-sm leading-relaxed font-light pb-2 border-l-2 border-emerald-400 pl-4">
            Our services are interconnected, designed to build a self-sustaining cycle of trust, education, and growth.
          </p>
        </div>

        {/* Services Bento-Style Grid */}
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-px bg-slate-200 border border-slate-200 rounded-[2.5rem] overflow-hidden shadow-2xl shadow-slate-200/50"
        >
          {services.map((service, index) => (
            <motion.div
              key={index}
              variants={cardVariants}
              className="group relative bg-white p-12 transition-all duration-500 hover:bg-slate-50/50"
            >
              {/* Card Header: Icon & Index */}
              <div className="flex justify-between items-start mb-12">
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center transition-all duration-500 bg-slate-50 text-slate-400 ${service.color}`}>
                  {service.icon}
                </div>
                <span className="text-sm font-serif italic text-slate-300 group-hover:text-sky-200 transition-colors">
                  {service.index}
                </span>
              </div>

              {/* Card Body */}
              <div className="space-y-4">
                <h3 className="text-2xl font-semibold text-slate-900 tracking-tight">
                  {service.title}
                </h3>
                <p className="text-slate-500 leading-relaxed text-sm font-light h-20">
                  {service.description}
                </p>
              </div>

              {/* Footer: Interactive Element */}
              <div className="mt-8 flex items-center justify-between">
                <button className="text-[10px] font-bold tracking-[0.2em] uppercase text-slate-400 group-hover:text-sky-600 transition-colors">
                  View Detail
                </button>
                <div className="w-8 h-8 rounded-full border border-slate-200 flex items-center justify-center transition-all duration-500 group-hover:bg-slate-900 group-hover:border-slate-900 group-hover:text-white group-hover:rotate-45">
                  <ArrowUpRight size={14} />
                </div>
              </div>

              {/* Subtle Inner Highlight */}
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-sky-400/0 to-transparent group-hover:via-sky-400/40 transition-all duration-700" />
            </motion.div>
          ))}
        </motion.div>

       

      </div>
    </section>
  );
}