'use client';

import ParallaxHeader from './ParallaxHeader';
import Navigation from './Navigation';
import Footer from './Footer';

type PageTemplateProps = {
  title: string;
  subtitle?: string;
  imagePath: string;
  children: React.ReactNode;
  locale?: string;
};

export default function PageTemplate({ title, subtitle, imagePath, children }: PageTemplateProps) {
  return (
    <>
      <Navigation />
      <main>
        <div className="relative min-h-screen">
          <ParallaxHeader title={title} subtitle={subtitle} imagePath={imagePath} />
          <div className="container mx-auto px-4 pt-4 md:pt-6 pb-8 md:pb-12 -mt-8 md:-mt-12">
            {children}
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
