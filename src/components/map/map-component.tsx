'use client';

import { useState } from 'react';
import {
  APIProvider,
  Map,
  AdvancedMarker,
} from '@vis.gl/react-google-maps';
import { devices as allDevices } from '@/lib/data';
import type { Device } from '@/lib/types';
import { Checkbox } from '../ui/checkbox';
import { Label } from '../ui/label';
import { Battery, SolarPanel, Thermometer } from 'lucide-react';

const deviceIcons = {
  Baterai: <Battery className="h-5 w-5 text-white" />,
  'Panel Surya': <SolarPanel className="h-5 w-5 text-white" />,
  Sensor: <Thermometer className="h-5 w-5 text-white" />,
};

const deviceColors = {
  Baterai: 'bg-blue-500',
  'Panel Surya': 'bg-yellow-500',
  Sensor: 'bg-green-500',
};


export function MapComponent({ apiKey }: { apiKey: string }) {
  const [filters, setFilters] = useState({
    Baterai: true,
    'Panel Surya': true,
    Sensor: true,
  });

  const handleFilterChange = (type: keyof typeof filters) => {
    setFilters((prev) => ({ ...prev, [type]: !prev[type] }));
  };
  
  const filteredDevices = allDevices.filter(device => filters[device.type as keyof typeof filters]);

  return (
    <APIProvider apiKey={apiKey}>
      <div className="relative h-full w-full">
        <Map
          mapId="junrejo-smart-sampah-map"
          defaultCenter={{ lat: -7.8821, lng: 112.5105 }}
          defaultZoom={17}
          gestureHandling={'greedy'}
          disableDefaultUI={true}
        >
          {filteredDevices.map((device) => (
            <AdvancedMarker
              key={device.id}
              position={device.location}
              title={device.name}
            >
              <div
                className={`flex h-8 w-8 items-center justify-center rounded-full ${deviceColors[device.type]} border-2 border-white shadow-md`}
              >
                {deviceIcons[device.type]}
              </div>
            </AdvancedMarker>
          ))}
        </Map>
        <div className="absolute top-2 left-2 rounded-lg bg-background/80 p-4 shadow-lg border">
          <h3 className="mb-2 font-semibold">Filter Perangkat</h3>
          <div className="space-y-2">
             {(['Baterai', 'Panel Surya', 'Sensor'] as const).map(type => (
                <div key={type} className="flex items-center space-x-2">
                  <Checkbox
                    id={type}
                    checked={filters[type]}
                    onCheckedChange={() => handleFilterChange(type)}
                  />
                  <Label htmlFor={type} className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">
                    {type}
                  </Label>
                </div>
              ))}
          </div>
        </div>
      </div>
    </APIProvider>
  );
}
