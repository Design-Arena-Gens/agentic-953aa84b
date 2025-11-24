"use client";

import { useEffect, useState } from "react";

const ANGULAR_SELECTOR = "portfolio-angular-widget";

export function AngularWidget() {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const element = document.querySelector(ANGULAR_SELECTOR);
    if (!element) {
      return;
    }

    const updateReady = () => {
      if (element instanceof HTMLElement && element.getAttribute("ng-version")) {
        setReady(true);
      }
    };

    updateReady();

    const observer = new MutationObserver(updateReady);
    observer.observe(element, {
      attributes: true,
      attributeFilter: ["ng-version"],
    });

    return () => {
      observer.disconnect();
    };
  }, []);

  return (
    <div className="relative rounded-3xl border border-slate-200 bg-white/80 p-6 shadow-sm backdrop-blur-sm dark:border-slate-800 dark:bg-slate-900/80">
      <div className="mb-4 flex items-center justify-between gap-3">
        <div>
          <p className="text-xs uppercase tracking-[0.25em] text-slate-500 dark:text-slate-400">
            Angular POV
          </p>
          <h3 className="text-lg font-semibold text-slate-900 dark:text-slate-100">
            Delivery radar
          </h3>
        </div>
        <span className="inline-flex items-center gap-1 rounded-full bg-emerald-100 px-3 py-1 text-xs font-medium text-emerald-700 dark:bg-emerald-900/40 dark:text-emerald-300">
          Angular
        </span>
      </div>
      <p className="mb-5 text-sm text-slate-600 dark:text-slate-400">
        Runtime Angular component surfaces sprint health signals pulled from my production playbook.
      </p>
      <div className="relative overflow-hidden rounded-2xl border border-slate-200 bg-slate-50 px-4 py-6 text-left text-sm text-slate-700 shadow-inner dark:border-slate-700 dark:bg-slate-950 dark:text-slate-200">
        {/* @ts-expect-error - Angular custom element rendered via runtime bootstrap */}
        <portfolio-angular-widget className="block"></portfolio-angular-widget>
        {!ready && (
          <div className="absolute inset-0 flex items-center justify-center bg-slate-50/80 text-slate-500 dark:bg-slate-950/80 dark:text-slate-400">
            Bootstrapping Angular...
          </div>
        )}
      </div>
    </div>
  );
}
