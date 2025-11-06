import type { PropsWithChildren, ReactNode } from 'react';

export function Card({ title, subtitle, children }: PropsWithChildren<{ title: string; subtitle?: ReactNode }>) {
  return (
    <section className="bg-white border border-gray-200 rounded-2xl shadow-sm overflow-hidden">
      <div className="px-5 py-4 bg-gradient-to-r from-gray-50 to-white border-b border-gray-100 flex items-center justify-between">
        <h2 className="text-lg font-semibold text-gray-900">{title}</h2>
        {subtitle && <span className="text-sm text-gray-500">{subtitle}</span>}
      </div>
      <div className="p-5">{children}</div>
    </section>
  );
}
