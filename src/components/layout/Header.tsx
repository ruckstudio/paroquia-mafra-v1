import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, ChevronDown, Church, Cross } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "@/components/ui/navigation-menu";
import { cn } from "@/lib/utils";
import { LanguageSwitcher } from "@/i18n/LanguageSwitcher";

// Navigation structure with translation keys
const getNavigationItems = (t: (key: string) => string) => [
  {
    title: t("navigation.parish"),
    href: "/paroquia",
    children: [
      { title: t("navigation.history"), href: "/paroquia/historia", description: t("navigation.historyDesc") },
      { title: t("navigation.pastor"), href: "/paroquia/paroco", description: t("navigation.pastorDesc") },
      { title: t("navigation.temples"), href: "/paroquia/templos", description: t("navigation.templesDesc") },
      { title: t("navigation.gallery"), href: "/paroquia/galeria", description: t("navigation.galleryDesc") },
      { title: t("navigation.brotherhood"), href: "/paroquia/irmandade", description: t("navigation.brotherhoodDesc") },
    ],
  },
  {
    title: t("navigation.liturgy"),
    href: "/liturgia",
    children: [
      { title: t("navigation.massSchedules"), href: "/liturgia/horarios", description: t("navigation.massSchedulesDesc") },
      { title: t("navigation.dailyLiturgy"), href: "/liturgia/diaria", description: t("navigation.dailyLiturgyDesc") },
      { title: t("navigation.processions"), href: "/liturgia/procissoes", description: t("navigation.processionsDesc") },
      { title: t("navigation.homilies"), href: "/homilias", description: t("navigation.homiliesDesc") },
    ],
  },
  {
    title: t("navigation.sacraments"),
    href: "/sacramentos",
    children: [
      { title: t("navigation.baptism"), href: "/sacramentos/batismo", description: t("navigation.baptismDesc") },
      { title: t("navigation.marriage"), href: "/sacramentos/casamento", description: t("navigation.marriageDesc") },
      { title: t("navigation.otherSacraments"), href: "/sacramentos/outros", description: t("navigation.otherSacramentsDesc") },
    ],
  },
  {
    title: t("navigation.catechesis"),
    href: "/catequese",
  },
  {
    title: t("navigation.community"),
    href: "/comunidade",
    children: [
      { title: t("navigation.events"), href: "/comunidade/eventos", description: t("navigation.eventsDesc") },
      { title: t("navigation.groups"), href: "/comunidade/grupos", description: t("navigation.groupsDesc") },
      { title: t("navigation.socialCenter"), href: "/comunidade/centro-social", description: t("navigation.socialCenterDesc") },
      { title: t("navigation.communityGallery"), href: "/comunidade/galeria", description: t("navigation.communityGalleryDesc") },
    ],
  },
  {
    title: t("navigation.contact"),
    href: "/contacto",
  },
];

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [expandedItem, setExpandedItem] = useState<string | null>(null);
  const location = useLocation();
  const { t } = useTranslation();

  const navigationItems = getNavigationItems(t);
  const isActive = (href: string) => location.pathname.startsWith(href);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-header-border bg-header/95 backdrop-blur supports-[backdrop-filter]:bg-header/80 shadow-sm">
      <div className="heritage-container">
        {/* Main navigation - simplified without top bar */}
        <nav className="flex items-center justify-between h-14 md:h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-3 group">
            <div className="flex items-center justify-center w-11 h-11 md:w-14 md:h-14 rounded-full bg-gradient-to-br from-heritage-stone to-heritage-stone-light text-primary-foreground shadow-md group-hover:shadow-lg transition-shadow">
              <Church className="w-6 h-6 md:w-7 md:h-7" />
            </div>
            <div className="flex flex-col">
              <span className="font-serif font-bold text-lg md:text-xl text-foreground leading-tight tracking-tight">
                {t("brand.name")}
              </span>
              <span className="text-xs text-muted-foreground hidden sm:block font-medium">
                {t("brand.tagline")}
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-1">
            <NavigationMenu>
              <NavigationMenuList>
                {navigationItems.map((item) => (
                  <NavigationMenuItem key={item.title}>
                    {item.children ? (
                      <>
                        <NavigationMenuTrigger
                          className={cn(
                            "bg-transparent hover:bg-secondary",
                            isActive(item.href) && "text-accent font-medium"
                          )}
                        >
                          {item.title}
                        </NavigationMenuTrigger>
                        <NavigationMenuContent>
                          <ul className="grid w-[400px] gap-3 p-4 md:w-[500px] md:grid-cols-2">
                            {item.children.map((child) => (
                              <li key={child.title}>
                                <NavigationMenuLink asChild>
                                  <Link
                                    to={child.href}
                                    className={cn(
                                      "block select-none space-y-1 rounded-md p-3 leading-none no-underline outline-none transition-colors hover:bg-secondary hover:text-accent-foreground focus:bg-secondary focus:text-accent-foreground",
                                      isActive(child.href) && "bg-secondary"
                                    )}
                                  >
                                    <div className="text-sm font-medium leading-none">
                                      {child.title}
                                    </div>
                                    <p className="line-clamp-2 text-sm leading-snug text-muted-foreground">
                                      {child.description}
                                    </p>
                                  </Link>
                                </NavigationMenuLink>
                              </li>
                            ))}
                          </ul>
                        </NavigationMenuContent>
                      </>
                    ) : (
                      <Link
                        to={item.href}
                        className={cn(
                          "group inline-flex h-10 w-max items-center justify-center rounded-md bg-transparent px-4 py-2 text-sm font-medium transition-colors hover:bg-secondary hover:text-accent-foreground focus:bg-secondary focus:text-accent-foreground focus:outline-none",
                          isActive(item.href) && "text-accent font-medium"
                        )}
                      >
                        {item.title}
                      </Link>
                    )}
                  </NavigationMenuItem>
                ))}
              </NavigationMenuList>
            </NavigationMenu>
          </div>

          {/* CTA Button + Language Switcher */}
          <div className="hidden md:flex items-center gap-2">
            <LanguageSwitcher variant="icon" />
            <Button asChild variant="default" className="bg-accent text-accent-foreground hover:bg-heritage-gold-dark shadow-gold hover:scale-[1.02] transition-all duration-200">
              <Link to="/liturgia/horarios">
                <Cross className="w-4 h-4 mr-2" />
                {t("navigation.massSchedules")}
              </Link>
            </Button>
          </div>

          {/* Mobile menu button */}
          <Button
            variant="ghost"
            size="icon"
            className="lg:hidden"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label={mobileMenuOpen ? t("accessibility.closeMenu") : t("accessibility.openMenu")}
          >
            {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </Button>
        </nav>
      </div>

      {/* Mobile Navigation */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2 }}
            className="lg:hidden border-t border-header-border bg-header"
          >
            <div className="heritage-container py-4 space-y-2">
              {navigationItems.map((item) => (
                <div key={item.title} className="border-b border-header-border last:border-0">
                  {item.children ? (
                    <div>
                      <button
                        onClick={() =>
                          setExpandedItem(expandedItem === item.title ? null : item.title)
                        }
                        className="flex items-center justify-between w-full py-3 text-left font-medium"
                      >
                        {item.title}
                        <ChevronDown
                          className={cn(
                            "h-5 w-5 transition-transform",
                            expandedItem === item.title && "rotate-180"
                          )}
                        />
                      </button>
                      <AnimatePresence>
                        {expandedItem === item.title && (
                          <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: "auto" }}
                            exit={{ opacity: 0, height: 0 }}
                            className="pl-4 pb-3 space-y-2"
                          >
                            {item.children.map((child) => (
                              <Link
                                key={child.title}
                                to={child.href}
                                onClick={() => setMobileMenuOpen(false)}
                                className="block py-2 text-muted-foreground hover:text-foreground"
                              >
                                {child.title}
                              </Link>
                            ))}
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  ) : (
                    <Link
                      to={item.href}
                      onClick={() => setMobileMenuOpen(false)}
                      className="block py-3 font-medium"
                    >
                      {item.title}
                    </Link>
                  )}
                </div>
              ))}
              
              {/* Mobile Language Switcher */}
              <div className="flex items-center justify-between py-3 border-b border-header-border">
                <span className="font-medium">{t("accessibility.toggleLanguage")}</span>
                <LanguageSwitcher variant="full" />
              </div>
              
              <div className="pt-4">
                <Button asChild className="w-full bg-accent text-accent-foreground hover:bg-heritage-gold-dark">
                  <Link to="/liturgia/horarios" onClick={() => setMobileMenuOpen(false)}>
                    <Cross className="w-4 h-4 mr-2" />
                    {t("navigation.massSchedules")}
                  </Link>
                </Button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
