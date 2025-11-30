import { Card, CardContent } from "./ui/card";
import { Star } from "lucide-react";
import { useLanguage } from "../lib/language-context";

export function Testimonials() {
  const { t } = useLanguage();

  const testimonials = [
    {
      nameKey: 'testimonial1.name',
      roleKey: 'testimonial1.role',
      quoteKey: 'testimonial1.quote',
    },
    {
      nameKey: 'testimonial2.name',
      roleKey: 'testimonial2.role',
      quoteKey: 'testimonial2.quote',
    },
    {
      nameKey: 'testimonial3.name',
      roleKey: 'testimonial3.role',
      quoteKey: 'testimonial3.quote',
    }
  ];

  return (
    <section id="testimonials" className="py-20 bg-gradient-to-b from-white to-blue-50">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl mb-4">
            {t('testimonials.title')}
          </h2>
          <p className="text-lg text-gray-600">
            {t('testimonials.subtitle')}
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <Card key={index} className="bg-white">
              <CardContent className="pt-6">
                <div className="flex gap-1 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-5 w-5 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
                <p className="text-gray-700 mb-6 italic">"{t(testimonial.quoteKey)}"</p>
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-gradient-to-br from-blue-400 to-purple-400 rounded-full flex items-center justify-center text-white">
                    {t(testimonial.nameKey).charAt(0)}
                  </div>
                  <div>
                    <div>{t(testimonial.nameKey)}</div>
                    <div className="text-sm text-gray-600">{t(testimonial.roleKey)}</div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
