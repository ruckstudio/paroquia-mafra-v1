import { useState, useCallback, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Images, 
  X, 
  ChevronLeft, 
  ChevronRight, 
  ZoomIn,
  MapPin,
  Camera
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import PageHero from "@/components/PageHero";
import { useTranslation } from "react-i18next";

interface GalleryImage {
  id: string;
  src: string;
  titleKey: string;
  locationKey: string;
  categoryKey: string;
  descriptionKey?: string;
}

const galleryImagesData: GalleryImage[] = [
  {
    id: "basilica-1",
    src: "https://images.unsplash.com/photo-1555881400-74d7acaacd8b?w=1200",
    titleKey: "basilica1",
    locationKey: "basilica",
    categoryKey: "basilica",
    descriptionKey: "basilica1"
  },
  {
    id: "basilica-2",
    src: "https://images.unsplash.com/photo-1548625149-fc4a29cf7092?w=1200",
    titleKey: "basilica2",
    locationKey: "basilica",
    categoryKey: "basilica",
    descriptionKey: "basilica2"
  },
  {
    id: "basilica-3",
    src: "https://images.unsplash.com/photo-1438232992991-995b7058bbb3?w=1200",
    titleKey: "basilica3",
    locationKey: "basilica",
    categoryKey: "basilica",
    descriptionKey: "basilica3"
  },
  {
    id: "santo-andre-1",
    src: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=1200",
    titleKey: "santoAndre1",
    locationKey: "mainChurch",
    categoryKey: "mainChurch",
    descriptionKey: "santoAndre1"
  },
  {
    id: "santo-andre-2",
    src: "https://images.unsplash.com/photo-1544928147-79a2dbc1f389?w=1200",
    titleKey: "santoAndre2",
    locationKey: "santoAndre",
    categoryKey: "mainChurch",
    descriptionKey: "santoAndre2"
  },
  {
    id: "capela-1",
    src: "https://images.unsplash.com/photo-1507692049790-de58290a4334?w=1200",
    titleKey: "capela1",
    locationKey: "ruralChapels",
    categoryKey: "chapels",
    descriptionKey: "capela1"
  },
  {
    id: "capela-2",
    src: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1200",
    titleKey: "capela2",
    locationKey: "ruralChapels",
    categoryKey: "chapels",
    descriptionKey: "capela2"
  },
  {
    id: "evento-1",
    src: "https://images.unsplash.com/photo-1519741497674-611481863552?w=1200",
    titleKey: "evento1",
    locationKey: "basilica",
    categoryKey: "celebrations",
    descriptionKey: "evento1"
  },
  {
    id: "evento-2",
    src: "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?w=1200",
    titleKey: "evento2",
    locationKey: "mafra",
    categoryKey: "celebrations",
    descriptionKey: "evento2"
  },
];

const categoryKeys = ["all", "basilica", "mainChurch", "chapels", "celebrations"] as const;

const Galeria = () => {
  const { t } = useTranslation("parish");
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  const filteredImages = selectedCategory === "all" 
    ? galleryImagesData 
    : galleryImagesData.filter(img => img.categoryKey === selectedCategory);

  const openLightbox = (index: number) => {
    setCurrentImageIndex(index);
    setLightboxOpen(true);
  };

  const closeLightbox = () => {
    setLightboxOpen(false);
  };

  const goToPrevious = useCallback(() => {
    setCurrentImageIndex((prev) => 
      prev === 0 ? filteredImages.length - 1 : prev - 1
    );
  }, [filteredImages.length]);

  const goToNext = useCallback(() => {
    setCurrentImageIndex((prev) => 
      prev === filteredImages.length - 1 ? 0 : prev + 1
    );
  }, [filteredImages.length]);

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!lightboxOpen) return;
      
      if (e.key === "Escape") closeLightbox();
      if (e.key === "ArrowLeft") goToPrevious();
      if (e.key === "ArrowRight") goToNext();
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [lightboxOpen, goToPrevious, goToNext]);

  // Prevent body scroll when lightbox is open
  useEffect(() => {
    if (lightboxOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [lightboxOpen]);

  const currentImage = filteredImages[currentImageIndex];

  return (
    <>
      {/* Hero */}
      <PageHero
        icon={Images}
        title={t("gallery.hero.title")}
        description={t("gallery.hero.description")}
        badge={t("gallery.hero.badge")}
        backgroundImage="https://images.unsplash.com/photo-1555881400-74d7acaacd8b?q=80&w=2070&auto=format&fit=crop"
      />

      {/* Category Filter */}
      <section className="py-8 border-b border-border">
        <div className="heritage-container">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex flex-wrap justify-center gap-2"
          >
            {categoryKeys.map((categoryKey) => (
              <Button
                key={categoryKey}
                variant={selectedCategory === categoryKey ? "default" : "outline"}
                size="sm"
                onClick={() => setSelectedCategory(categoryKey)}
                className={
                  selectedCategory === categoryKey 
                    ? "bg-accent text-accent-foreground hover:bg-accent/90" 
                    : "hover:border-accent hover:text-accent"
                }
              >
                {t(`gallery.categories.${categoryKey}`)}
              </Button>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Gallery Grid */}
      <section className="heritage-section">
        <div className="heritage-container">
          <motion.div 
            layout
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            <AnimatePresence mode="popLayout">
              {filteredImages.map((image, index) => (
                <motion.div
                  key={image.id}
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.3, delay: index * 0.05 }}
                  className="group relative aspect-[4/3] rounded-lg overflow-hidden cursor-pointer shadow-md hover:shadow-heritage-lg transition-shadow"
                  onClick={() => openLightbox(index)}
                >
                  <img
                    src={image.src}
                    alt={t(`gallery.imageData.${image.titleKey}.title`)}
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  
                  {/* Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  
                  {/* Content */}
                  <div className="absolute inset-0 flex flex-col justify-end p-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <Badge className="self-start mb-2 bg-accent/90 text-accent-foreground">
                      {t(`gallery.categories.${image.categoryKey}`)}
                    </Badge>
                    <h3 className="font-serif text-lg font-semibold text-white mb-1">
                      {t(`gallery.imageData.${image.titleKey}.title`)}
                    </h3>
                    <div className="flex items-center gap-1.5 text-white/80 text-sm">
                      <MapPin className="w-3.5 h-3.5" />
                      {t(`gallery.locations.${image.locationKey}`)}
                    </div>
                  </div>
                  
                  {/* Zoom Icon */}
                  <div className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <ZoomIn className="w-5 h-5 text-white" />
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>

          {filteredImages.length === 0 && (
            <div className="text-center py-16">
              <Camera className="w-16 h-16 mx-auto text-muted-foreground/50 mb-4" />
              <p className="text-muted-foreground">
                {t("gallery.noImages")}
              </p>
            </div>
          )}
        </div>
      </section>

      {/* Image Count */}
      <section className="py-8 bg-secondary/30 border-t border-border">
        <div className="heritage-container text-center">
          <p className="text-muted-foreground">
            {t("gallery.showing")} <span className="font-semibold text-foreground">{filteredImages.length}</span> {t("gallery.images")}
            {selectedCategory !== "all" && (
              <> {t("gallery.inCategory")} <span className="font-semibold text-foreground">{t(`gallery.categories.${selectedCategory}`)}</span></>
            )}
          </p>
        </div>
      </section>

      {/* Lightbox */}
      <AnimatePresence>
        {lightboxOpen && currentImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/95 flex items-center justify-center"
            onClick={closeLightbox}
          >
            {/* Close Button */}
            <button
              onClick={closeLightbox}
              className="absolute top-4 right-4 z-10 w-12 h-12 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors"
            >
              <X className="w-6 h-6 text-white" />
            </button>

            {/* Navigation - Previous */}
            <button
              onClick={(e) => {
                e.stopPropagation();
                goToPrevious();
              }}
              className="absolute left-4 md:left-8 top-1/2 -translate-y-1/2 z-10 w-12 h-12 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors"
            >
              <ChevronLeft className="w-6 h-6 text-white" />
            </button>

            {/* Navigation - Next */}
            <button
              onClick={(e) => {
                e.stopPropagation();
                goToNext();
              }}
              className="absolute right-4 md:right-8 top-1/2 -translate-y-1/2 z-10 w-12 h-12 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors"
            >
              <ChevronRight className="w-6 h-6 text-white" />
            </button>

            {/* Image Container */}
            <motion.div
              key={currentImage.id}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.2 }}
              className="relative max-w-[90vw] max-h-[80vh] mx-16"
              onClick={(e) => e.stopPropagation()}
            >
              <img
                src={currentImage.src}
                alt={t(`gallery.imageData.${currentImage.titleKey}.title`)}
                className="max-w-full max-h-[70vh] object-contain rounded-lg shadow-2xl"
              />
              
              {/* Image Info */}
              <div className="absolute -bottom-20 left-0 right-0 text-center">
                <h3 className="font-serif text-xl font-semibold text-white mb-1">
                  {t(`gallery.imageData.${currentImage.titleKey}.title`)}
                </h3>
                <div className="flex items-center justify-center gap-2 text-white/70 text-sm">
                  <MapPin className="w-4 h-4" />
                  {t(`gallery.locations.${currentImage.locationKey}`)}
                </div>
                {currentImage.descriptionKey && (
                  <p className="text-white/60 text-sm mt-2 max-w-md mx-auto">
                    {t(`gallery.imageData.${currentImage.descriptionKey}.description`)}
                  </p>
                )}
              </div>
            </motion.div>

            {/* Image Counter */}
            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full">
              <span className="text-white text-sm">
                {currentImageIndex + 1} / {filteredImages.length}
              </span>
            </div>

            {/* Thumbnail Navigation */}
            <div className="absolute bottom-16 left-1/2 -translate-x-1/2 flex gap-2 max-w-[80vw] overflow-x-auto py-2 px-4">
              {filteredImages.map((img, index) => (
                <button
                  key={img.id}
                  onClick={(e) => {
                    e.stopPropagation();
                    setCurrentImageIndex(index);
                  }}
                  className={`w-16 h-12 rounded overflow-hidden flex-shrink-0 transition-all ${
                    index === currentImageIndex 
                      ? "ring-2 ring-accent opacity-100" 
                      : "opacity-50 hover:opacity-75"
                  }`}
                >
                  <img
                    src={img.src}
                    alt={t(`gallery.imageData.${img.titleKey}.title`)}
                    loading="lazy"
                    className="w-full h-full object-cover"
                  />
                </button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Galeria;
