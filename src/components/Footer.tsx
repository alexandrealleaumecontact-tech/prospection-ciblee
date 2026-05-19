import Link from "next/link";

const CALENDLY_URL = "https://calendly.com/richard-prospection";

const links = [
  { label: "Services", href: "/services" },
  { label: "Résultats", href: "/realisations" },
  { label: "À propos", href: "/a-propos" },
  { label: "FAQ", href: "/faq" },
  { label: "Contact", href: "/contact" },
];

export default function Footer() {
  return (
    <footer className="bg-[#0C0707] text-white">
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid md:grid-cols-3 gap-12 mb-12">
          {/* Brand */}
          <div>
            <p className="font-bold text-xl mb-3">
              Prospection <span className="brand-gradient-text">Ciblée</span>
            </p>
            <p className="text-gray-400 text-sm leading-relaxed max-w-xs">
              Centre d'appel B2B 100% francophone. Nous remplissons votre agenda de rendez-vous qualifiés — à votre rythme.
            </p>
          </div>

          {/* Links */}
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-gray-500 mb-5">Navigation</p>
            <ul className="space-y-3">
              {links.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="text-gray-400 hover:text-white text-sm transition-colors">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* CTA */}
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-gray-500 mb-5">Commencer</p>
            <p className="text-gray-400 text-sm mb-4">
              Réservez un appel découverte gratuit de 20 minutes.
            </p>
            <a
              href={CALENDLY_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 brand-gradient text-white text-sm font-semibold px-5 py-2.5 rounded-lg hover:opacity-90 transition-opacity"
            >
              Réserver un appel
            </a>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-gray-500 text-sm">
            © {new Date().getFullYear()} Prospection Ciblée. Tous droits réservés.
          </p>
          <div className="flex gap-6">
            <Link href="/mentions-legales" className="text-gray-500 hover:text-gray-300 text-xs transition-colors">
              Mentions légales
            </Link>
            <Link href="/confidentialite" className="text-gray-500 hover:text-gray-300 text-xs transition-colors">
              Confidentialité
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
