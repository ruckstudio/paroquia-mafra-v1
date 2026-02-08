import { useTranslation } from "react-i18next";
import { Globe } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { supportedLanguages, languageNames, type SupportedLanguage } from "./index";
import { useAuth } from "@/contexts/AuthContext";

interface LanguageSwitcherProps {
  variant?: "icon" | "full";
  className?: string;
}

export function LanguageSwitcher({ variant = "icon", className }: LanguageSwitcherProps) {
  const { i18n, t } = useTranslation();
  const { user, updatePreferredLanguage } = useAuth();

  const currentLanguage = (i18n.language as SupportedLanguage) || "pt-PT";

  const changeLanguage = async (lng: SupportedLanguage) => {
    // Always update i18n and localStorage immediately for instant feedback
    i18n.changeLanguage(lng);
    localStorage.setItem("preferred-language", lng);

    // If user is authenticated, persist to database
    if (user) {
      await updatePreferredLanguage(lng);
    }
  };

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button
          variant="ghost"
          size={variant === "icon" ? "icon" : "sm"}
          className={className}
          aria-label={t("accessibility.toggleLanguage")}
        >
          <Globe className="h-4 w-4" />
          {variant === "full" && (
            <span className="ml-2">{languageNames[currentLanguage]}</span>
          )}
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end">
        {supportedLanguages.map((lng) => (
          <DropdownMenuItem
            key={lng}
            onClick={() => changeLanguage(lng)}
            className={currentLanguage === lng ? "bg-secondary" : ""}
          >
            {languageNames[lng]}
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
