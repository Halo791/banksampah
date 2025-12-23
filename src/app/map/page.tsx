import { MapComponent } from "@/components/map/map-component";

export default function MapPage() {
  const apiKey = process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Peta Sebaran Perangkat IoT</h1>
        <p className="text-muted-foreground">
          Lokasi perangkat IoT di area Desa Junrejo.
        </p>
      </div>
      
      <div className="h-[60vh] w-full rounded-lg overflow-hidden border">
        {apiKey ? (
          <MapComponent apiKey={apiKey} />
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center bg-muted">
            <p className="text-lg font-semibold">Google Maps API Key tidak ditemukan.</p>
            <p className="text-sm text-muted-foreground">
              Mohon tambahkan `NEXT_PUBLIC_GOOGLE_MAPS_API_KEY` ke file `.env.local` Anda.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
