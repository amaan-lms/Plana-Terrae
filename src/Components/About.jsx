import { Leaf, GraduationCap, BriefcaseBusiness, MoveRight } from "lucide-react";
import { motion } from "framer-motion";

export default function About() {
  const features = [
    {
      icon: <BriefcaseBusiness size={24} />,
      title: "Contract Architecture",
      description: "Drafting high-fidelity, transparent contract infrastructures designed to facilitate frictionless global partnerships.",
      theme: "sky",
    },
    {
      icon: <GraduationCap size={24} />,
      title: "Knowledge Transfer",
      description: "Sophisticated educational programs that transform organizational intelligence and operational agility.",
      theme: "emerald",
    },
    {
      icon: <Leaf size={24} />,
      title: "Nature-Led Strategy",
      description: "Sustainable growth models inspired by biological resilience and ecological balance.",
      theme: "slate",
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } },
  };

  return (
    <section id="about" className="relative py-24 bg-[#ffffff] overflow-hidden">
      {/* Background Micro-Grid */}
      <div className="absolute inset-0 opacity-[0.15] [mask-image:linear-gradient(to_bottom,black,transparent)] bg-[separate] bg-[linear-gradient(to_right,#cbd5e1_1px,transparent_1px),linear-gradient(to_bottom,#cbd5e1_1px,transparent_1px)] bg-[size:40px_40px]"></div>
      
      <div className="relative z-10 max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-12 gap-16 items-start">
          
          {/* Left Column: Narrative (Span 7) */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-7 lg:sticky lg:top-32"
          >
            <div className="inline-flex items-center gap-3 px-3 py-1 rounded-full bg-slate-50 border border-slate-200 mb-8">
              <span className="w-1.5 h-1.5 rounded-full bg-sky-500" />
              <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-slate-500">
                Ethos & Methodology
              </span>
            </div>

            <h2 className="text-5xl md:text-7xl font-medium tracking-tight text-slate-900 leading-[0.95] mb-10">
              Where structural <br />
              <span className="italic font-serif text-sky-600">integrity</span> meets <br />
              <span className="italic font-serif text-emerald-600">ecological foresight.</span>
            </h2>

            <div className="space-y-8 max-w-xl border-l-2 border-slate-100 pl-8 ml-1">
              <p className="text-xl text-slate-500 font-light leading-relaxed">
                Plana Terrae operates at the intersection of professional advisory and environmental consciousness. We view a contract as a living blueprint for sustainable potential.
              </p>
              <p className="text-lg text-slate-400 font-light leading-relaxed">
                Our methodology blends world-class legal logic with advanced pedagogy, ensuring organizations are equipped for a global landscape that demands both agility and ethics.
              </p>
            </div>

            {/* Performance Metrics */}
            <div className="mt-16 grid grid-cols-3 gap-8">
              {[
                { label: "Precision Rate", value: "100%", color: "text-sky-600" },
                { label: "Core Deliverables", value: "250+", color: "text-emerald-600" },
                { label: "Trust Index", value: "A+", color: "text-slate-900" }
              ].map((stat, i) => (
                <div key={i} className="group cursor-default">
                  <span className={`block text-3xl font-bold tracking-tighter ${stat.color} mb-1`}>
                    {stat.value}
                  </span>
                  <span className="text-[10px] uppercase tracking-[0.2em] text-slate-400 font-bold group-hover:text-slate-600 transition-colors">
                    {stat.label}
                  </span>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right Column: Feature Cards (Span 5) */}
          <motion.div 
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="lg:col-span-5 space-y-4"
          >
            {features.map((item, index) => (
              <motion.div
                key={index}
                variants={itemVariants}
                className="group relative bg-white border border-slate-200/60 rounded-[1.5rem] p-8 transition-all duration-500 hover:border-sky-200 hover:shadow-2xl hover:shadow-sky-100/30"
              >
                <div className="flex flex-col gap-6">
                  <div className={`
                    w-12 h-12 rounded-xl flex items-center justify-center transition-all duration-500 group-hover:scale-110 shadow-sm
                    ${item.theme === 'sky' ? 'bg-sky-600 text-white' : ''}
                    ${item.theme === 'emerald' ? 'bg-emerald-600 text-white' : ''}
                    ${item.theme === 'slate' ? 'bg-slate-900 text-white' : ''}
                  `}>
                    {item.icon}
                  </div>
                  
                  <div className="space-y-4">
                    <h3 className="text-xl font-semibold text-slate-900 group-hover:text-sky-600 transition-colors">
                      {item.title}
                    </h3>
                    <p className="text-slate-500 leading-relaxed text-sm font-light">
                      {item.description}
                    </p>
                    <motion.div 
                      whileHover={{ x: 5 }}
                      className="inline-flex items-center gap-3 text-[10px] font-bold text-slate-400 group-hover:text-sky-600 uppercase tracking-widest transition-colors cursor-pointer pt-2"
                    >
                      Technical Deep Dive <MoveRight size={14} />
                    </motion.div>
                  </div>
                </div>

                {/* Subtle Hover Decorative Index */}
                <div className="absolute top-6 right-8 text-4xl font-serif italic text-slate-50 group-hover:text-sky-50 transition-colors pointer-events-none">
                  0{index + 1}
                </div>
              </motion.div>
            ))}
          </motion.div>

        </div>
      </div>
    </section>
  );
}