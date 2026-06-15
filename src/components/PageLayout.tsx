import Navigation from '@/components/ui/Navigation';
import Footer from '@/components/ui/Footer';

export default function PageLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-obsidian">
      <Navigation />
      <main>{children}</main>
      <Footer />
    </div>
  );
}
