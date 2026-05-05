import Link from 'next/link';
import { ReactNode } from 'react';
const links = ['dashboard','artists','creators','partners','contacts','catalog-analyzer','partner-match','outreach','deal-rooms'];
export default function Layout({ children }: { children: ReactNode }) {
  return <div className="min-h-screen bg-zinc-950 text-zinc-100"><div className="flex"><aside className="w-64 p-4 border-r border-zinc-800"><h1 className="text-xl font-bold text-emerald-300">RocketOS</h1><p className="text-xs text-zinc-400 mb-4">RocketRolla × Streamfic</p><nav className="space-y-2">{links.map(l => <Link className="block capitalize hover:text-emerald-300" key={l} href={l==='dashboard'?'/':`/${l}`}>{l.replace('-',' ')}</Link>)}</nav></aside><main className="flex-1 p-6">{children}</main></div></div>
}
