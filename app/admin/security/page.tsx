"use client";

import { Shield } from "lucide-react";

export default function AdminSecurityPage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-slate-900 dark:text-white mb-2">Security Settings</h1>
        <p className="text-slate-600 dark:text-slate-400">Configure platform security settings</p>
      </div>

      <div className="bg-white dark:bg-slate-900/50 backdrop-blur-xl border border-slate-200 dark:border-slate-800 rounded-2xl p-12 text-center shadow-sm">
        <Shield className="w-16 h-16 text-slate-400 dark:text-slate-600 mx-auto mb-4" />
        <h2 className="text-xl font-semibold text-slate-900 dark:text-white mb-2">Security Settings</h2>
        <p className="text-slate-500 dark:text-slate-400">This page is under construction. Check back soon!</p>
      </div>
    </div>
  );
}
