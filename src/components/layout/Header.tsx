import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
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

const navigationItems = [
  {
    title: "A Paróquia",
    href: "/paroquia",
    children: [
      { title: "História", href: "/paroquia/historia", description: "Mais de 700 anos de fé" },
      { title: "Padre Lourenço Lino", href: "/paroquia/paroco", description: "O nosso pároco" },
      { title: "Nossos Templos", href: "/paroquia/templos", description: "8 templos da paróquia" },
      { title: "Real Irmandade", href: "/paroquia/irmandade", description: "Santíssimo Sacramento" },
    ],
  },
  {
    title: "Vida Litúrgica",
    href: "/liturgia",
    children: [
      { title: "Horários de Missas", href: "/liturgia/horarios", description: "Celebrações eucarísticas" },
      { title: "Liturgia do Dia", href: "/liturgia/diaria", description: "Leituras e evangelho" },
      { title: "Procissões", href: "/liturgia/procissoes", description: "Tradições e festas" },
      { title: "Arquivo de Homilias", href: "/homilias", description: "Ouvir e refletir" },
    ],
  },
  {
    title: "Sacramentos",
    href: "/sacramentos",
    children: [
      { title: "Batismo", href: "/sacramentos/batismo", description: "Porta da vida cristã" },
      { title: "Casamento", href: "/sacramentos/casamento", description: "Sacramento do amor" },
      { title: "Outros Sacramentos", href: "/sacramentos/outros", description: "Crisma, Confissão, Unção" },
    ],
  },
  {
    title: "Catequese",
    href: "/catequese",
  },
  {
    title: "Comunidade",
    href: "/comunidade",
    children: [
      { title: "Eventos", href: "/comunidade/eventos", description: "Calendário paroquial" },
      { title: "Grupos", href: "/comunidade/grupos", description: "Movimentos e pastorais" },
      { title: "Centro Social", href: "/comunidade/centro-social", description: "Ação social paroquial" },
      { title: "Galeria", href: "/comunidade/galeria", description: "Fotos e memórias" },
    ],
  },
  {
    title: "Contacto",
    href: "/contacto",
  },
];

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [expandedItem, setExpandedItem] = useState<string | null>(null);
  const location = useLocation();

  const isActive = (href: string) => location.pathname.startsWith(href);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-header-border bg-header/95 backdrop-blur supports-[backdrop-filter]:bg-header/80">
      <div className="heritage-container">
        {/* Top bar with contact info */}
        <div className="hidden md:flex items-center justify-between py-2 text-sm text-muted-foreground border-b border-header-border">
          <div className="flex items-center gap-4">
            <span>📍 Terreiro D. João V, 2640-492 Mafra</span>
            <span>📞 261 816 170</span>
          </div>
          <div className="flex items-center gap-4">
            <span>Secretaria: Seg-Sex 9h30-12h30, 14h30-18h</span>
          </div>
        </div>

        {/* Main navigation */}
        <nav className="flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-3 group">
            <div className="flex items-center justify-center w-10 h-10 md:w-12 md:h-12 rounded-full bg-primary text-primary-foreground">
              <Church className="w-5 h-5 md:w-6 md:h-6" />
            </div>
            <div className="flex flex-col">
              <span className="font-serif font-semibold text-lg md:text-xl text-foreground leading-tight">
                Paróquia de Mafra
              </span>
              <span className="text-xs text-muted-foreground hidden sm:block">
                Santo André • Diocese de Lisboa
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

          {/* CTA Button */}
          <div className="hidden md:flex items-center gap-4">
            <Button asChild variant="default" className="bg-accent text-accent-foreground hover:bg-heritage-gold-dark">
              <Link to="/liturgia/horarios">
                <Cross className="w-4 h-4 mr-2" />
                Horários de Missas
              </Link>
            </Button>
          </div>

          {/* Mobile menu button */}
          <Button
            variant="ghost"
            size="icon"
            className="lg:hidden"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label={mobileMenuOpen ? "Fechar menu" : "Abrir menu"}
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
              
              <div className="pt-4">
                <Button asChild className="w-full bg-accent text-accent-foreground hover:bg-heritage-gold-dark">
                  <Link to="/liturgia/horarios" onClick={() => setMobileMenuOpen(false)}>
                    <Cross className="w-4 h-4 mr-2" />
                    Horários de Missas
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
