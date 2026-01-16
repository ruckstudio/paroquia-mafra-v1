import { useAuth } from "@/contexts/AuthContext";
import type { Database } from "@/integrations/supabase/types";

type AppRole = Database["public"]["Enums"]["app_role"];

export function useUserRole() {
  const { roles, hasRole, isAdmin } = useAuth();

  const canManageContent = () => {
    return hasRole("super_admin") || hasRole("admin") || hasRole("editor");
  };

  const canManageUsers = () => {
    return hasRole("super_admin") || hasRole("admin");
  };

  const canViewOnly = () => {
    return hasRole("viewer") && !canManageContent();
  };

  const getHighestRole = (): AppRole | null => {
    if (hasRole("super_admin")) return "super_admin";
    if (hasRole("admin")) return "admin";
    if (hasRole("editor")) return "editor";
    if (hasRole("viewer")) return "viewer";
    return null;
  };

  return {
    roles,
    hasRole,
    isAdmin,
    canManageContent,
    canManageUsers,
    canViewOnly,
    getHighestRole,
  };
}
