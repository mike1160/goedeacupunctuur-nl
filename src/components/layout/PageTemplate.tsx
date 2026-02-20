'use client';

import ParallaxHeader from './ParallaxHeader';
import Navigation from './Navigation';
import Footer from './Footer';

type PageTemplateProps = {
  title: string;
  subtitle?: string;
  imagePath: string;
  children: React.ReactNode;
};

export default function PageTemplate({ title, subtitle, imagePath, children }: PageTemplateProps) {
  return (
    <>
      <Navigation />
      <main>
        <div className="relative min-h-screen">
          <ParallaxHeader title={title} subtitle={subtitle} imagePath={imagePath} />
          <div className="container mx-auto px-4 py-8 md:py-12">
            {children}
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
