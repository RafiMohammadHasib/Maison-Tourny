"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Lock,
  Mail,
  Eye,
  EyeOff,
  ArrowRight,
  ArrowLeft,
  AlertCircle
} from "lucide-react";
import { useLanguage } from "@/lib/languageContext";

export default function AdminLoginPage() {
  const router = useRouter();
  const { language, setLanguage } = useLanguage();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (typeof window !== "undefined") {
      const savedEmail = localStorage.getItem("mt_saved_browser_email");
      if (savedEmail) {
        setEmail(savedEmail);
        setRememberMe(true);
      }

      if (!sessionStorage.getItem("mc_login_return_url")) {
        if (document.referrer && document.referrer.includes(window.location.host)) {
          try {
            const refUrl = new URL(document.referrer);
            sessionStorage.setItem("mc_login_return_url", refUrl.pathname + refUrl.search + refUrl.hash);
          } catch {}
        }
      }
    }
  }, []);

  const handleClose = (e?: React.MouseEvent) => {
    if (e) e.preventDefault();
    if (typeof window !== "undefined") {
      sessionStorage.removeItem("mc_login_return_url");
      // Always safely navigate back to public website home page
      window.location.href = "/";
      return;
    }
    router.push("/");
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      const res = await fetch("/api/admin/auth", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password, rememberMe })
      });

      const data = await res.json();

      if (res.ok && data.success) {
        if (typeof window !== "undefined") {
          if (rememberMe) {
            localStorage.setItem("mt_saved_browser_email", email.trim());
            localStorage.setItem("mc_admin_logged", "true");
            localStorage.setItem("mc_admin_user", JSON.stringify(data.user));
          } else {
            localStorage.removeItem("mt_saved_browser_email");
            localStorage.removeItem("mc_admin_logged");
            localStorage.removeItem("mc_admin_user");
          }
          sessionStorage.setItem("mc_admin_user", JSON.stringify(data.user));
        }
        const destination = typeof window !== "undefined"
          ? new URLSearchParams(window.location.search).get("redirect") || "/admin/pipeline"
          : "/admin/pipeline";
        window.location.replace(destination);
      } else {
        setError(
          data.message ||
            (language === "fr"
              ? "Identifiants invalides. Vérifiez votre email et mot de passe."
              : "Invalid credentials. Please verify your email and password.")
        );
      }
    } catch {
      setError(
        language === "fr"
          ? "Impossible de joindre le serveur d'authentification."
          : "Unable to reach authentication server."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col lg:flex-row bg-white text-slate-900 font-sans selection:bg-[#58639c] selection:text-white">
      {/* ========================================================== */}
      {/* LEFT PANE: FULL-BLEED MODERN ARCHITECTURAL LOBBY SHOWCASE  */}
      {/* ========================================================== */}
      <div className="relative hidden lg:flex lg:w-[52%] xl:w-[55%] min-h-screen flex-col justify-between p-10 xl:p-14 overflow-hidden bg-[#141726] text-white">
        {/* Full-bleed high-resolution architectural photograph */}
        <Image
          src="/images/tourny/building/login-lobby.jpg"
          alt="Maison Tourny — Hall d'accueil et escalier monumental"
          fill
          sizes="(max-width: 1024px) 100vw, 55vw"
          quality={95}
          className="object-cover object-center"
          priority
        />

        {/* Subtle edge-only architectural scrims keeping the center bright & sharp */}
        <div className="pointer-events-none absolute inset-x-0 top-0 h-44 bg-gradient-to-b from-slate-950/75 via-slate-950/25 to-transparent" />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-80 bg-gradient-to-t from-[#101322]/95 via-[#101322]/65 to-transparent" />

        {/* Top Header in Left Pane */}
        <div className="relative z-10 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-3.5 group">
            <div className="relative w-11 h-11 rounded-xl overflow-hidden shadow-md border border-white/25 shrink-0 group-hover:scale-105 transition-transform">
              <Image
                src="/images/brand/maison-tourny-logo.png"
                alt="Maison Tourny"
                fill
                sizes="44px"
                className="object-cover"
                priority
              />
            </div>
            <div>
              <div className="text-base font-extrabold tracking-tight text-white group-hover:text-[#c7cef0] transition-colors drop-shadow-xs">
                MAISON TOURNY
              </div>
              <p className="text-[10px] uppercase font-semibold tracking-[0.2em] text-white/85 drop-shadow-xs">
                Hôtel Particulier · Bordeaux Tourny
              </p>
            </div>
          </Link>
        </div>

        {/* Bottom Editorial Title & Minimal Footer */}
        <div className="relative z-10 mt-auto space-y-6">
          <div className="max-w-lg">
            <h1 className="text-3xl xl:text-4xl font-extrabold text-white tracking-tight leading-[1.15] drop-shadow-sm">
              {language === "fr"
                ? "Bureaux d'exception & espaces de travail"
                : "Exceptional private offices & workspaces"}
            </h1>
            <p className="mt-2.5 text-sm text-white/85 leading-relaxed font-normal max-w-md">
              {language === "fr"
                ? "Portail de gestion dédié à Maison Tourny — opportunités, visites, espaces et résidents."
                : "Management portal dedicated to Maison Tourny — opportunities, tours, spaces, and residents."}
            </p>
          </div>

          <div className="flex items-center justify-between text-xs text-white/70 pt-4 border-t border-white/15">
            <div suppressHydrationWarning>© {new Date().getFullYear()} MAISON TOURNY · Bordeaux</div>
            <div className="text-[10px] tracking-[0.2em] uppercase font-mono text-white/75">
              BORDEAUX CENTRE · TOURNY
            </div>
          </div>
        </div>
      </div>

      {/* ========================================================== */}
      {/* RIGHT PANE: MINIMAL LUXURY ADMIN PORTAL FORM               */}
      {/* ========================================================== */}
      <div className="flex-1 flex flex-col justify-between p-6 sm:p-10 lg:p-12 xl:p-16 min-h-screen bg-white border-l border-slate-200">
        {/* Top Bar in Right Pane */}
        <div className="flex items-center justify-between">
          <button
            type="button"
            onClick={handleClose}
            className="group flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-slate-500 hover:text-slate-900 transition-colors cursor-pointer"
            title={language === "fr" ? "Retour au site public" : "Return to website"}
          >
            <ArrowLeft className="w-4 h-4 text-slate-400 group-hover:text-slate-900 transition-transform group-hover:-translate-x-0.5" />
            <span>{language === "fr" ? "Retour au site" : "Back to website"}</span>
          </button>

          <div className="flex items-center gap-2.5">
            {/* Bilingual Language Switcher (Segmented Pill) */}
            <div className="flex items-center gap-0.5 p-1 rounded-full bg-slate-100 border border-slate-200 text-xs">
              <button
                type="button"
                onClick={() => setLanguage("fr")}
                className={`px-3 py-1 rounded-full text-[11px] font-bold transition-all cursor-pointer ${
                  language === "fr"
                    ? "bg-white text-slate-900 shadow-2xs"
                    : "text-slate-500 hover:text-slate-900"
                }`}
              >
                FR
              </button>
              <button
                type="button"
                onClick={() => setLanguage("en")}
                className={`px-3 py-1 rounded-full text-[11px] font-bold transition-all cursor-pointer ${
                  language === "en"
                    ? "bg-white text-slate-900 shadow-2xs"
                    : "text-slate-500 hover:text-slate-900"
                }`}
              >
                EN
              </button>
            </div>


          </div>
        </div>

        {/* Center Sign In Container (Matching Reference Image) */}
        <div className="w-full max-w-sm sm:max-w-md mx-auto my-auto py-8">
          {/* Header */}
          <div className="text-center mb-7">
            <div className="inline-flex items-center justify-center mb-3">
              <div className="relative w-12 h-12 rounded-xl overflow-hidden shadow-2xs border border-calve-slate/15">
                <Image
                  src="/images/brand/maison-tourny-logo.png"
                  alt="Maison Tourny"
                  fill
                  sizes="48px"
                  className="object-cover"
                />
              </div>
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
              {language === "fr" ? "Espace Administration" : "Admin Portal"}
            </h2>

            <p className="mt-2 text-xs sm:text-sm text-slate-500">
              {language === "fr"
                ? "Veuillez saisir vos identifiants pour accéder à l'espace de gestion."
                : "Please enter your credentials to access the management workspace."}
            </p>
          </div>

          {/* Error Message if any */}
          {error && (
            <div className="mb-5 p-3.5 rounded-xl bg-rose-50 border border-rose-200 text-rose-800 text-xs flex items-center gap-2.5 animate-in fade-in">
              <AlertCircle className="w-4 h-4 text-rose-600 shrink-0" />
              <span>{error}</span>
            </div>
          )}

          {/* Form */}
          <form onSubmit={handleSubmit} autoComplete={rememberMe ? "on" : "off"} className="space-y-4">
            {/* Email Field with Soft Blue-Grey Tint Background */}
            <div>
              <label htmlFor="admin-email" className="block text-[10px] font-bold uppercase tracking-wider text-slate-600 mb-1.5">
                {language === "fr" ? "ADRESSE EMAIL" : "EMAIL ADDRESS"}
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                  <Mail className="w-4 h-4" />
                </div>
                <input
                  id="admin-email"
                  name="email"
                  type="email"
                  autoComplete={rememberMe ? "username" : "off"}
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="adresse@email.fr"
                  className="w-full pl-10 pr-4 py-3 rounded-xl bg-[#eef0f8] border border-slate-200 text-sm font-medium text-slate-900 focus:bg-white focus:border-[#58639c] focus:ring-2 focus:ring-[#58639c]/10 transition-all placeholder:text-slate-400 shadow-2xs"
                />
              </div>
            </div>

            {/* Password Field with Soft Blue-Grey Tint Background */}
            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label htmlFor="admin-password" className="block text-[10px] font-bold uppercase tracking-wider text-slate-600">
                  {language === "fr" ? "MOT DE PASSE" : "PASSWORD"}
                </label>
                <button
                  type="button"
                  onClick={() =>
                    alert(
                      language === "fr"
                        ? "Veuillez contacter l'administrateur Maison Tourny pour réinitialiser vos identifiants."
                        : "Please contact the Maison Tourny administrator to reset your credentials."
                    )
                  }
                  className="text-[11px] text-slate-500 hover:text-slate-900 transition-colors cursor-pointer"
                >
                  {language === "fr" ? "Mot de passe oublié ?" : "Forgot password?"}
                </button>
              </div>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                  <Lock className="w-4 h-4" />
                </div>
                <input
                  id="admin-password"
                  name="password"
                  type={showPassword ? "text" : "password"}
                  autoComplete={rememberMe ? "current-password" : "new-password"}
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••••••"
                  className="w-full pl-10 pr-11 py-3 rounded-xl bg-[#eef0f8] border border-slate-200 text-sm font-medium text-slate-900 focus:bg-white focus:border-[#58639c] focus:ring-2 focus:ring-[#58639c]/10 transition-all placeholder:text-slate-400 shadow-2xs font-mono"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute inset-y-0 right-0 pr-3.5 flex items-center text-slate-400 hover:text-slate-700 transition-colors cursor-pointer"
                  tabIndex={-1}
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            {/* Remember Me / Save This Browser Checkbox */}
            <div className="flex items-center gap-2 pt-1">
              <input
                type="checkbox"
                id="remember"
                checked={rememberMe}
                onChange={(e) => {
                  const checked = e.target.checked;
                  setRememberMe(checked);
                  if (!checked && typeof window !== "undefined") {
                    localStorage.removeItem("mt_saved_browser_email");
                    localStorage.removeItem("mc_admin_logged");
                    localStorage.removeItem("mc_admin_user");
                  }
                }}
                className="w-4 h-4 rounded border-slate-300 text-[#58639c] focus:ring-[#58639c] cursor-pointer"
              />
              <label htmlFor="remember" className="text-xs text-slate-600 font-medium cursor-pointer select-none">
                {language === "fr"
                  ? "Enregistrer ce navigateur et mémoriser ma session"
                  : "Save this browser & keep session active"}
              </label>
            </div>

            {/* Primary Sign In Button */}
            <div className="pt-2">
              <button
                type="submit"
                disabled={loading}
                className="w-full py-3.5 px-6 rounded-xl bg-[#58639c] hover:bg-[#3e4675] text-white text-xs sm:text-sm font-bold tracking-wide transition-all duration-200 shadow-md hover:shadow-lg hover:-translate-y-0.5 active:translate-y-0 flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
              >
                {loading ? (
                  <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                ) : (
                  <>
                    <span>{language === "fr" ? "Se connecter au tableau de bord" : "Sign in to Dashboard"}</span>
                    <ArrowRight className="w-4 h-4" />
                  </>
                )}
              </button>
            </div>
          </form>

          {/* Security Notice */}
          <div className="mt-8 pt-5 border-t border-slate-100 text-center text-xs text-slate-400">
            <p>
              {language === "fr"
                ? "Accès sécurisé réservé à l'équipe Maison Tourny."
                : "Secure access restricted to Maison Tourny team."}
            </p>
          </div>
        </div>

        {/* Bottom Minimal Watermark */}
        <div className="text-center text-[10px] text-slate-400 uppercase tracking-widest">
          MAISON TOURNY · 30 ALLÉES DE TOURNY, 33000 BORDEAUX
        </div>
      </div>
    </div>
  );
}
