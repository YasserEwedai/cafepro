import { Button } from "./ui/button";
import { ArrowRight, Play } from "lucide-react";
import heroImage from 'figma:asset/a6382a46243dc588eb13d181a785cc57cdcc73e4.png';
import { useLanguage } from "../lib/language-context";

export function Hero() {
  const { t } = useLanguage();
  
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-blue-50 to-white py-20 md:py-32">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-8">
            <h1 className="text-4xl md:text-5xl lg:text-6xl">
              {t('hero.title')}{" "}
              <span className="text-blue-600">{t('hero.title.highlight')}</span>
            </h1>
            
            <p className="text-lg text-gray-600">
              {t('hero.description')}
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <Button size="lg" className="gap-2">
                {t('hero.trial')}
                <ArrowRight className="h-4 w-4" />
              </Button>
              <Button size="lg" variant="outline" className="gap-2">
                <Play className="h-4 w-4" />
                {t('hero.watchdemo')}
              </Button>
            </div>

            <div className="flex items-center gap-8 pt-4">
              <div>
                <div className="text-3xl">{t('hero.stat1')}</div>
                <div className="text-sm text-gray-600">{t('hero.stat1.label')}</div>
              </div>
              <div>
                <div className="text-3xl">{t('hero.stat2')}</div>
                <div className="text-sm text-gray-600">{t('hero.stat2.label')}</div>
              </div>
              <div>
                <div className="text-3xl">{t('hero.stat3')}</div>
                <div className="text-sm text-gray-600">{t('hero.stat3.label')}</div>
              </div>
            </div>
          </div>

          <div className="relative">
            <img 
              src={heroImage} 
              alt="Cafe Pro Application Dashboard" 
              className="w-full h-auto rounded-lg shadow-2xl"
            />
          </div>
        </div>
      </div>
    </section>
  );
}