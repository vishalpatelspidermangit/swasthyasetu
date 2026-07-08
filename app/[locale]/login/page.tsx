import { getTranslations } from "next-intl/server";
import { LoginForm } from "./login-form";

export default async function LoginPage() {
  const t = await getTranslations("Login");

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-background via-background to-muted p-4 relative overflow-hidden">
      {/* Decorative background blur */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/10 rounded-full blur-3xl opacity-50 pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-secondary/10 rounded-full blur-3xl opacity-50 pointer-events-none" />
      
      <div className="w-full max-w-md z-10 animate-in fade-in slide-in-from-bottom-4 duration-500">
        <div className="mb-8 text-center space-y-2">
          <h1 className="text-4xl font-extrabold tracking-tight text-foreground">
            SwasthyaSetu
          </h1>
          <p className="text-muted-foreground text-lg">
            {t("subtitle")}
          </p>
        </div>
        
        <LoginForm />
        
        <p className="mt-8 text-center text-sm font-medium text-muted-foreground">
          SwasthyaSetu Health Platform &copy; 2026
        </p>
      </div>
    </div>
  );
}
