import { Link } from "react-router-dom";
import { 
  Church, 
  MapPin, 
  Phone, 
  Mail, 
  Clock, 
  Facebook, 
  Instagram,
  ExternalLink 
} from "lucide-react";

const footerLinks = {
  paroquia: [
    { title: "História", href: "/paroquia/historia" },
    { title: "Nossos Templos", href: "/paroquia/templos" },
    { title: "Padre Pároco", href: "/paroquia/paroco" },
    { title: "Real Irmandade", href: "/paroquia/irmandade" },
  ],
  liturgia: [
    { title: "Horários de Missas", href: "/liturgia/horarios" },
    { title: "Liturgia do Dia", href: "/liturgia/diaria" },
    { title: "Arquivo de Homilias", href: "/homilias" },
    { title: "Procissões", href: "/liturgia/procissoes" },
  ],
  sacramentos: [
    { title: "Batismo", href: "/sacramentos/batismo" },
    { title: "Casamento", href: "/sacramentos/casamento" },
    { title: "Catequese", href: "/catequese" },
    { title: "Outros Sacramentos", href: "/sacramentos/outros" },
  ],
  comunidade: [
    { title: "Eventos", href: "/comunidade/eventos" },
    { title: "Grupos Paroquiais", href: "/comunidade/grupos" },
    { title: "Centro Social", href: "/comunidade/centro-social" },
    { title: "Galeria de Fotos", href: "/comunidade/galeria" },
  ],
};

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-footer text-footer-foreground">
      {/* Main Footer */}
      <div className="heritage-container py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 lg:gap-12">
          {/* Brand & Contact */}
          <div className="lg:col-span-2">
            <Link to="/" className="flex items-center gap-3 mb-6">
              <div className="flex items-center justify-center w-12 h-12 rounded-full bg-accent text-accent-foreground">
                <Church className="w-6 h-6" />
              </div>
              <div className="flex flex-col">
                <span className="font-serif font-semibold text-xl text-footer-foreground">
                  Paróquia de Mafra
                </span>
                <span className="text-sm text-footer-foreground/70">
                  Santo André • Diocese de Lisboa
                </span>
              </div>
            </Link>
            
            <p className="text-footer-foreground/80 mb-6 max-w-md">
              Servindo a comunidade de Mafra há mais de 700 anos. 
              Património Mundial da UNESCO desde 2019.
            </p>

            <div className="space-y-3 text-sm">
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 mt-0.5 text-accent shrink-0" />
                <div>
                  <p>Terreiro D. João V</p>
                  <p>2640-492 Mafra, Portugal</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-accent shrink-0" />
                <a href="tel:+351261816170" className="hover:text-accent transition-colors">
                  (+351) 261 816 170
                </a>
              </div>
              <div className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-accent shrink-0" />
                <a href="mailto:paroquia.mafra@patriarcado-lisboa.pt" className="hover:text-accent transition-colors">
                  paroquia.mafra@patriarcado-lisboa.pt
                </a>
              </div>
              <div className="flex items-start gap-3">
                <Clock className="w-5 h-5 mt-0.5 text-accent shrink-0" />
                <div>
                  <p className="font-medium">Secretaria Paroquial</p>
                  <p className="text-footer-foreground/70">Seg-Sex: 9h30-12h30, 14h30-18h</p>
                </div>
              </div>
            </div>

            {/* Social Links */}
            <div className="flex items-center gap-4 mt-6">
              <a
                href="https://www.facebook.com/paroquiamafra"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center w-10 h-10 rounded-full bg-footer-foreground/10 hover:bg-accent hover:text-accent-foreground transition-colors"
                aria-label="Facebook da Paróquia"
              >
                <Facebook className="w-5 h-5" />
              </a>
              <a
                href="https://www.instagram.com/paroquiademafra"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center w-10 h-10 rounded-full bg-footer-foreground/10 hover:bg-accent hover:text-accent-foreground transition-colors"
                aria-label="Instagram da Paróquia"
              >
                <Instagram className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Links - A Paróquia */}
          <div>
            <h4 className="font-serif font-semibold text-lg mb-4 text-accent">
              A Paróquia
            </h4>
            <ul className="space-y-2">
              {footerLinks.paroquia.map((link) => (
                <li key={link.href}>
                  <Link
                    to={link.href}
                    className="text-footer-foreground/80 hover:text-accent transition-colors"
                  >
                    {link.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Links - Vida Litúrgica */}
          <div>
            <h4 className="font-serif font-semibold text-lg mb-4 text-accent">
              Vida Litúrgica
            </h4>
            <ul className="space-y-2">
              {footerLinks.liturgia.map((link) => (
                <li key={link.href}>
                  <Link
                    to={link.href}
                    className="text-footer-foreground/80 hover:text-accent transition-colors"
                  >
                    {link.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Links - Sacramentos & Comunidade */}
          <div>
            <h4 className="font-serif font-semibold text-lg mb-4 text-accent">
              Sacramentos
            </h4>
            <ul className="space-y-2 mb-6">
              {footerLinks.sacramentos.map((link) => (
                <li key={link.href}>
                  <Link
                    to={link.href}
                    className="text-footer-foreground/80 hover:text-accent transition-colors"
                  >
                    {link.title}
                  </Link>
                </li>
              ))}
            </ul>
            
            <h4 className="font-serif font-semibold text-lg mb-4 text-accent">
              Comunidade
            </h4>
            <ul className="space-y-2">
              {footerLinks.comunidade.slice(0, 2).map((link) => (
                <li key={link.href}>
                  <Link
                    to={link.href}
                    className="text-footer-foreground/80 hover:text-accent transition-colors"
                  >
                    {link.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-footer-foreground/10">
        <div className="heritage-container py-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-footer-foreground/60">
            <div className="flex flex-col md:flex-row items-center gap-2 md:gap-4">
              <p>© {currentYear} Paróquia de Santo André de Mafra</p>
              <span className="hidden md:inline">•</span>
              <p>Diocese de Lisboa • Patriarcado</p>
            </div>
            <div className="flex items-center gap-4">
              <Link to="/privacidade" className="hover:text-accent transition-colors">
                Privacidade
              </Link>
              <a
                href="https://www.patriarcado-lisboa.pt"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1 hover:text-accent transition-colors"
              >
                Patriarcado de Lisboa
                <ExternalLink className="w-3 h-3" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
