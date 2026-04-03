import { Header } from '@/sections/Header';
import { Hero } from '@/sections/Hero';
import { Product } from '@/sections/Product';
import { CallToAction } from '@/sections/CallToAction';
import { Footer } from '@/sections/Footer';

function LandingPage() {
  return (
    <>
      <Header />
      <Hero />
      <Product />
      <CallToAction />
      <Footer />
    </>
  );
}

export default LandingPage;