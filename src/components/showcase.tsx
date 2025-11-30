import heroImage from 'figma:asset/a6382a46243dc588eb13d181a785cc57cdcc73e4.png';
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { useLanguage } from "../lib/language-context";

export function Showcase() {
  const { t } = useLanguage();
  
  return (
    <section id="showcase" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl mb-4">
            {t('showcase.title')}
          </h2>
          <p className="text-lg text-gray-600">
            {t('showcase.subtitle')}
          </p>
        </div>

        <Tabs defaultValue="dashboard" className="max-w-5xl mx-auto">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="dashboard">{t('showcase.tab.dashboard')}</TabsTrigger>
            <TabsTrigger value="orders">{t('showcase.tab.orders')}</TabsTrigger>
            <TabsTrigger value="reports">{t('showcase.tab.reports')}</TabsTrigger>
          </TabsList>
          
          <TabsContent value="dashboard" className="mt-8">
            <div className="bg-gradient-to-br from-blue-50 to-purple-50 rounded-lg p-8">
              <img 
                src={heroImage} 
                alt="Cafe Pro Dashboard" 
                className="w-full h-auto rounded-lg shadow-2xl"
              />
              <div className="mt-6 text-center">
                <h3 className="text-xl mb-2">{t('showcase.dashboard.title')}</h3>
                <p className="text-gray-600">
                  {t('showcase.dashboard.desc')}
                </p>
              </div>
            </div>
          </TabsContent>
          
          <TabsContent value="orders" className="mt-8">
            <div className="bg-gradient-to-br from-green-50 to-teal-50 rounded-lg p-8">
              <img 
                src={heroImage} 
                alt="Order Management" 
                className="w-full h-auto rounded-lg shadow-2xl"
              />
              <div className="mt-6 text-center">
                <h3 className="text-xl mb-2">{t('showcase.orders.title')}</h3>
                <p className="text-gray-600">
                  {t('showcase.orders.desc')}
                </p>
              </div>
            </div>
          </TabsContent>
          
          <TabsContent value="reports" className="mt-8">
            <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-lg p-8">
              <img 
                src={heroImage} 
                alt="Reports and Analytics" 
                className="w-full h-auto rounded-lg shadow-2xl"
              />
              <div className="mt-6 text-center">
                <h3 className="text-xl mb-2">{t('showcase.reports.title')}</h3>
                <p className="text-gray-600">
                  {t('showcase.reports.desc')}
                </p>
              </div>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </section>
  );
}