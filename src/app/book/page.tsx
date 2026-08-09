import Link from "next/link";
import { ArrowLeft, Smile, Activity } from "lucide-react";
import BookingWizard from "@/components/BookingWizard";

export const metadata = {
  title: "Book Appointment | SmileBright Dental",
  description: "Schedule your dental checkup or consultation online.",
};

export default function BookPage() {
  return (
    <div className="relative min-h-screen bg-slate-50 text-slate-900 flex flex-col overflow-hidden font-sans">
      {/* Decorative Glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-[500px] bg-gradient-to-b from-cyan-400/10 to-transparent pointer-events-none blur-3xl" />
      
      {/* Header / Navbar */}
      <header className="relative z-10 border-b border-cyan-500/10 bg-white/80 backdrop-blur-md px-6 py-4 shadow-sm">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <Link 
            href="/"
            className="group flex items-center gap-2 text-sm font-semibold text-slate-600 hover:text-cyan-600 transition-colors tracking-wide"
          >
            <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
            Back to Home
          </Link>
          <div className="flex items-center gap-2 min-w-0 flex-shrink-1">
            <Smile className="w-5 h-5 text-cyan-600 flex-shrink-0" />
            <span className="font-bold text-sm sm:text-base tracking-tight text-slate-900 truncate">
              SmileBright Dental
            </span>
          </div>
        </div>
      </header>

      {/* Main Wizard Area */}
      <main className="flex-grow max-w-7xl mx-auto px-4 md:px-6 py-12 md:py-16 relative z-10 w-full flex flex-col justify-center">
        <div className="text-center mb-10 max-w-xl mx-auto">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border border-cyan-200 bg-cyan-50 text-cyan-700 text-xs font-bold mb-3 tracking-wide uppercase">
            <Activity className="w-3 h-3" /> Online Booking
          </span>
          <h1 className="text-3xl md:text-4xl font-extrabold text-slate-900 mb-3 tracking-tight">
            Schedule an Appointment
          </h1>
          <p className="text-sm text-slate-600 leading-relaxed">
            Select an available date and time, choose your service, and provide your details to secure your spot.
          </p>
        </div>

        <BookingWizard />
      </main>

      {/* Footer */}
      <footer className="py-6 border-t border-slate-200 bg-white text-center relative z-10">
        <p className="text-xs text-slate-500">
          © {new Date().getFullYear()} SmileBright Dental. All rights reserved.
        </p>
      </footer>
    </div>
  );
}
