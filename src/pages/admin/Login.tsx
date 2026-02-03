import { useState } from "react";
import { useNavigate, useLocation, Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { useAuth } from "@/contexts/AuthContext";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Church, Loader2, Mail, Lock, AlertCircle, CheckCircle2 } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

export default function Login() {
  const { t } = useTranslation("auth");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  
  // Reset password state
  const [resetEmail, setResetEmail] = useState("");
  const [resetLoading, setResetLoading] = useState(false);
  const [resetSuccess, setResetSuccess] = useState(false);
  const [resetError, setResetError] = useState<string | null>(null);
  const [resetDialogOpen, setResetDialogOpen] = useState(false);

  const { signIn, resetPassword } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const from = (location.state as { from?: string })?.from || "/admin";

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setIsLoading(true);

    const { error } = await signIn(email, password);

    if (error) {
      setIsLoading(false);
      // Translate common errors
      if (error.message.includes("Invalid login credentials")) {
        setError(t("errors.invalidCredentials"));
      } else if (error.message.includes("Email not confirmed")) {
        setError(t("errors.emailNotConfirmed"));
      } else if (error.message.includes("Too many requests")) {
        setError(t("errors.tooManyRequests"));
      } else {
        setError(t("errors.unknownError"));
      }
      return;
    }

    navigate(from, { replace: true });
  };

  const handleResetPassword = async (e: React.FormEvent) => {
    e.preventDefault();
    setResetError(null);
    setResetSuccess(false);
    setResetLoading(true);

    const { error } = await resetPassword(resetEmail);

    setResetLoading(false);

    if (error) {
      setResetError(t("resetPassword.errorMessage"));
      return;
    }

    setResetSuccess(true);
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-b from-background to-secondary/30 p-4">
      <div className="w-full max-w-md">
        {/* Logo */}
        <div className="mb-8 text-center">
          <div className="inline-flex items-center justify-center rounded-full bg-primary p-3">
            <Church className="h-8 w-8 text-primary-foreground" />
          </div>
          <h1 className="mt-4 font-serif text-2xl font-semibold text-foreground">
            {t("login.parishName", { ns: "common" })}
          </h1>
          <p className="mt-1 text-sm text-muted-foreground">
            {t("login.adminPanel")}
          </p>
        </div>

        {/* Login Card */}
        <Card className="border-border/50 shadow-heritage">
          <CardHeader className="space-y-1 text-center">
            <CardTitle className="font-serif text-xl">{t("login.title")}</CardTitle>
            <CardDescription>
              {t("login.subtitle")}
            </CardDescription>
          </CardHeader>

          <form onSubmit={handleSubmit}>
            <CardContent className="space-y-4">
              {error && (
                <Alert variant="destructive">
                  <AlertCircle className="h-4 w-4" />
                  <AlertDescription>{error}</AlertDescription>
                </Alert>
              )}

              <div className="space-y-2">
                <Label htmlFor="email">{t("login.emailLabel")}</Label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                  <Input
                    id="email"
                    type="email"
                    placeholder={t("login.emailPlaceholder")}
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="pl-10"
                    required
                    autoComplete="email"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="password">{t("login.passwordLabel")}</Label>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                  <Input
                    id="password"
                    type="password"
                    placeholder={t("login.passwordPlaceholder")}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="pl-10"
                    required
                    autoComplete="current-password"
                  />
                </div>
              </div>
            </CardContent>

            <CardFooter className="flex flex-col gap-4">
              <Button
                type="submit"
                className="w-full"
                disabled={isLoading}
              >
                {isLoading ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    {t("login.submitting")}
                  </>
                ) : (
                  t("login.submitButton")
                )}
              </Button>

              <Dialog open={resetDialogOpen} onOpenChange={setResetDialogOpen}>
                <DialogTrigger asChild>
                  <Button
                    type="button"
                    variant="link"
                    className="text-sm text-muted-foreground"
                  >
                    {t("login.forgotPassword")}
                  </Button>
                </DialogTrigger>
                <DialogContent>
                  <DialogHeader>
                    <DialogTitle>{t("resetPassword.title")}</DialogTitle>
                    <DialogDescription>
                      {t("resetPassword.subtitle")}
                    </DialogDescription>
                  </DialogHeader>

                  <form onSubmit={handleResetPassword}>
                    <div className="space-y-4 py-4">
                      {resetError && (
                        <Alert variant="destructive">
                          <AlertCircle className="h-4 w-4" />
                          <AlertDescription>{resetError}</AlertDescription>
                        </Alert>
                      )}

                      {resetSuccess && (
                        <Alert className="border-green-200 bg-green-50 text-green-800">
                          <CheckCircle2 className="h-4 w-4 text-green-600" />
                          <AlertDescription>
                            {t("resetPassword.successMessage")}
                          </AlertDescription>
                        </Alert>
                      )}

                      <div className="space-y-2">
                        <Label htmlFor="reset-email">{t("login.emailLabel")}</Label>
                        <Input
                          id="reset-email"
                          type="email"
                          placeholder={t("login.emailPlaceholder")}
                          value={resetEmail}
                          onChange={(e) => setResetEmail(e.target.value)}
                          required
                        />
                      </div>
                    </div>

                    <DialogFooter>
                      <Button
                        type="button"
                        variant="outline"
                        onClick={() => setResetDialogOpen(false)}
                      >
                        {t("buttons.cancel", { ns: "common" })}
                      </Button>
                      <Button type="submit" disabled={resetLoading || resetSuccess}>
                        {resetLoading ? (
                          <>
                            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                            {t("resetPassword.submitting")}
                          </>
                        ) : (
                          t("resetPassword.submitButton")
                        )}
                      </Button>
                    </DialogFooter>
                  </form>
                </DialogContent>
              </Dialog>
            </CardFooter>
          </form>
        </Card>

        {/* Back to site link */}
        <p className="mt-6 text-center text-sm text-muted-foreground">
          <Link to="/" className="hover:text-foreground hover:underline">
            ← {t("resetPassword.backToLogin")}
          </Link>
        </p>
      </div>
    </div>
  );
}
