import Link from "next/link";
import { 
  Smile, 
  MapPin, 
  Phone, 
  Clock, 
  Users, 
  CreditCard, 
  ArrowRight, 
  Award, 
  Shield, 
  Stethoscope,
  Activity,
  Heart,
  CheckCircle2
} from "lucide-react";

export const metadata = {
  title: "SmileBright Dental | Premium Dental Care",
  description: "Advanced dental care and cosmetic dentistry for the perfect smile.",
};

const SERVICES = [
  {
    name: "General Checkup",
    image: "https://images.unsplash.com/photo-1606811841689-23dfddce3e95?auto=format&fit=crop&q=80&w=600",
    description: "Comprehensive oral examinations, x-rays, and treatment planning for optimal dental health.",
  },
  {
    name: "Teeth Whitening",
    image: "https://images.unsplash.com/photo-1598256989800-fea5f952c749?auto=format&fit=crop&q=80&w=600",
    description: "Professional laser whitening treatments to brighten your smile up to 8 shades.",
  },
  {
    name: "Orthodontics",
    image: "https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?auto=format&fit=crop&q=80&w=600",
    description: "Modern braces and clear aligners for perfectly straight teeth and bite correction.",
  },
  {
    name: "Dental Implants",
    image: "https://images.unsplash.com/photo-1609840112855-8290f6b3b08c?auto=format&fit=crop&q=80&w=600",
    description: "Permanent, natural-looking tooth replacements that restore full function and aesthetics.",
  }
];

export default function Home() {
  return (
    <div className="relative min-h-screen bg-slate-50 text-slate-900 flex flex-col overflow-hidden font-sans">
      {/* Decorative Cool Ambient Glows */}
      <div className="absolute top-1/4 left-10 w-96 h-96 bg-cyan-400/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-10 w-96 h-96 bg-blue-500/10 rounded-full blur-[120px] pointer-events-none" />

      {/* Sticky Premium Navigation Header */}
      <header className="sticky top-0 z-50 border-b border-cyan-500/10 bg-white/80 backdrop-blur-md px-6 py-4 shadow-sm">
        <div className="max-w-6xl mx-auto flex items-center justify-between gap-4">
          <div className="flex items-center gap-2 min-w-0 flex-shrink-1">
            <Smile className="w-6 h-6 text-cyan-600 flex-shrink-0" />
            <span className="font-bold text-lg sm:text-xl tracking-tight text-slate-900 truncate">
              SmileBright Dental
            </span>
          </div>

          {/* Navigation Links - Hidden on Mobile */}
          <nav className="hidden sm:flex items-center gap-8 flex-shrink-0">
            <a href="#services" className="text-sm font-semibold text-slate-600 hover:text-cyan-600 transition-colors">
              Services
            </a>
            <a href="#clinic" className="text-sm font-semibold text-slate-600 hover:text-cyan-600 transition-colors">
              Our Clinic
            </a>
            <a href="#about" className="text-sm font-semibold text-slate-600 hover:text-cyan-600 transition-colors">
              About Us
            </a>
          </nav>

          <Link 
            href="/book"
            className="px-5 py-2.5 rounded-full text-sm font-semibold bg-cyan-600 text-white hover:bg-cyan-700 transition-all flex items-center gap-2 shadow-md shadow-cyan-600/20 active:scale-95 flex-shrink-0"
          >
            Book Appointment <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </header>

      {/* Immersive Hero Section */}
      <section className="relative z-10 max-w-5xl mx-auto px-6 pt-24 pb-20 text-center flex flex-col items-center">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-cyan-200 bg-cyan-50 text-cyan-700 text-xs font-bold mb-6 tracking-wide">
          <Activity className="w-4 h-4" />
          Accepting New Patients
        </div>
        
        <h1 className="text-4xl sm:text-6xl md:text-7xl font-extrabold tracking-tight text-slate-900 max-w-4xl leading-[1.15] mb-6">
          Advanced Care for Your <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-500 to-blue-600">Perfect Smile</span>
        </h1>
        
        <p className="text-slate-600 text-base sm:text-lg leading-relaxed mb-10 font-medium max-w-2xl">
          Experience world-class dentistry in a modern, relaxing environment. Our expert team uses state-of-the-art technology to provide pain-free treatments and stunning results.
        </p>

        <div className="flex justify-center w-full max-w-md">
          <a
            href="#services"
            className="h-12 px-8 rounded-full bg-slate-900 hover:bg-slate-800 text-white font-semibold text-sm flex items-center justify-center gap-2 shadow-lg active:scale-[0.98] transition-all"
          >
            Explore Services <ArrowRight className="w-4 h-4" />
          </a>
        </div>
      </section>

      {/* Trust Indicators */}
      <section className="relative z-10 max-w-5xl mx-auto px-6 mb-24 w-full">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm text-center flex flex-col items-center hover:border-cyan-300 hover:shadow-md transition-all duration-300">
            <Award className="w-10 h-10 text-cyan-500 mb-4" />
            <h3 className="font-bold text-slate-900 text-lg mb-2">Top-Rated Specialists</h3>
            <p className="text-sm text-slate-500 leading-relaxed">
              Board-certified dentists with decades of combined experience in cosmetic and general dentistry.
            </p>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm text-center flex flex-col items-center hover:border-cyan-300 hover:shadow-md transition-all duration-300">
            <Shield className="w-10 h-10 text-cyan-500 mb-4" />
            <h3 className="font-bold text-slate-900 text-lg mb-2">Pain-Free Technology</h3>
            <p className="text-sm text-slate-500 leading-relaxed">
              Utilizing the latest equipment for minimally invasive procedures and maximum patient comfort.
            </p>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm text-center flex flex-col items-center hover:border-cyan-300 hover:shadow-md transition-all duration-300">
            <Clock className="w-10 h-10 text-cyan-500 mb-4" />
            <h3 className="font-bold text-slate-900 text-lg mb-2">Flexible Scheduling</h3>
            <p className="text-sm text-slate-500 leading-relaxed">
              Open on weekends with emergency dental services available. Easy online booking system.
            </p>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="relative z-10 max-w-6xl mx-auto px-6 mb-24 w-full scroll-mt-24">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 mb-3">
            Comprehensive Dental Services
          </h2>
          <p className="text-base text-slate-500 max-w-2xl mx-auto">
            From routine cleanings to complete smile makeovers, we offer everything you need under one roof.
          </p>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {SERVICES.map((service) => (
            <div 
              key={service.name}
              className="group relative overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm hover:shadow-xl hover:border-cyan-300 transition-all duration-500 flex flex-col h-80"
            >
              <div className="relative w-full h-40 overflow-hidden bg-slate-100">
                <img 
                  src={service.image} 
                  alt={service.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                />
              </div>
              <div className="p-5 flex-grow flex flex-col justify-between bg-white relative z-10 -mt-4 rounded-t-3xl border-t border-slate-100">
                <div>
                  <h3 className="text-lg font-bold text-slate-900 group-hover:text-cyan-600 transition-colors">
                    {service.name}
                  </h3>
                  <p className="text-sm text-slate-500 mt-2 leading-relaxed">
                    {service.description}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Location and Contact */}
      <section className="relative z-10 max-w-5xl mx-auto px-6 mb-24 w-full">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center bg-white p-8 sm:p-12 rounded-3xl border border-slate-200 shadow-sm">
          <div className="space-y-6">
            <h2 className="text-2xl sm:text-3xl font-bold text-slate-900">
              Visit Our Clinic
            </h2>
            <p className="text-sm text-slate-600 leading-relaxed">
              We are conveniently located in the heart of the city, offering a welcoming atmosphere with modern amenities.
            </p>
            
            <div className="space-y-5">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-cyan-50 border border-cyan-100 flex items-center justify-center text-cyan-600 flex-shrink-0">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-xs text-slate-400 font-bold uppercase">Call Us</div>
                  <div className="text-lg font-bold text-slate-900">(555) 123-4567</div>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-cyan-50 border border-cyan-100 flex items-center justify-center text-cyan-600 flex-shrink-0">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-xs text-slate-400 font-bold uppercase">Location</div>
                  <div className="text-sm font-bold text-slate-900">123 Health Ave, Medical District</div>
                  <div className="text-xs text-slate-500 mt-0.5">Free patient parking available</div>
                </div>
              </div>
            </div>
            
            <Link 
              href="/book"
              className="mt-4 inline-flex items-center justify-center h-12 px-8 rounded-full bg-cyan-600 hover:bg-cyan-700 text-white font-semibold text-sm transition-colors w-full sm:w-auto"
            >
              Schedule Your Visit
            </Link>
          </div>

          <div className="h-80 rounded-2xl border border-slate-200 overflow-hidden relative group shadow-sm bg-slate-100">
            {/* Placeholder for map */}
            <iframe
              src="https://maps.google.com/maps?q=dental+clinic&t=&z=13&ie=UTF8&iwloc=&output=embed"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen={false}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="w-full h-full grayscale opacity-90 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-500"
            />
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 border-t border-slate-200 bg-white text-center relative z-10 px-6">
        <div className="max-w-5xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-4">
          <div className="flex items-center gap-2">
            <Smile className="w-5 h-5 text-cyan-600" />
            <span className="font-bold text-slate-900">SmileBright Dental</span>
          </div>
          <p className="text-xs text-slate-500">
            © {new Date().getFullYear()} SmileBright Dental. All rights reserved.
          </p>
          <div className="flex gap-4">
            <Link 
              href="/admin/login" 
              className="text-xs text-slate-400 hover:text-cyan-600 transition-colors font-medium"
            >
              Staff Login
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
