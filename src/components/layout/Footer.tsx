import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="bg-slate-800 text-white py-12 mt-16">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid md:grid-cols-3 gap-8">
          <div>
            <h3 className="font-bold text-lg mb-4">Goede Acupunctuur</h3>
            <p className="text-slate-300 text-sm">
              Acupunctuur en Traditionele Chinese Geneeskunde in Haarlem.
            </p>
          </div>
          <div>
            <h3 className="font-bold text-lg mb-4">Contact</h3>
            <p className="text-slate-300 text-sm">Kampersingel 2a</p>
            <p className="text-slate-300 text-sm">2012 DK Haarlem</p>
            <p className="text-slate-300 text-sm mt-2">
              <a href="tel:0639854976" className="hover:text-white">06 39 85 49 76</a>
            </p>
            <p className="text-slate-300 text-sm">
              <a href="mailto:info@goedeacupunctuur.nl" className="hover:text-white">
                info@goedeacupunctuur.nl
              </a>
            </p>
          </div>
          <div>
            <h3 className="font-bold text-lg mb-4">Links</h3>
            <div className="flex flex-col gap-2">
              <Link href="/afspraak" className="text-slate-300 hover:text-white text-sm">
                Afspraak maken
              </Link>
              <Link href="/contact" className="text-slate-300 hover:text-white text-sm">
                Contact
              </Link>
            </div>
          </div>
        </div>
        <div className="border-t border-slate-700 mt-8 pt-8 text-center text-slate-400 text-sm">
          © {new Date().getFullYear()} Goede Acupunctuur. Alle rechten voorbehouden.
        </div>
      </div>
    </footer>
  );
}
