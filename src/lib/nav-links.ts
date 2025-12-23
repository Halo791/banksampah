import {
  LayoutDashboard,
  Users,
  ArrowRightLeft,
  FileText,
  Map,
  Bot,
} from 'lucide-react';
import type { NavLink } from './types';

export const navLinks: NavLink[] = [
  { href: '/', label: 'Dashboard', icon: LayoutDashboard },
  { href: '/members', label: 'Anggota', icon: Users },
  { href: '/transactions', label: 'Transaksi', icon: ArrowRightLeft },
  { href: '/reports', label: 'Laporan', icon: FileText },
  { href: '/map', label: 'Peta Perangkat', icon: Map },
  { href: '/predict-health', label: 'Prediksi Baterai', icon: Bot },
];
