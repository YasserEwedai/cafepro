import { ImageWithFallback } from "./figma/ImageWithFallback";
import { CheckCircle2 } from "lucide-react";
import { useLanguage } from "../lib/language-context";

export function Benefits() {
  const { t } = useLanguage();
  
  return (
    <section id="benefits" className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-2 gap-12 items-center mb-20">
          <div className="order-2 md:order-1">
            <ImageWithFallback 
              src="https://images.unsplash.com/photo-1658282514119-65e9920d1e29?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxyZXN0YXVyYW50JTIwb3duZXIlMjB0YWJsZXQlMjBtYW5hZ2VtZW50fGVufDF8fHx8MTc2NDUwMjY2N3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
              alt="Restaurant management"
              className="w-full h-auto rounded-lg shadow-xl"
            />
          </div>
          <div className="space-y-6 order-1 md:order-2">
            <h2 className="text-3xl md:text-4xl">
              {t('benefits.save.title')}
            </h2>
            <p className="text-lg text-gray-600">
              {t('benefits.save.desc')}
            </p>
            <ul className="space-y-4">
              <li className="flex gap-3">
                <CheckCircle2 className="h-6 w-6 text-green-600 flex-shrink-0" />
                <div>
                  <div className="mb-1">{t('benefits.save.point1')}</div>
                  <div className="text-sm text-gray-600">{t('benefits.save.point1.desc')}</div>
                </div>
              </li>
              <li className="flex gap-3">
                <CheckCircle2 className="h-6 w-6 text-green-600 flex-shrink-0" />
                <div>
                  <div className="mb-1">{t('benefits.save.point2')}</div>
                  <div className="text-sm text-gray-600">{t('benefits.save.point2.desc')}</div>
                </div>
              </li>
              <li className="flex gap-3">
                <CheckCircle2 className="h-6 w-6 text-green-600 flex-shrink-0" />
                <div>
                  <div className="mb-1">{t('benefits.save.point3')}</div>
                  <div className="text-sm text-gray-600">{t('benefits.save.point3.desc')}</div>
                </div>
              </li>
            </ul>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <h2 className="text-3xl md:text-4xl">
              {t('benefits.insights.title')}
            </h2>
            <p className="text-lg text-gray-600">
              {t('benefits.insights.desc')}
            </p>
            <ul className="space-y-4">
              <li className="flex gap-3">
                <CheckCircle2 className="h-6 w-6 text-green-600 flex-shrink-0" />
                <div>
                  <div className="mb-1">{t('benefits.insights.point1')}</div>
                  <div className="text-sm text-gray-600">{t('benefits.insights.point1.desc')}</div>
                </div>
              </li>
              <li className="flex gap-3">
                <CheckCircle2 className="h-6 w-6 text-green-600 flex-shrink-0" />
                <div>
                  <div className="mb-1">{t('benefits.insights.point2')}</div>
                  <div className="text-sm text-gray-600">{t('benefits.insights.point2.desc')}</div>
                </div>
              </li>
              <li className="flex gap-3">
                <CheckCircle2 className="h-6 w-6 text-green-600 flex-shrink-0" />
                <div>
                  <div className="mb-1">{t('benefits.insights.point3')}</div>
                  <div className="text-sm text-gray-600">{t('benefits.insights.point3.desc')}</div>
                </div>
              </li>
            </ul>
          </div>
          <div>
            <ImageWithFallback 
              src="https://images.unsplash.com/photo-1762087577613-978bf9066d39?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjYWZlJTIwcmVzdGF1cmFudCUyMG1vZGVybiUyMGludGVyaW9yfGVufDF8fHx8MTc2NDUwMjY2N3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
              alt="Modern cafe interior"
              className="w-full h-auto rounded-lg shadow-xl"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
