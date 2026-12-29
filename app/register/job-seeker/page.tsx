"use client";

import { useState } from "react";
import Link from "next/link";
import { useAuthStore } from "@/stores/auth-store";
import { AuthBanner } from "@/components/auth/AuthBanner";
import toast from "react-hot-toast";

interface JobSeekerRegisterForm {
  full_name: string;
  email: string;
  password: string;
  confirmPassword: string;
  location: string;
}

const isValidFullName = (name: string): boolean => {
  const trimmed = name.trim();
  if (!trimmed || /\s{2,}/.test(name)) return false;
  const parts = trimmed.split(" ");
  if (parts.length < 2) return false;
  return parts.every((part) => /^[\p{L}][\p{L}'-.]*$/u.test(part) && part.length >= 2);
};

const isValidEmail = (email: string): boolean => {
  const trimmed = email.trim().toLowerCase();
  const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
  if (!emailRegex.test(trimmed)) return false;
  if (trimmed.startsWith(".") || trimmed.startsWith("_") || trimmed.endsWith(".")) return false;
  return true;
};

const getFullNameValidation = (name: string) => {
  const trimmed = name.trim();
  const hasNoDoubleSpaces = !/\s{2,}/.test(name);
  const parts = trimmed ? trimmed.split(" ") : [];
  const hasTwoNames = parts.length >= 2 && Boolean(parts[0]) && Boolean(parts[1]);
  const eachNameMinTwoChars = hasTwoNames && parts.every((part) => part.length >= 2);
  const isValidFormat = isValidFullName(name);

  return {
    hasTwoNames: hasTwoNames && hasNoDoubleSpaces,
    eachNameMinTwoChars,
    hasNoDoubleSpaces,
    isValidFormat,
  };
};

export default function JobSeekerRegisterPage() {
  const { registerJobSeeker, isLoading, error } = useAuthStore();
  const [showSuccess, setShowSuccess] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [focusedField, setFocusedField] = useState<"full_name" | "email" | "password" | "confirmPassword" | null>(null);
  const [passwordValidation, setPasswordValidation] = useState({
    hasUppercase: false,
    hasLowercase: false,
    hasNumber: false,
    hasSymbol: false,
    isValidLength: false,
    passwordsMatch: false,
  });

  const [formData, setFormData] = useState<JobSeekerRegisterForm>({
    full_name: "",
    email: "",
    password: "",
    confirmPassword: "",
    location: "Lagos, Nigeria", // Provide default location as required by Backend API
  });

  const fullNameValidation = getFullNameValidation(formData.full_name);

  const handleInputChange = (field: keyof JobSeekerRegisterForm, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));

    // Real-time password validation
    if (field === "password" || field === "confirmPassword") {
      const password = field === "password" ? value : formData.password;
      const confirmPassword = field === "confirmPassword" ? value : formData.confirmPassword;

      setPasswordValidation({
        hasUppercase: /[A-Z]/.test(password),
        hasLowercase: /[a-z]/.test(password),
        hasNumber: /[0-9]/.test(password),
        hasSymbol: /[^A-Za-z0-9]/.test(password),
        isValidLength: password.length >= 8,
        passwordsMatch: password === confirmPassword && password.length > 0,
      });
    }
  };

  const validateForm = () => {
    if (!formData.full_name.trim()) {
      return "Full name is required";
    }
    if (!isValidFullName(formData.full_name)) {
      return "Full name must have at least 2 names (min 2 characters each) separated by a single space";
    }
    if (!formData.email.trim()) {
      return "Email is required";
    }
    if (!isValidEmail(formData.email)) {
      return "Please enter a valid email address";
    }

    if (!formData.password.trim()) {
      return "Password is required";
    }
    if (formData.password.length < 8) {
      return "Password must be at least 8 characters";
    }
    if (!passwordValidation.hasUppercase) {
      return "Password must contain at least one uppercase letter";
    }
    if (!passwordValidation.hasLowercase) {
      return "Password must contain at least one lowercase letter";
    }
    if (!passwordValidation.hasSymbol) {
      return "Password must contain at least one symbol";
    }
    if (!passwordValidation.hasNumber) {
      return "Password must contain at least one number";
    }
    if (formData.password !== formData.confirmPassword) {
      return "Passwords do not match";
    }
    return null;
  };

  const isStep1Complete = () => {
    return Boolean(
      formData.full_name.trim() &&
      isValidFullName(formData.full_name) &&
      formData.email.trim() &&
      isValidEmail(formData.email) &&
      formData.password.trim() &&
      formData.password.length >= 8 &&
      passwordValidation.hasUppercase &&
      passwordValidation.hasLowercase &&
      passwordValidation.hasSymbol &&
      passwordValidation.hasNumber &&
      formData.confirmPassword.trim() &&
      passwordValidation.passwordsMatch
    );
  };

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    setShowSuccess(false);

    const validationError = validateForm();
    if (validationError) {
      toast.error(validationError);
      return;
    }

    try {
      await registerJobSeeker({
        full_name: formData.full_name.trim(),
        email: formData.email.trim().toLowerCase(),
        password: formData.password,
        location: formData.location.trim(),
      });
      setShowSuccess(true);
    } catch {
      // Store handles error state and triggers toast notification.
    }
  };

  return (
    <div className="min-h-screen bg-white text-slate-900 flex p-4 lg:p-6 gap-6 font-sans">
      {/* Reusable Left Panel - Brand Banner */}
      <AuthBanner />

      {/* Right Panel - Form / Success card */}
      {showSuccess ? (
        <div className="w-full lg:w-[55%] flex flex-col justify-center items-center p-6 sm:p-12 relative animate-fadeIn">
          <div className="w-full max-w-[460px] flex flex-col text-center space-y-6">
            <div className="mx-auto w-16 h-16 rounded-full bg-green-50 flex items-center justify-center p-4 shadow-sm">
              <svg className="h-8 w-8 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
                <path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
            </div>
            <div className="space-y-3">
              <h2 className="text-3xl font-extrabold text-slate-900 tracking-tight">Registration successful!</h2>
              <p className="text-sm font-semibold text-slate-500 leading-relaxed">
                We&apos;ve sent a verification email to <strong className="text-slate-800 font-bold">{formData.email}</strong>.
              </p>
              <p className="text-xs font-semibold text-slate-400 leading-relaxed">
                Click the verification link in the email to activate your account and start your job search.
              </p>
            </div>
            
            <div className="rounded-2xl border border-blue-50 bg-[#2782FF]/[0.02] p-6 text-left">
              <p className="text-sm font-bold text-[#2782FF]">
                Next steps:
              </p>
              <ol className="mt-3 list-decimal list-inside space-y-2 text-xs font-semibold text-slate-600">
                <li>Check your email inbox (including spam folder)</li>
                <li>Click the verification link</li>
                <li>Return here to log in</li>
              </ol>
            </div>

            <div className="pt-4">
              <Link 
                href="/login" 
                className="inline-flex min-w-[170px] items-center justify-center rounded-full bg-[#2782FF] px-8 py-3.5 text-sm font-semibold text-white shadow-md shadow-blue-500/10 hover:bg-[#1a73e8] transition-all active:scale-95"
              >
                Go to login
              </Link>
            </div>
          </div>
        </div>
      ) : (
        <div className="w-full lg:w-[55%] flex flex-col justify-center items-center p-6 sm:p-12 relative">
          <div className="w-full max-w-[460px] flex flex-col">
            {/* Mobile Header Logo */}
            <div className="lg:hidden flex justify-center mb-6">
              <Link href="/" className="text-2xl font-extrabold tracking-tight text-[#2782FF]">
                Rolr
              </Link>
            </div>

            {/* Header block */}
            <div className="mb-10 text-center">
              <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">
                Create Your Job Seeker Account
              </h1>
              <p className="mt-3 text-sm font-semibold text-slate-500 leading-normal">
                Start your journey with AI-powered job matching
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Full Name */}
              <div className="text-left">
                <label className="block text-sm font-bold text-slate-700 mb-2">
                  Full Name
                </label>
                <div className="relative">
                  <input
                    type="text"
                    required
                    value={formData.full_name}
                    onFocus={() => setFocusedField("full_name")}
                    onBlur={() => setFocusedField(null)}
                    onChange={(e) => handleInputChange("full_name", e.target.value)}
                    placeholder="Jetty Connor"
                    className="w-full px-5 py-4 rounded-2xl bg-[#f5f6f8] border border-transparent text-slate-900 placeholder-slate-400 font-semibold focus:outline-none focus:ring-2 focus:ring-[#2782FF] focus:bg-white transition-all text-sm"
                  />

                  {/* Tooltip while typing */}
                  {focusedField === "full_name" && (
                    <div className="pointer-events-none absolute top-[calc(100%+8px)] left-0 z-30 w-full p-4 rounded-2xl bg-slate-900/95 backdrop-blur-md text-white shadow-2xl border border-slate-700/60 select-none">
                      <div className="absolute -top-1.5 left-6 w-3 h-3 bg-slate-900 rotate-45 border-t border-l border-slate-700/60" />
                      <p className="text-xs font-bold text-slate-300 mb-2.5">Full name requirements:</p>
                      <div className="space-y-1.5 text-xs">
                        <div className="flex items-center">
                          <span className={`mr-2 flex h-4 w-4 items-center justify-center rounded-full text-[10px] font-bold transition-colors ${
                            fullNameValidation.hasTwoNames ? 'bg-emerald-500 text-white' : 'bg-slate-700 text-slate-400'
                          }`}>
                            {fullNameValidation.hasTwoNames ? '✓' : '○'}
                          </span>
                          <span className={`transition-colors ${fullNameValidation.hasTwoNames ? 'text-emerald-400 font-semibold' : 'text-slate-300'}`}>
                            At least 2 names separated by a single space
                          </span>
                        </div>
                        <div className="flex items-center">
                          <span className={`mr-2 flex h-4 w-4 items-center justify-center rounded-full text-[10px] font-bold transition-colors ${
                            fullNameValidation.eachNameMinTwoChars ? 'bg-emerald-500 text-white' : 'bg-slate-700 text-slate-400'
                          }`}>
                            {fullNameValidation.eachNameMinTwoChars ? '✓' : '○'}
                          </span>
                          <span className={`transition-colors ${fullNameValidation.eachNameMinTwoChars ? 'text-emerald-400 font-semibold' : 'text-slate-300'}`}>
                            Each name must be at least 2 characters (e.g. John Doe)
                          </span>
                        </div>
                      </div>
                    </div>
                  )}
                </div>

                {focusedField !== "full_name" && formData.full_name && !fullNameValidation.isValidFormat && (
                  <p className="mt-1.5 text-xs font-semibold text-rose-500 text-left">
                    {!fullNameValidation.hasTwoNames
                      ? "Full name must have at least 2 names separated by a single space"
                      : !fullNameValidation.eachNameMinTwoChars
                      ? "Each name must be at least 2 characters (no single letters like 'w s')"
                      : "Please enter a valid full name with single spacing"}
                  </p>
                )}
              </div>

              {/* Email */}
              <div className="text-left">
                <label className="block text-sm font-bold text-slate-700 mb-2">
                  Email
                </label>
                <div className="relative">
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onFocus={() => setFocusedField("email")}
                    onBlur={() => setFocusedField(null)}
                    onChange={(e) => handleInputChange("email", e.target.value)}
                    placeholder="jetty@gmail.com"
                    className="w-full px-5 py-4 rounded-2xl bg-[#f5f6f8] border border-transparent text-slate-900 placeholder-slate-400 font-semibold focus:outline-none focus:ring-2 focus:ring-[#2782FF] focus:bg-white transition-all text-sm"
                  />

                  {/* Tooltip while typing */}
                  {focusedField === "email" && (
                    <div className="pointer-events-none absolute top-[calc(100%+8px)] left-0 z-30 w-full p-4 rounded-2xl bg-slate-900/95 backdrop-blur-md text-white shadow-2xl border border-slate-700/60 select-none">
                      <div className="absolute -top-1.5 left-6 w-3 h-3 bg-slate-900 rotate-45 border-t border-l border-slate-700/60" />
                      <p className="text-xs font-bold text-slate-300 mb-2.5">Email address:</p>
                      <div className="space-y-1.5 text-xs">
                        <div className="flex items-center">
                          <span className={`mr-2 flex h-4 w-4 items-center justify-center rounded-full text-[10px] font-bold transition-colors ${
                            isValidEmail(formData.email) ? 'bg-emerald-500 text-white' : 'bg-slate-700 text-slate-400'
                          }`}>
                            {isValidEmail(formData.email) ? '✓' : '○'}
                          </span>
                          <span className={`transition-colors ${isValidEmail(formData.email) ? 'text-emerald-400 font-semibold' : 'text-slate-300'}`}>
                            Valid email format (e.g. name@domain.com)
                          </span>
                        </div>
                      </div>
                    </div>
                  )}
                </div>

                {focusedField !== "email" && formData.email && !isValidEmail(formData.email) && (
                  <p className="mt-1.5 text-xs font-semibold text-rose-500 text-left">
                    Please enter a valid email address (e.g. name@domain.com)
                  </p>
                )}
              </div>

              {/* Password */}
              <div className="text-left">
                <label className="block text-sm font-bold text-slate-700 mb-2">
                  Password
                </label>
                <div className="relative">
                  <input
                    type={showPassword ? "text" : "password"}
                    required
                    value={formData.password}
                    onFocus={() => setFocusedField("password")}
                    onBlur={() => setFocusedField(null)}
                    onChange={(e) => handleInputChange("password", e.target.value)}
                    placeholder="Jeetty666"
                    className="w-full px-5 py-4 pr-12 rounded-2xl bg-[#f5f6f8] border border-transparent text-slate-900 placeholder-slate-400 font-semibold focus:outline-none focus:ring-2 focus:ring-[#2782FF] focus:bg-white transition-all text-sm"
                  />
                  <button
                    type="button"
                    onMouseDown={(e) => e.preventDefault()}
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 focus:outline-none cursor-pointer"
                  >
                    {showPassword ? (
                      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l3.59 3.59m0 0A9.953 9.953 0 0112 5c4.478 0 8.268 2.943 9.543 7a10.025 10.025 0 01-4.132 5.411m0 0L21 21" />
                      </svg>
                    ) : (
                      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                        <path strokeLinecap="round" strokeLinejoin="round" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                      </svg>
                    )}
                  </button>

                  {/* Tooltip while typing */}
                  {focusedField === "password" && (
                    <div className="pointer-events-none absolute top-[calc(100%+8px)] left-0 z-30 w-full p-4 rounded-2xl bg-slate-900/95 backdrop-blur-md text-white shadow-2xl border border-slate-700/60 select-none">
                      <div className="absolute -top-1.5 left-6 w-3 h-3 bg-slate-900 rotate-45 border-t border-l border-slate-700/60" />
                      <p className="text-xs font-bold text-slate-300 mb-2.5">Password requirements:</p>
                      <div className="space-y-1.5 text-xs">
                        <div className="flex items-center">
                          <span className={`mr-2 flex h-4 w-4 items-center justify-center rounded-full text-[10px] font-bold transition-colors ${
                            passwordValidation.isValidLength ? 'bg-emerald-500 text-white' : 'bg-slate-700 text-slate-400'
                          }`}>
                            {passwordValidation.isValidLength ? '✓' : '○'}
                          </span>
                          <span className={`transition-colors ${passwordValidation.isValidLength ? 'text-emerald-400 font-semibold' : 'text-slate-300'}`}>
                            At least 8 characters
                          </span>
                        </div>
                        <div className="flex items-center">
                          <span className={`mr-2 flex h-4 w-4 items-center justify-center rounded-full text-[10px] font-bold transition-colors ${
                            passwordValidation.hasUppercase ? 'bg-emerald-500 text-white' : 'bg-slate-700 text-slate-400'
                          }`}>
                            {passwordValidation.hasUppercase ? '✓' : '○'}
                          </span>
                          <span className={`transition-colors ${passwordValidation.hasUppercase ? 'text-emerald-400 font-semibold' : 'text-slate-300'}`}>
                            At least one uppercase letter (A-Z)
                          </span>
                        </div>
                        <div className="flex items-center">
                          <span className={`mr-2 flex h-4 w-4 items-center justify-center rounded-full text-[10px] font-bold transition-colors ${
                            passwordValidation.hasLowercase ? 'bg-emerald-500 text-white' : 'bg-slate-700 text-slate-400'
                          }`}>
                            {passwordValidation.hasLowercase ? '✓' : '○'}
                          </span>
                          <span className={`transition-colors ${passwordValidation.hasLowercase ? 'text-emerald-400 font-semibold' : 'text-slate-300'}`}>
                            At least one lowercase letter (a-z)
                          </span>
                        </div>
                        <div className="flex items-center">
                          <span className={`mr-2 flex h-4 w-4 items-center justify-center rounded-full text-[10px] font-bold transition-colors ${
                            passwordValidation.hasNumber ? 'bg-emerald-500 text-white' : 'bg-slate-700 text-slate-400'
                          }`}>
                            {passwordValidation.hasNumber ? '✓' : '○'}
                          </span>
                          <span className={`transition-colors ${passwordValidation.hasNumber ? 'text-emerald-400 font-semibold' : 'text-slate-300'}`}>
                            At least one number (0-9)
                          </span>
                        </div>
                        <div className="flex items-center">
                          <span className={`mr-2 flex h-4 w-4 items-center justify-center rounded-full text-[10px] font-bold transition-colors ${
                            passwordValidation.hasSymbol ? 'bg-emerald-500 text-white' : 'bg-slate-700 text-slate-400'
                          }`}>
                            {passwordValidation.hasSymbol ? '✓' : '○'}
                          </span>
                          <span className={`transition-colors ${passwordValidation.hasSymbol ? 'text-emerald-400 font-semibold' : 'text-slate-300'}`}>
                            At least one symbol (e.g. !@#$%^&*)
                          </span>
                        </div>
                      </div>
                    </div>
                  )}
                </div>

                {focusedField !== "password" && formData.password && (
                  !passwordValidation.isValidLength ||
                  !passwordValidation.hasUppercase ||
                  !passwordValidation.hasLowercase ||
                  !passwordValidation.hasNumber ||
                  !passwordValidation.hasSymbol
                ) && (
                  <p className="mt-1.5 text-xs font-semibold text-rose-500 text-left">
                    Password must be 8+ chars with uppercase, lowercase, number, and symbol
                  </p>
                )}
              </div>

              {/* Confirm Password */}
              <div className="text-left">
                <label className="block text-sm font-bold text-slate-700 mb-2">
                  Confirm Password
                </label>
                <div className="relative">
                  <input
                    type={showConfirmPassword ? "text" : "password"}
                    required
                    value={formData.confirmPassword}
                    onFocus={() => setFocusedField("confirmPassword")}
                    onBlur={() => setFocusedField(null)}
                    onChange={(e) => handleInputChange("confirmPassword", e.target.value)}
                    placeholder="Jeetty666"
                    className="w-full px-5 py-4 pr-12 rounded-2xl bg-[#f5f6f8] border border-transparent text-slate-900 placeholder-slate-400 font-semibold focus:outline-none focus:ring-2 focus:ring-[#2782FF] focus:bg-white transition-all text-sm"
                  />
                  <button
                    type="button"
                    onMouseDown={(e) => e.preventDefault()}
                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 focus:outline-none cursor-pointer"
                  >
                    {showConfirmPassword ? (
                      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l3.59 3.59m0 0A9.953 9.953 0 0112 5c4.478 0 8.268 2.943 9.543 7a10.025 10.025 0 01-4.132 5.411m0 0L21 21" />
                      </svg>
                    ) : (
                      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                        <path strokeLinecap="round" strokeLinejoin="round" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                      </svg>
                    )}
                  </button>

                  {/* Tooltip while typing */}
                  {focusedField === "confirmPassword" && (
                    <div className="pointer-events-none absolute top-[calc(100%+8px)] left-0 z-30 w-full p-4 rounded-2xl bg-slate-900/95 backdrop-blur-md text-white shadow-2xl border border-slate-700/60 select-none">
                      <div className="absolute -top-1.5 left-6 w-3 h-3 bg-slate-900 rotate-45 border-t border-l border-slate-700/60" />
                      <p className="text-xs font-bold text-slate-300 mb-2.5">Password confirmation:</p>
                      <div className="space-y-1.5 text-xs">
                        <div className="flex items-center">
                          <span className={`mr-2 flex h-4 w-4 items-center justify-center rounded-full text-[10px] font-bold transition-colors ${
                            passwordValidation.passwordsMatch ? 'bg-emerald-500 text-white' : 'bg-slate-700 text-slate-400'
                          }`}>
                            {passwordValidation.passwordsMatch ? '✓' : '○'}
                          </span>
                          <span className={`transition-colors ${passwordValidation.passwordsMatch ? 'text-emerald-400 font-semibold' : 'text-slate-300'}`}>
                            Passwords match
                          </span>
                        </div>
                      </div>
                    </div>
                  )}
                </div>

                {focusedField !== "confirmPassword" && formData.confirmPassword && !passwordValidation.passwordsMatch && (
                  <p className="mt-1.5 text-xs font-semibold text-rose-500 text-left">
                    Password does not match
                  </p>
                )}
              </div>

              {error && (
                <div className="rounded-2xl border border-rose-100 bg-rose-50/50 p-4 text-left">
                  <p className="text-xs font-semibold text-rose-600">{error}</p>
                </div>
              )}

              {/* Submit button */}
              <button
                type="submit"
                disabled={isLoading || !isStep1Complete()}
                className="w-full py-4 mt-2 rounded-full bg-[#2782FF] text-white font-bold text-sm tracking-wide shadow-md shadow-blue-500/10 hover:bg-[#1a73e8] transition-all active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
              >
                {isLoading ? "Creating account..." : "Create Account"}
              </button>
            </form>

            {/* Footer Text */}
            <div className="mt-8 text-center">
              <p className="text-sm font-semibold text-slate-500">
                Already have an account?
                <Link href="/login" className="text-[#2782FF] hover:underline font-bold transition-all ml-1">
                  Login
                </Link>
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
