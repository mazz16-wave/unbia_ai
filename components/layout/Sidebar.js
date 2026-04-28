"use client";
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Home, LayoutDashboard, ShieldAlert, Settings, Brain } from 'lucide-react';
import { twMerge } from 'tailwind-merge';

export default function Sidebar() {
  const pathname = usePathname();

  const links = [
    { name: 'Overview', href: '/dashboard', icon: LayoutDashboard },
    { name: 'Dataset', href: '/dashboard/dataset', icon: Brain },
    { name: 'Simulator', href: '/dashboard/simulator', icon: ShieldAlert },
  ];

  return (
    <aside className="w-64 glass-panel border-r border-cyan-500/20 h-screen sticky top-0 flex flex-col">
      <div className="p-6 border-b border-cyan-500/20">
        <Link href="/" className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-full bg-cyan-500 neon-box-cyan flex items-center justify-center">
            <span className="text-black font-bold">AI</span>
          </div>
          <span className="text-xl font-bold neon-text-cyan tracking-wider">UNBIASED</span>
        </Link>
      </div>

      <nav className="flex-1 p-4 space-y-2">
        {links.map((link) => {
          const isActive = pathname === link.href;
          const Icon = link.icon;
          return (
            <Link
              key={link.name}
              href={link.href}
              className={twMerge(
                "flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-300",
                isActive 
                  ? "bg-cyan-900/40 border border-cyan-500/50 neon-text-cyan shadow-[0_0_10px_rgba(0,255,255,0.2)]" 
                  : "text-gray-400 hover:text-cyan-400 hover:bg-cyan-900/20"
              )}
            >
              <Icon size={20} className={isActive ? "text-cyan-400" : "text-gray-400"} />
              <span className="font-medium">{link.name}</span>
            </Link>
          );
        })}
      </nav>

      <div className="p-4 border-t border-cyan-500/20 text-xs text-gray-500 text-center">
        Powered by AI Ethics
      </div>
    </aside>
  );
}
