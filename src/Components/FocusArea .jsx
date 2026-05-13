import {
  FileText,
  ShieldCheck,
  BriefcaseBusiness,
  ArrowRight,
} from "lucide-react";
import { motion } from "framer-motion";

export default function FocusArea() {
  const focusCards = [
    {
      icon: <FileText size={24} />,
      title: "Contract Architecture",
      description:
        "Developing high-fidelity, transparent contract infrastructures designed to facilitate frictionless global partnerships.",
      theme: "sky",
    },
    {
      icon: <ShieldCheck size={24} />,
      title: "Compliance Governance",
      description:
        "Aligning organizational agreements with evolving regulatory landscapes while fortifying stakeholder trust.",
      theme: "emerald",
    },
    {
      icon: <BriefcaseBusiness size={24} />,
      title: "Growth Strategy",
      description:
        "Providing the strategic backbone for scalable operations through professional advisory and robust legal logic.",
      theme: "slate",
    },
  ];

  return (
    <section id='focusarea' className="relative py-32 bg-white overflow-hidden">
      {/* Background Micro-Grid */}
      <div className="absolute inset-0 opacity-[0.2] [mask-image:linear-gradient(to_bottom,black,transparent)] bg-[separate] bg-[linear-gradient(to_right,#cbd5e1_1px,transparent_1px),linear-gradient(to_bottom,#cbd5e1_1px,transparent_1px)] bg-[size:40px_40px]"></div>

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-12 mb-24">
          <div className="max-w-3xl">
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="flex items-center gap-4 mb-6"
            >
              <div className="h-px w-12 bg-sky-600"></div>
              <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-sky-600">
                Core Specialization
              </span>
            </motion.div>

            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="text-5xl md:text-7xl font-medium tracking-tight text-slate-900 leading-[0.95]"
            >
              The structural pillar of <br />
              <span className="italic font-serif text-sky-600">professional trust.</span>
            </motion.h2>
          </div>

          <motion.p 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4 }}
            className="max-w-md text-lg text-slate-500 font-light leading-relaxed border-l border-slate-200 pl-8"
          >
            Plana Terrae engineers agreements that act as living blueprints, 
            ensuring institutions operate with clarity and ecological foresight.
          </motion.p>
        </div>

        {/* Focus Area Panels */}
        <div className="grid md:grid-cols-3 gap-12">
          {focusCards.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.7 }}
              className="group relative"
            >
              {/* Decorative Numbering */}
              <div className="text-[120px] font-serif italic text-slate-50 absolute -top-16 -left-4 pointer-events-none select-none group-hover:text-sky-50 transition-colors duration-500">
                0{index + 1}
              </div>

              <div className="relative pt-12">
                <div className={`w-14 h-14 rounded-xl flex items-center justify-center mb-8 shadow-sm transition-all duration-500 group-hover:shadow-xl
                  ${item.theme === 'sky' ? 'bg-sky-600 text-white shadow-sky-200' : ''}
                  ${item.theme === 'emerald' ? 'bg-emerald-600 text-white shadow-emerald-200' : ''}
                  ${item.theme === 'slate' ? 'bg-slate-900 text-white shadow-slate-200' : ''}
                `}>
                  {item.icon}
                </div>

                <h3 className="text-2xl font-semibold text-slate-900 mb-4 tracking-tight">
                  {item.title}
                </h3>

                <p className="text-slate-500 leading-relaxed font-light mb-8 pb-8 border-b border-slate-100">
                  {item.description}
                </p>

                <motion.button 
                  whileHover={{ x: 5 }}
                  className="flex items-center gap-3 text-xs font-bold uppercase tracking-widest text-slate-900 group-hover:text-sky-600 transition-colors"
                >
                  Technical Specifications
                  <ArrowRight size={14} />
                </motion.button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}