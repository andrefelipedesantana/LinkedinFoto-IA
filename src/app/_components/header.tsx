import { Sparkles } from "lucide-react";
import Link from "next/link";

export function Header() {
  return (
    <header className="fixed top-0 w-full z-50 h-20 border-b border-white/20 bg-white/70 backdrop-blur-md shadow-sm">
      <div className="container mx-auto flex h-full items-center justify-between px-6 lg:px-8">
        <div className="flex items-center gap-2 text-blue-600">
          <Sparkles className="h-6 w-6" />
          <span className="text-xl font-bold tracking-tight text-slate-900">Linkfotos AI</span>
        </div>
        <nav className="hidden md:flex items-center gap-8">
          <Link 
            href="#como-funciona" 
            className="text-sm font-semibold text-slate-600 hover:text-blue-600 transition-colors"
          >
            Como funciona
          </Link>
          <Link 
            href="#exemplos" 
            className="text-sm font-semibold text-slate-600 hover:text-blue-600 transition-colors"
          >
            Exemplos
          </Link>
        </nav>
      </div>
    </header>
  );
}
