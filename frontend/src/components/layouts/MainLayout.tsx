import SiteHeader from '@/components/sathya/layout/SiteHeader';
import SiteFooter from '@/components/sathya/layout/SiteFooter';
import WhatsappButton from '@/components/ui/WhatsappButton';

// Header y footer del sistema SATHYA, iguales en todas las páginas de (website)
export default function MainLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen flex-col">
      <SiteHeader />
      <main className="flex-1">{children}</main>
      <SiteFooter />
      <WhatsappButton />
    </div>
  );
}
