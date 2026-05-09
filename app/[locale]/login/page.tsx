"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useTranslations, useLocale } from "next-intl";
import { signIn } from "next-auth/react";
import { registerUser } from "@/actions/auth";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";

const loginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(1),
});

const registerSchema = z
  .object({
    name: z.string().min(1),
    email: z.string().email(),
    password: z.string().min(6),
    confirmPassword: z.string(),
  })
  .refine((d) => d.password === d.confirmPassword, {
    message: "Passwords do not match",
    path: ["confirmPassword"],
  });

type LoginForm = z.infer<typeof loginSchema>;
type RegisterForm = z.infer<typeof registerSchema>;

export default function LoginPage() {
  const t = useTranslations("auth");
  const locale = useLocale();
  const router = useRouter();
  const [mode, setMode] = useState<"login" | "register">("login");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const loginForm = useForm<LoginForm>({
    resolver: zodResolver(loginSchema),
  });

  const registerForm = useForm<RegisterForm>({
    resolver: zodResolver(registerSchema),
  });

  const onLogin = async (data: LoginForm) => {
    setLoading(true);
    setError("");
    const result = await signIn("credentials", {
      email: data.email,
      password: data.password,
      redirect: false,
    });
    setLoading(false);
    if (result?.error) {
      setError(t("error"));
    } else {
      router.push(`/${locale}`);
      router.refresh();
    }
  };

  const onRegister = async (data: RegisterForm) => {
    setLoading(true);
    setError("");
    const result = await registerUser({
      name: data.name,
      email: data.email,
      password: data.password,
    });
    if (result.error) {
      setError(t("registerError"));
      setLoading(false);
      return;
    }
    // Auto login
    const signInResult = await signIn("credentials", {
      email: data.email,
      password: data.password,
      redirect: false,
    });
    setLoading(false);
    if (signInResult?.error) {
      setError(t("error"));
    } else {
      router.push(`/${locale}`);
      router.refresh();
    }
  };

  return (
    <div className="container-wide py-24 flex items-center justify-center">
      <div className="w-full max-w-md">
        {mode === "login" ? (
          <>
            <div className="text-center mb-10">
              <h1 className="text-2xl font-extralight tracking-wide">
                {t("loginTitle")}
              </h1>
              <p className="text-sm text-muted-foreground mt-1">
                {t("loginSubtitle")}
              </p>
            </div>

            <form onSubmit={loginForm.handleSubmit(onLogin)} className="space-y-5">
              <div className="space-y-2">
                <Label className="text-xs uppercase tracking-wider">{t("email")}</Label>
                <Input
                  type="email"
                  {...loginForm.register("email")}
                  placeholder="you@example.com"
                />
                {loginForm.formState.errors.email && (
                  <p className="text-xs text-destructive">{t("emailRequired")}</p>
                )}
              </div>
              <div className="space-y-2">
                <Label className="text-xs uppercase tracking-wider">
                  {t("password")}
                </Label>
                <Input
                  type="password"
                  {...loginForm.register("password")}
                />
                {loginForm.formState.errors.password && (
                  <p className="text-xs text-destructive">{t("passwordRequired")}</p>
                )}
              </div>

              {error && (
                <p className="text-sm text-destructive text-center">{error}</p>
              )}

              <Button
                type="submit"
                className="w-full tracking-wider uppercase text-xs h-11"
                disabled={loading}
              >
                {loading ? "..." : t("loginButton")}
              </Button>
            </form>

            <p className="text-center text-sm text-muted-foreground mt-8">
              {t("noAccount")}{" "}
              <button
                onClick={() => {
                  setMode("register");
                  setError("");
                }}
                className="text-foreground underline underline-offset-4"
              >
                {t("switchToRegister")}
              </button>
            </p>
          </>
        ) : (
          <>
            <div className="text-center mb-10">
              <h1 className="text-2xl font-extralight tracking-wide">
                {t("registerTitle")}
              </h1>
              <p className="text-sm text-muted-foreground mt-1">
                {t("registerSubtitle")}
              </p>
            </div>

            <form
              onSubmit={registerForm.handleSubmit(onRegister)}
              className="space-y-5"
            >
              <div className="space-y-2">
                <Label className="text-xs uppercase tracking-wider">{t("name")}</Label>
                <Input {...registerForm.register("name")} />
                {registerForm.formState.errors.name && (
                  <p className="text-xs text-destructive">{t("nameRequired")}</p>
                )}
              </div>
              <div className="space-y-2">
                <Label className="text-xs uppercase tracking-wider">{t("email")}</Label>
                <Input
                  type="email"
                  {...registerForm.register("email")}
                  placeholder="you@example.com"
                />
                {registerForm.formState.errors.email && (
                  <p className="text-xs text-destructive">{t("emailRequired")}</p>
                )}
              </div>
              <div className="space-y-2">
                <Label className="text-xs uppercase tracking-wider">
                  {t("password")}
                </Label>
                <Input type="password" {...registerForm.register("password")} />
                {registerForm.formState.errors.password && (
                  <p className="text-xs text-destructive">{t("passwordMin")}</p>
                )}
              </div>
              <div className="space-y-2">
                <Label className="text-xs uppercase tracking-wider">
                  {t("confirmPassword")}
                </Label>
                <Input
                  type="password"
                  {...registerForm.register("confirmPassword")}
                />
                {registerForm.formState.errors.confirmPassword && (
                  <p className="text-xs text-destructive">{t("passwordMismatch")}</p>
                )}
              </div>

              {error && (
                <p className="text-sm text-destructive text-center">{error}</p>
              )}

              <Button
                type="submit"
                className="w-full tracking-wider uppercase text-xs h-11"
                disabled={loading}
              >
                {loading ? "..." : t("registerButton")}
              </Button>
            </form>

            <p className="text-center text-sm text-muted-foreground mt-8">
              {t("hasAccount")}{" "}
              <button
                onClick={() => {
                  setMode("login");
                  setError("");
                }}
                className="text-foreground underline underline-offset-4"
              >
                {t("switchToLogin")}
              </button>
            </p>
          </>
        )}
      </div>
    </div>
  );
}
