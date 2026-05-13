import {
  Mail,
  Phone,
  MapPin,
  ArrowUpRight,
  Globe,
  Info,
  Star,
} from "lucide-react";

export default function Footer() {
  const quickLinks = [
    "Home",
    "About",
    "Services",
    "Educational Services",
    "Contact",
  ];

  const services = [
    "Contract Building",
    "Business Consulting",
    "Educational Programs",
    "Professional Guidance",
    "Strategic Planning",
  ];

  return (
    <footer className="relative bg-gradient-to-b from-sky-50 to-emerald-50 border-t border-slate-200 overflow-hidden">
      {/* Background Blur Effects */}
      <div className="absolute top-0 left-0 w-72 h-72 bg-sky-200/30 rounded-full blur-3xl"></div>

      <div className="absolute bottom-0 right-0 w-72 h-72 bg-emerald-200/30 rounded-full blur-3xl"></div>

      <div className="relative max-w-7xl mx-auto px-6 lg:px-10 py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Company Info */}
          <div>
            <h2 className="text-3xl font-bold text-sky-900 mb-5">
              Plana <span className="text-emerald-600">Terrae</span>
            </h2>

            <p className="text-slate-600 leading-relaxed mb-6">
              Professional consulting and educational services focused on
              contract building, strategic growth, and learning solutions.
            </p>

            {/* Social Icons */}
            <div className="flex items-center gap-4">
              <a
                href="#"
                className="w-10 h-10 rounded-full bg-white shadow-md flex items-center justify-center hover:bg-sky-500 hover:text-white transition duration-300"
              >
                <Globe size={18} />
              </a>

              <a
                href="#"
                className="w-10 h-10 rounded-full bg-white shadow-md flex items-center justify-center hover:bg-emerald-500 hover:text-white transition duration-300"
              >
                <Star size={18} />
              </a>

              <a
                href="#"
                className="w-10 h-10 rounded-full bg-white shadow-md flex items-center justify-center hover:bg-sky-700 hover:text-white transition duration-300"
              >
                <Info size={18} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-xl font-semibold text-slate-800 mb-6">
              Quick Links
            </h3>

            <ul className="space-y-4">
              {quickLinks.map((link, index) => (
                <li key={index}>
                  <a
                    href="#"
                    className="flex items-center gap-2 text-slate-600 hover:text-sky-600 transition group"
                  >
                    <ArrowUpRight
                      size={16}
                      className="group-hover:translate-x-1 transition"
                    />

                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-xl font-semibold text-slate-800 mb-6">
              Services
            </h3>

            <ul className="space-y-4">
              {services.map((service, index) => (
                <li
                  key={index}
                  className="text-slate-600 hover:text-emerald-600 transition cursor-pointer"
                >
                  {service}
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-xl font-semibold text-slate-800 mb-6">
              Contact Us
            </h3>

            <div className="space-y-5">
              <div className="flex items-start gap-3">
                <Mail className="text-sky-600 mt-1" size={20} />

                <div>
                  <p className="text-slate-800 font-medium">Email</p>

                  <p className="text-slate-600 text-sm">
                    contact@planaterrae.com
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Phone className="text-emerald-600 mt-1" size={20} />

                <div>
                  <p className="text-slate-800 font-medium">Phone</p>

                  <p className="text-slate-600 text-sm">
                    +1 (000) 123-4567
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <MapPin className="text-sky-700 mt-1" size={20} />

                <div>
                  <p className="text-slate-800 font-medium">Location</p>

                  <p className="text-slate-600 text-sm">
                    Global Consulting & Educational Services
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Footer */}
        <div className="border-t border-slate-200 mt-16 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-slate-500 text-sm">
            © 2026 Plana Terrae. All rights reserved.
          </p>

          <div className="flex items-center gap-6 text-sm text-slate-500">
            <a href="#" className="hover:text-sky-600 transition">
              Privacy Policy
            </a>

            <a href="#" className="hover:text-sky-600 transition">
              Terms & Conditions
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}