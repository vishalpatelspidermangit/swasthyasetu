import { useTranslations } from 'next-intl';
import { Link } from '@/i18n/routing';
import { Button } from '@/components/ui/button';

export default function Home() {
  const t = useTranslations('Index');
  
  return (
    <div className="flex flex-col min-h-screen bg-background font-sans relative overflow-hidden">
      {/* Subtle background decoration */}
      <div className="absolute top-0 inset-x-0 h-96 bg-gradient-to-b from-primary/5 to-transparent pointer-events-none" />
      
      <main className="flex-1 flex flex-col items-center justify-center py-24 px-6 md:px-16 text-center z-10 animate-in fade-in slide-in-from-bottom-8 duration-700">
        <div className="inline-flex items-center rounded-full border px-3 py-1 text-sm font-semibold text-primary bg-primary/5 mb-8">
          Healthcare SaaS Platform
        </div>
        
        <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight text-foreground max-w-4xl leading-tight">
          {t('title')}
        </h1>
        
        <p className="mt-6 text-xl md:text-2xl text-muted-foreground max-w-2xl leading-relaxed">
          {t('description')}
        </p>
        
        <div className="mt-10 flex gap-4">
          <Link href="/login">
            <Button size="lg" className="rounded-full px-8 h-12 text-base font-semibold shadow-md hover:shadow-lg transition-all">
              Get Started
            </Button>
          </Link>
        </div>
      </main>
    </div>
  );
}
