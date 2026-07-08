"use client";

import { useTranslations } from "next-intl";
import { useActionState } from "react";
import { loginAction } from "@/app/actions/auth";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Loader2, AlertCircle } from "lucide-react";

export function LoginForm() {
  const t = useTranslations("Login");
  const [state, action, isPending] = useActionState(loginAction, undefined);

  return (
    <Card className="shadow-lg hover:shadow-xl transition-shadow duration-300 border-border/50 bg-card/80 backdrop-blur-xl">
      <CardHeader className="space-y-1">
        <CardTitle className="text-2xl font-bold tracking-tight">{t("title")}</CardTitle>
        <CardDescription className="text-base">{t("description")}</CardDescription>
      </CardHeader>
      <CardContent>
        <form action={action} className="space-y-5">
          <div className="space-y-2">
            <Label htmlFor="email" className="text-sm font-semibold">{t("email")}</Label>
            <Input
              id="email"
              name="email"
              type="email"
              placeholder="admin@swasthyasetu.gov"
              required
              className="h-11 bg-background/50 border-input focus-visible:ring-primary"
            />
          </div>
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <Label htmlFor="password" className="text-sm font-semibold">{t("password")}</Label>
              <a href="#" className="text-sm font-medium text-primary hover:underline transition-colors">
                {t("forgotPassword")}
              </a>
            </div>
            <Input
              id="password"
              name="password"
              type="password"
              required
              className="h-11 bg-background/50 border-input focus-visible:ring-primary"
            />
          </div>
          
          {state?.error && (
            <div className="p-3 text-sm font-medium text-destructive bg-destructive/10 rounded-md border border-destructive/20 flex items-center gap-2 animate-in fade-in slide-in-from-top-1">
              <AlertCircle className="w-4 h-4" />
              {state.error}
            </div>
          )}

          <Button type="submit" className="w-full h-11 text-base font-semibold mt-2" disabled={isPending}>
            {isPending && <Loader2 className="mr-2 h-5 w-5 animate-spin" />}
            {t("submit")}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}
