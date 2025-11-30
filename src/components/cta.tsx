import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { useState } from "react";
import { useLanguage } from "../lib/language-context";

export function CTA() {
  const [email, setEmail] = useState("");
  const { t } = useLanguage();

  return (
    <section className="py-20 bg-gradient-to-br from-blue-600 to-purple-700 text-white">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-5xl mb-6">
            {t('cta.title')}
          </h2>
          <p className="text-xl mb-8 text-blue-100">
            {t('cta.subtitle')}
          </p>

          <div className="bg-white/10 backdrop-blur-lg rounded-lg p-8 mb-8">
            <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto mb-6">
              <Input 
                type="email" 
                placeholder={t('cta.email.placeholder')}
                className="bg-white text-gray-900 flex-1"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
              <Button size="lg" className="bg-white text-blue-600 hover:bg-gray-100 gap-2">
                {t('cta.starttrial')}
                <ArrowRight className="h-4 w-4" />
              </Button>
            </div>
            <p className="text-sm text-blue-100">
              {t('cta.nocreditcard')}
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6 text-left">
            <div className="flex gap-3">
              <CheckCircle2 className="h-6 w-6 text-green-400 flex-shrink-0" />
              <div>
                <div className="mb-1">{t('cta.feature1')}</div>
                <div className="text-sm text-blue-100">{t('cta.feature1.desc')}</div>
              </div>
            </div>
            <div className="flex gap-3">
              <CheckCircle2 className="h-6 w-6 text-green-400 flex-shrink-0" />
              <div>
                <div className="mb-1">{t('cta.feature2')}</div>
                <div className="text-sm text-blue-100">{t('cta.feature2.desc')}</div>
              </div>
            </div>
            <div className="flex gap-3">
              <CheckCircle2 className="h-6 w-6 text-green-400 flex-shrink-0" />
              <div>
                <div className="mb-1">{t('cta.feature3')}</div>
                <div className="text-sm text-blue-100">{t('cta.feature3.desc')}</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
