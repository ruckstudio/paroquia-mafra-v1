import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { LucideIcon } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import Breadcrumbs from "@/components/Breadcrumbs";

interface PageHeroProps {
  icon: LucideIcon;
  title: string;
  description: string;
  badge?: string;
  backgroundImage?: string;
}

const PageHero = ({ icon: Icon, title, description, badge, backgroundImage }: PageHeroProps) => {
  const defaultImage = "https://images.unsplash.com/photo-1548625149-fc4a29cf7092?q=80&w=2070&auto=format&fit=crop";
  const containerRef = useRef<HTMLElement>(null);
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"]
  });
  
  // Parallax effect - image moves slower than scroll
  const backgroundY = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
  // Fade out content as user scrolls
  const contentOpacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);
  const contentY = useTransform(scrollYProgress, [0, 0.5], [0, 50]);
  
  return (
    <>
      {/* Breadcrumbs */}
      <Breadcrumbs />
      
      <section 
        ref={containerRef}
        className="relative min-h-[40vh] md:min-h-[50vh] flex items-center justify-center overflow-hidden"
      >
        {/* Background Image with Parallax */}
        <motion.div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat scale-110"
          style={{ 
            backgroundImage: `url(${backgroundImage || defaultImage})`,
            y: backgroundY
          }}
        />
        
        {/* Dark Overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-heritage-stone/90 via-heritage-stone/80 to-heritage-stone/95" />
        
        {/* Subtle Pattern Overlay */}
        <div 
          className="absolute inset-0 opacity-5"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.4'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
          }}
        />

        {/* Content with fade on scroll */}
        <motion.div 
          className="heritage-container text-center relative z-10"
          style={{ opacity: contentOpacity, y: contentY }}
        >
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            {/* Badge */}
            {badge && (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="mb-6"
              >
                <Badge 
                  variant="secondary" 
                  className="bg-accent/20 text-accent border border-accent/30 backdrop-blur-sm px-4 py-1.5 text-sm font-medium"
                >
                  {badge}
                </Badge>
              </motion.div>
            )}

            {/* Decorative lines - uses brand gold */}
            <motion.div 
              className="flex items-center justify-center gap-4 mb-6"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.3 }}
            >
              <div className="h-px w-16 md:w-24 bg-gradient-to-r from-transparent to-brand/60" />
              <div className="w-14 h-14 rounded-full bg-accent/20 backdrop-blur-sm flex items-center justify-center border border-accent/30">
                <Icon className="w-7 h-7 text-accent" />
              </div>
              <div className="h-px w-16 md:w-24 bg-gradient-to-l from-transparent to-brand/60" />
            </motion.div>

            {/* Title */}
            <motion.h1 
              className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 drop-shadow-lg"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
            >
              {title}
            </motion.h1>

            {/* Description */}
            <motion.p 
              className="text-lg md:text-xl text-white/80 max-w-2xl mx-auto leading-relaxed"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.5 }}
            >
              {description}
            </motion.p>
          </motion.div>
        </motion.div>

        {/* Bottom fade */}
        <div className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-background to-transparent" />
      </section>
    </>
  );
};

export default PageHero;
