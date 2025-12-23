import type { LucideIcon } from "lucide-react";

export type NavLink = {
  href: string;
  label: string;
  icon: LucideIcon;
};

export type Device = {
  id: string;
  name: string;
  type: 'Panel Surya' | 'Baterai' | 'Sensor';
  status: 'Online' | 'Offline';
  location: {
    lat: number;
    lng: number;
  };
};

export type Member = {
  id: string;
  name: string;
  joinDate: string;
  balance: number;
};

export type Transaction = {
  id: string;
  date: string;
  memberId: string;
  memberName: string;
  type: 'Plastik' | 'Kertas' | 'Logam' | 'Lainnya';
  weight: number;
  value: number;
};

export type EnergyData = {
  time: string;
  soc: number;
};
