import { 
  ShoppingCart, 
  Package, 
  Users, 
  DollarSign, 
  Calculator, 
  BarChart3,
  Smartphone,
  Cloud
} from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { useLanguage } from "../lib/language-context";

export function Features() {
  const { t } = useLanguage();

  const features = [
    {
      icon: Package,
      titleKey: 'features.items.title',
      descKey: 'features.items.desc',
      color: "text-orange-600 bg-orange-100"
    },
    {
      icon: ShoppingCart,
      titleKey: 'features.orders.title',
      descKey: 'features.orders.desc',
      color: "text-blue-600 bg-blue-100"
    },
    {
      icon: Users,
      titleKey: 'features.workspace.title',
      descKey: 'features.workspace.desc',
      color: "text-green-600 bg-green-100"
    },
    {
      icon: DollarSign,
      titleKey: 'features.expense.title',
      descKey: 'features.expense.desc',
      color: "text-purple-600 bg-purple-100"
    },
    {
      icon: Calculator,
      titleKey: 'features.accounting.title',
      descKey: 'features.accounting.desc',
      color: "text-red-600 bg-red-100"
    },
    {
      icon: BarChart3,
      titleKey: 'features.reporting.title',
      descKey: 'features.reporting.desc',
      color: "text-teal-600 bg-teal-100"
    },
    {
      icon: Smartphone,
      titleKey: 'features.multidevice.title',
      descKey: 'features.multidevice.desc',
      color: "text-indigo-600 bg-indigo-100"
    },
    {
      icon: Cloud,
      titleKey: 'features.cloud.title',
      descKey: 'features.cloud.desc',
      color: "text-cyan-600 bg-cyan-100"
    }
  ];

  return (
    <section id="features" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl mb-4">
            {t('features.title')}
          </h2>
          <p className="text-lg text-gray-600">
            {t('features.subtitle')}
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => (
            <Card key={index} className="border-2 hover:border-blue-200 transition-colors">
              <CardHeader>
                <div className={`w-12 h-12 rounded-lg ${feature.color} flex items-center justify-center mb-4`}>
                  <feature.icon className="h-6 w-6" />
                </div>
                <CardTitle>{t(feature.titleKey)}</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription>{t(feature.descKey)}</CardDescription>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
