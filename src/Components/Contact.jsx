import {
  Mail,
  Phone,
  MapPin,
  Send,
  Clock3,
  ArrowRight,
} from "lucide-react";
import { motion } from "framer-motion";

export default function Contact() {
  const contactDetails = [
    {
      icon: <Mail size={20} />,
      title: "Electronic Mail",
      detail: "contact@planaterrae.com",
      theme: "sky",
    },
    {
      icon: <Phone size={20} />,
      title: "Direct Line",
      detail: "+1 (000) 123-4567",
      theme: "emerald",
    },
   
  ];

  return (
    <section id="contact" className="relative py-32 bg-[#fafafa] overflow-hidden">
      {/* Structural Background Decor */}
      <div className="absolute top-0 right-0 w-1/3 h-full bg-slate-50/50 -skew-x-12 translate-x-20" />
      
      <div className="relative z-10 max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-12 gap-24 items-start">
          
          {/* Left Column: Narrative & Details */}
          <div className="lg:col-span-5">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="mb-12"
            >
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white border border-slate-200 shadow-sm mb-6">
                <span className="w-1.5 h-1.5 rounded-full bg-sky-500" />
                <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-slate-500">
                  Inquiry Portal
                </span>
              </div>
              
              <h2 className="text-5xl md:text-6xl font-medium tracking-tight text-slate-900 leading-[1.1] mb-8">
                Initiate a <br />
                <span className="italic font-serif text-sky-600">partnership</span> inquiry.
              </h2>
              
              <p className="text-lg text-slate-500 font-light leading-relaxed">
                Whether you are seeking a structural contract audit or a 
                bespoke educational framework, our advisory team is ready 
                to architect your solution.
              </p>
            </motion.div>

            <div className="grid sm:grid-cols-2 gap-px bg-slate-200 border border-slate-200 rounded-3xl overflow-hidden shadow-sm">
              {contactDetails.map((item, index) => (
                <div key={index} className="bg-white p-6 group hover:bg-slate-50 transition-colors">
                  <div className={`w-10 h-10 rounded-lg flex items-center justify-center mb-4 transition-all duration-500 
                    ${item.theme === 'sky' ? 'bg-sky-50 text-sky-600' : 'bg-emerald-50 text-emerald-600'}`}>
                    {item.icon}
                  </div>
                  <h3 className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">
                    {item.title}
                  </h3>
                  <p className="text-sm font-medium text-slate-900 truncate">
                    {item.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column: Premium Form */}
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-7"
          >
            <div className="relative bg-white border border-slate-200 rounded-[2.5rem] p-8 lg:p-14 shadow-2xl shadow-slate-200/40">
              <div className="absolute top-0 right-14 w-20 h-1.5 bg-sky-600 rounded-b-full shadow-[0_4px_10px_rgba(2,132,199,0.3)]" />
              
              <form className="space-y-8">
                <div className="grid md:grid-cols-2 gap-8">
                  <div className="relative group">
                    <label className="text-[10px] font-bold text-slate-400 tracking-[0.1em] uppercase ml-1">Legal Name</label>
                    <input
                      type="text"
                      className="w-full bg-transparent border-b border-slate-200 py-3 focus:border-sky-600 outline-none transition-all text-slate-900 placeholder:text-slate-300 font-light"
                      placeholder="e.g. Alexander Vance"
                    />
                  </div>
                  <div className="relative group">
                    <label className="text-[10px] font-bold text-slate-400 tracking-[0.1em] uppercase ml-1">Corporate Email</label>
                    <input
                      type="email"
                      className="w-full bg-transparent border-b border-slate-200 py-3 focus:border-sky-600 outline-none transition-all text-slate-900 placeholder:text-slate-300 font-light"
                      placeholder="vance@consultancy.com"
                    />
                  </div>
                </div>

                <div className="relative group">
                  <label className="text-[10px] font-bold text-slate-400 tracking-[0.1em] uppercase ml-1">Subject of Consultation</label>
                  <input
                    type="text"
                    className="w-full bg-transparent border-b border-slate-200 py-3 focus:border-sky-600 outline-none transition-all text-slate-900 placeholder:text-slate-300 font-light"
                    placeholder="Contractual Audit / Educational Program"
                  />
                </div>

                <div className="relative group">
                  <label className="text-[10px] font-bold text-slate-400 tracking-[0.1em] uppercase ml-1">Project Brief</label>
                  <textarea
                    rows="3"
                    className="w-full bg-transparent border-b border-slate-200 py-3 focus:border-sky-600 outline-none transition-all text-slate-900 placeholder:text-slate-300 font-light resize-none"
                    placeholder="Describe the scope of your requirements..."
                  ></textarea>
                </div>

                <div className="pt-6">
                  <motion.button 
                    whileHover={{ scale: 1.01 }}
                    whileTap={{ scale: 0.98 }}
                    className="w-full h-16 bg-slate-900 text-white rounded-2xl font-bold tracking-widest text-xs flex items-center justify-center gap-4 hover:bg-sky-700 transition-all shadow-xl shadow-slate-200"
                  >
                    DISPATCH MESSAGE
                    <Send size={16} className="text-sky-400" />
                  </motion.button>
                  
                  <p className="text-center mt-6 text-[10px] text-slate-400 font-medium tracking-wide">
                    By submitting, you agree to our <span className="text-slate-900 underline cursor-pointer">Privacy Protocol</span>.
                  </p>
                </div>
              </form>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}