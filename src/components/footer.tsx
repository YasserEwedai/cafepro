import logo from 'figma:asset/b70f807fa69fe1582aaaac49adcfce3d537c7cd0.png';
import { Facebook, Twitter, Instagram, Linkedin, Mail, Phone, MapPin } from "lucide-react";
import { useLanguage } from "../lib/language-context";

export function Footer() {
  const { t } = useLanguage();
  
  return (
    <footer className="bg-gray-900 text-gray-300 py-12">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <img src={logo} alt="Micro Pro Solutions" className="h-12 w-12" />
              <span className="text-xl text-white">Cafe Pro</span>
            </div>
            <p className="text-sm mb-4">
              {t('footer.description')}
            </p>
            <div className="flex gap-3">
              <a href="#" className="hover:text-blue-400 transition-colors">
                <Facebook className="h-5 w-5" />
              </a>
              <a href="#" className="hover:text-blue-400 transition-colors">
                <Twitter className="h-5 w-5" />
              </a>
              <a href="#" className="hover:text-blue-400 transition-colors">
                <Instagram className="h-5 w-5" />
              </a>
              <a href="#" className="hover:text-blue-400 transition-colors">
                <Linkedin className="h-5 w-5" />
              </a>
            </div>
          </div>

          <div>
            <h3 className="text-white mb-4">{t('footer.product')}</h3>
            <ul className="space-y-2 text-sm">
              <li><a href="#features" className="hover:text-blue-400 transition-colors">{t('footer.product.features')}</a></li>
              <li><a href="#" className="hover:text-blue-400 transition-colors">{t('footer.product.pricing')}</a></li>
              <li><a href="#" className="hover:text-blue-400 transition-colors">{t('footer.product.demo')}</a></li>
              <li><a href="#" className="hover:text-blue-400 transition-colors">{t('footer.product.updates')}</a></li>
            </ul>
          </div>

          <div>
            <h3 className="text-white mb-4">{t('footer.company')}</h3>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="hover:text-blue-400 transition-colors">{t('footer.company.about')}</a></li>
              <li><a href="#" className="hover:text-blue-400 transition-colors">{t('footer.company.careers')}</a></li>
              <li><a href="#" className="hover:text-blue-400 transition-colors">{t('footer.company.blog')}</a></li>
              <li><a href="#" className="hover:text-blue-400 transition-colors">{t('footer.company.contact')}</a></li>
            </ul>
          </div>

          <div>
            <h3 className="text-white mb-4">{t('footer.contact')}</h3>
            <ul className="space-y-3 text-sm">
              <li className="flex gap-2">
                <Phone className="h-5 w-5 flex-shrink-0" />
                <a href="tel:+97259867889" className="hover:text-blue-400 transition-colors">
                  +972 598678895
                </a>
              </li>
              <li className="flex gap-2">
                <Mail className="h-5 w-5 flex-shrink-0" />
                <a href="mailto:info@cafepro.com" className="hover:text-blue-400 transition-colors">
                  info@cafepro.com
                </a>
              </li>
              <li className="flex gap-2">
                <MapPin className="h-5 w-5 flex-shrink-0" />
                <span>Micro Pro Solutions</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-sm">
            <p>{t('footer.copyright')}</p>
            <div className="flex gap-6">
              <a href="#" className="hover:text-blue-400 transition-colors">{t('footer.privacy')}</a>
              <a href="#" className="hover:text-blue-400 transition-colors">{t('footer.terms')}</a>
              <a href="#" className="hover:text-blue-400 transition-colors">{t('footer.cookies')}</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
