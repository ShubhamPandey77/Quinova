import Link from 'next/link';

export default function NotFound() {
  return <div className="flex min-h-[70vh] items-center bg-white px-6 pt-24"><section className="mx-auto max-w-xl border-l-4 border-slate-950 py-8 pl-8"><p className="text-sm font-bold uppercase tracking-[0.2em] text-slate-500">404</p><h1 className="mt-3 text-4xl font-black text-slate-950 sm:text-5xl">This page is not available.</h1><p className="mt-5 text-lg leading-relaxed text-slate-600">The link may be outdated or the page may have moved. Return home or explore our services.</p><div className="mt-8 flex flex-wrap gap-4"><Link href="/" className="bg-slate-950 px-5 py-3 font-bold text-white hover:bg-slate-700 focus:outline-none focus:ring-2 focus:ring-slate-950 focus:ring-offset-4">Return home</Link><Link href="/services" className="px-5 py-3 font-bold text-slate-950 underline underline-offset-4 focus:outline-none focus:ring-2 focus:ring-slate-950 focus:ring-offset-4">Explore services</Link></div></section></div>;
}
