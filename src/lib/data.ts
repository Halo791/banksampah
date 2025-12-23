import type { Device, Member, Transaction, EnergyData } from './types';

export const devices: Device[] = [
  { id: 'iot-001', name: 'Sensor Baterai Utama', type: 'Baterai', status: 'Online', location: { lat: -7.8821, lng: 112.5105 } },
  { id: 'iot-002', name: 'Panel Surya Blok A', type: 'Panel Surya', status: 'Online', location: { lat: -7.8819, lng: 112.5108 } },
  { id: 'iot-003', name: 'Sensor Suhu Gudang', type: 'Sensor', status: 'Offline', location: { lat: -7.8825, lng: 112.5103 } },
  { id: 'iot-004', name: 'Sensor Baterai Cadangan', type: 'Baterai', status: 'Online', location: { lat: -7.8823, lng: 112.5110 } },
];

export const members: Member[] = [
  { id: 'mem-001', name: 'Budi Santoso', joinDate: '2023-01-15', balance: 150000 },
  { id: 'mem-002', name: 'Siti Aminah', joinDate: '2023-02-20', balance: 275000 },
  { id: 'mem-003', name: 'Ahmad Dahlan', joinDate: '2023-03-10', balance: 85000 },
  { id: 'mem-004', name: 'Dewi Lestari', joinDate: '2023-04-05', balance: 320000 },
  { id: 'mem-005', name: 'Eko Prasetyo', joinDate: '2023-05-12', balance: 190000 },
];

export const transactions: Transaction[] = [
  { id: 'trx-001', date: '2024-07-20', memberId: 'mem-002', memberName: 'Siti Aminah', type: 'Plastik', weight: 5.2, value: 15600 },
  { id: 'trx-002', date: '2024-07-20', memberId: 'mem-004', memberName: 'Dewi Lestari', type: 'Kertas', weight: 10.0, value: 10000 },
  { id: 'trx-003', date: '2024-07-19', memberId: 'mem-001', memberName: 'Budi Santoso', type: 'Logam', weight: 2.5, value: 25000 },
  { id: 'trx-004', date: '2024-07-19', memberId: 'mem-002', memberName: 'Siti Aminah', type: 'Plastik', weight: 3.0, value: 9000 },
  { id: 'trx-005', date: '2024-07-18', memberId: 'mem-005', memberName: 'Eko Prasetyo', type: 'Lainnya', weight: 4.1, value: 4100 },
];

export const energyData: EnergyData[] = [
  { time: '00:00', soc: 80 },
  { time: '02:00', soc: 78 },
  { time: '04:00', soc: 75 },
  { time: '06:00', soc: 72 },
  { time: '08:00', soc: 78 },
  { time: '10:00', soc: 85 },
  { time: '12:00', soc: 92 },
  { time: '14:00', soc: 98 },
  { time: '16:00', soc: 95 },
  { time: '18:00', soc: 90 },
  { time: '20:00', soc: 88 },
  { time: '22:00', soc: 85 },
];
