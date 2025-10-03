'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  Calculator,
  Home,
  LineChart,
  Puzzle,
  Sparkles,
} from 'lucide-react';
import { SidebarMenu, SidebarMenuItem, SidebarMenuButton } from '@/components/ui/sidebar';
import { cn } from '@/lib/utils';

const navItems = [
  { href: '/', label: 'Dashboard', icon: Home },
  { href: '/math-challenge', label: 'Math Challenge', icon: Calculator },
  { href: '/logic-puzzle', label: 'Logic Puzzles', icon: Puzzle },
  { href: '/progress', label: 'Progress', icon: LineChart },
  { href: '/recommendations', label: 'Recommendations', icon: Sparkles },
];

export function SidebarNav() {
  const pathname = usePathname();

  return (
    <SidebarMenu>
      {navItems.map((item) => (
        <SidebarMenuItem key={item.href}>
          <Link href={item.href}>
            <SidebarMenuButton
              isActive={pathname === item.href}
              tooltip={item.label}
              className={cn(
                'group-data-[collapsible=icon]:justify-center',
                'group-data-[collapsible=icon]:h-10 group-data-[collapsible=icon]:w-10'
              )}
              asChild={false}
            >
              <item.icon className="h-5 w-5" />
              <span className="group-data-[collapsible=icon]:hidden">
                {item.label}
              </span>
            </SidebarMenuButton>
          </Link>
        </SidebarMenuItem>
      ))}
    </SidebarMenu>
  );
}
