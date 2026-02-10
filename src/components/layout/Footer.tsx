import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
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
import { LanguageSwitcher } from "@/i18n/LanguageSwitcher";
import { useConfiguracoes } from "@/hooks/useConfiguracoes";

// Footer links structure with translation keys
const getFooterLinks = (t: (key: string) => string) => ({
  paroquia: [
    { title: t("navigation.history"), href: "/paroquia/historia" },
    { title: t("navigation.temples"), href: "/paroquia/templos" },
    { title: t("navigation.pastor"), href: "/paroquia/paroco" },
    { title: t("navigation.brotherhood"), href: "/paroquia/irmandade" },
  ],
  liturgia: [
    { title: t("navigation.massSchedules"), href: "/liturgia/horarios" },
    { title: t("navigation.dailyLiturgy"), href: "/liturgia/diaria" },
    { title: t("navigation.homilies"), href: "/homilias" },
    { title: t("navigation.processions"), href: "/liturgia/procissoes" },
  ],
  sacramentos: [
    { title: t("navigation.baptism"), href: "/sacramentos/batismo" },
    { title: t("navigation.marriage"), href: "/sacramentos/casamento" },
    { title: t("navigation.catechesis"), href: "/catequese" },
    { title: t("navigation.otherSacraments"), href: "/sacramentos/outros" },
  ],
  comunidade: [
    { title: t("navigation.events"), href: "/comunidade/eventos" },
    { title: t("navigation.groups"), href: "/comunidade/grupos" },
    { title: t("navigation.socialCenter"), href: "/comunidade/centro-social" },
    { title: t("navigation.communityGallery"), href: "/comunidade/galeria" },
  ],
});

export function Footer() {
  const { t } = useTranslation();
  const currentYear = new Date().getFullYear();
  const footerLinks = getFooterLinks(t);
  const { data: config } = useConfiguracoes([
    "paroquia_telefone", "paroquia_morada", "paroquia_morada_linha2",
    "paroquia_contacto", "paroquia_horario_secretaria",
  ]);

  const telefone = config?.paroquia_telefone || t("footer.phone");
  const morada = config?.paroquia_morada || t("footer.address");
  const morada2 = config?.paroquia_morada_linha2 || t("footer.postalCode");
  const email = config?.paroquia_contacto || t("footer.email");
  const horario = config?.paroquia_horario_secretaria || t("footer.officeSchedule");

  return (
    <footer className="bg-footer text-footer-foreground">
      {/* Main Footer */}
      <div className="heritage-container py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 lg:gap-12">
          {/* Brand & Contact */}
          <div className="lg:col-span-2">
            <Link to="/" className="flex items-center gap-3 mb-6">
              {/* Brand logo - decorative, uses brand gold */}
              <div className="flex items-center justify-center w-12 h-12 rounded-full bg-brand text-accent-foreground">
                <Church className="w-6 h-6" />
              </div>
              <div className="flex flex-col">
                <span className="font-serif font-semibold text-xl text-footer-foreground">
                  {t("brand.name")}
                </span>
                <span className="text-sm text-footer-foreground/70">
                  {t("brand.tagline")}
                </span>
              </div>
            </Link>
            
            <p className="text-footer-foreground/80 mb-6 max-w-md">
              {t("footer.servingSince")} {t("footer.unescoHeritage")}
            </p>

            <div className="space-y-3 text-sm">
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 mt-0.5 text-accent shrink-0" />
                <div>
                  <p>{morada}</p>
                  <p>{morada2}</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-accent shrink-0" />
                <a href={`tel:${telefone.replace(/\s/g, "")}`} className="hover:text-accent transition-colors">
                  {telefone}
                </a>
              </div>
              <div className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-accent shrink-0" />
                <a href={`mailto:${email}`} className="hover:text-accent transition-colors">
                  {email}
                </a>
              </div>
              <div className="flex items-start gap-3">
                <Clock className="w-5 h-5 mt-0.5 text-accent shrink-0" />
                <div>
                  <p className="font-medium">{t("footer.officeHours")}</p>
                  {horario.split("|").map((line, i) => (
                    <p key={i} className="text-footer-foreground/70">{line.trim()}</p>
                  ))}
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
                aria-label={t("footer.socialFacebook")}
              >
                <Facebook className="w-5 h-5" />
              </a>
              <a
                href="https://www.instagram.com/paroquiademafra"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center w-10 h-10 rounded-full bg-footer-foreground/10 hover:bg-accent hover:text-accent-foreground transition-colors"
                aria-label={t("footer.socialInstagram")}
              >
                <Instagram className="w-5 h-5" />
              </a>
              <LanguageSwitcher variant="icon" className="text-footer-foreground hover:bg-footer-foreground/10" />
            </div>
          </div>

          {/* Links - A Paróquia */}
          <div>
            <h4 className="font-serif font-semibold text-lg mb-4 text-accent">
              {t("navigation.parish")}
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
              {t("navigation.liturgy")}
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
              {t("navigation.sacraments")}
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
              {t("navigation.community")}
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
              <p>{t("footer.copyright", { year: currentYear })}</p>
              <span className="hidden md:inline">•</span>
              <p>{t("footer.diocese")}</p>
            </div>
            <div className="flex items-center gap-4">
              <Link to="/privacidade" className="hover:text-accent transition-colors">
                {t("footer.privacy")}
              </Link>
              <a
                href="https://www.patriarcado-lisboa.pt"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1 hover:text-accent transition-colors"
              >
                {t("footer.patriarchate")}
                <ExternalLink className="w-3 h-3" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
