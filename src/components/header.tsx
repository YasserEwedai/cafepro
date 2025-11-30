import { Button } from "./ui/button";
import { Menu, Languages } from "lucide-react";
import { useState } from "react";
import logo from 'figma:asset/b70f807fa69fe1582aaaac49adcfce3d537c7cd0.png';
import { useLanguage } from "../lib/language-context";

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { language, setLanguage, t } = useLanguage();

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/60">
      <nav className="container mx-auto flex h-16 items-center justify-between px-4">
        <div className="flex items-center gap-2">
          <img src={logo} alt="Micro Pro Solutions" className="h-12 w-12" />
          <span className="text-xl">Cafe Pro</span>
        </div>
        
        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-8">
          <a href="#features" className="text-sm hover:text-blue-600 transition-colors">{t('nav.features')}</a>
          <a href="#benefits" className="text-sm hover:text-blue-600 transition-colors">{t('nav.benefits')}</a>
          <a href="#showcase" className="text-sm hover:text-blue-600 transition-colors">{t('nav.demo')}</a>
          <a href="#testimonials" className="text-sm hover:text-blue-600 transition-colors">{t('nav.testimonials')}</a>
        </div>

        <div className="hidden md:flex items-center gap-4">
          <Button 
            variant="ghost" 
            size="sm"
            onClick={() => setLanguage(language === 'ar' ? 'en' : 'ar')}
            className="gap-2"
          >
            <Languages className="h-4 w-4" />
            {language === 'ar' ? 'English' : 'العربية'}
          </Button>
          <Button variant="ghost">{t('nav.signin')}</Button>
          <Button>{t('nav.getstarted')}</Button>
        </div>

        {/* Mobile Menu Button */}
        <button 
          className="md:hidden"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          <Menu className="h-6 w-6" />
        </button>
      </nav>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t bg-white">
          <div className="container mx-auto px-4 py-4 flex flex-col gap-4">
            <a href="#features" className="text-sm hover:text-blue-600 transition-colors">{t('nav.features')}</a>
            <a href="#benefits" className="text-sm hover:text-blue-600 transition-colors">{t('nav.benefits')}</a>
            <a href="#showcase" className="text-sm hover:text-blue-600 transition-colors">{t('nav.demo')}</a>
            <a href="#testimonials" className="text-sm hover:text-blue-600 transition-colors">{t('nav.testimonials')}</a>
            <div className="flex flex-col gap-2 pt-2">
              <Button 
                variant="outline" 
                size="sm"
                onClick={() => setLanguage(language === 'ar' ? 'en' : 'ar')}
                className="gap-2"
              >
                <Languages className="h-4 w-4" />
                {language === 'ar' ? 'English' : 'العربية'}
              </Button>
              <Button variant="ghost">{t('nav.signin')}</Button>
              <Button>{t('nav.getstarted')}</Button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}