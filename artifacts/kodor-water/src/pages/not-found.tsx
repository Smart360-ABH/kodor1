import { Link } from "wouter";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Droplets } from "lucide-react";

export default function NotFound() {
  return (
    <div className="flex flex-col min-h-screen bg-background">
      <Navbar />
      <main className="flex-grow flex items-center justify-center py-32 px-4">
        <div className="text-center">
          <div className="w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-6">
            <Droplets size={36} className="text-primary" strokeWidth={1.5} />
          </div>
          <h1 className="text-7xl font-display font-bold text-primary mb-4">404</h1>
          <p className="text-xl font-medium text-foreground mb-6">Страница не найдена</p>
          <p className="text-muted-foreground mb-8 text-sm">Акстраница ааит — Page not found</p>
          <Link href="/" className="inline-block px-8 py-3 rounded-full bg-primary text-white font-semibold hover:bg-secondary transition-colors">
            Вернуться на главную
          </Link>
        </div>
      </main>
      <Footer />
    </div>
  );
}
