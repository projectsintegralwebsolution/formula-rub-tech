import Link from "next/link";
import { ArrowLeft, Home, Package, PhoneCall } from "lucide-react";
import Logo from "@/components/ui/Logo";

export default function NotFound() {
  return (
    <div className="min-h-[75vh] flex items-center justify-center bg-slate-50 px-4 py-20">
      <div className="max-w-xl w-full text-center bg-white p-8 sm:p-12 rounded-3xl border border-slate-200 shadow-xl shadow-slate-200/50">
        <div className="flex justify-center mb-6">
          <Logo variant="dark" />
        </div>

        <div className="inline-flex items-center justify-center w-20 h-20 rounded-2xl bg-orange-50 text-[#E23008] font-heading font-black text-3xl mb-4 border border-orange-100">
          404
        </div>

        <h1 className="font-heading font-extrabold text-2xl sm:text-3xl text-slate-900 tracking-tight mb-3">
          Page or Component Not Found
        </h1>

        <p className="text-slate-600 text-sm leading-relaxed mb-8">
          The requested page or product specification may have been moved or does not exist.
          Please explore our comprehensive rubber products catalogue or contact our engineering desk.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
          <Link
            href="/"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs uppercase tracking-wider transition-colors shadow-sm"
          >
            <Home className="w-4 h-4" />
            <span>Return to Homepage</span>
          </Link>

          <Link
            href="/products"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-[#E23008] hover:bg-[#c92805] text-white font-bold text-xs uppercase tracking-wider transition-colors shadow-md shadow-orange-500/20"
          >
            <Package className="w-4 h-4" />
            <span>Products Catalogue</span>
          </Link>

          <Link
            href="/contact-us"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl border border-slate-300 hover:border-slate-400 bg-white text-slate-700 font-bold text-xs uppercase tracking-wider transition-colors"
          >
            <PhoneCall className="w-4 h-4 text-[#E23008]" />
            <span>Contact Desk</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
