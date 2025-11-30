import { Header } from "./components/header";
import { Hero } from "./components/hero";
import { Features } from "./components/features";
import { Benefits } from "./components/benefits";
import { Showcase } from "./components/showcase";
import { Testimonials } from "./components/testimonials";
import { CTA } from "./components/cta";
import { Footer } from "./components/footer";
import { LanguageProvider } from "./lib/language-context";

export default function App() {
  return (
    <LanguageProvider>
      <div className="min-h-screen bg-white">
        <Header />
        <Hero />
        <Features />
        <Benefits />
        <Showcase />
        <Testimonials />
        <CTA />
        <Footer />
      </div>
    </LanguageProvider>
  );
}