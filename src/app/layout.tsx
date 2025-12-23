import type { Metadata } from 'next';
import './globals.css';
import { Toaster } from '@/components/ui/toaster';
import { SidebarProvider } from '@/components/ui/sidebar';
import { MainSidebar } from '@/components/shared/main-sidebar';
import { AppHeader } from '@/components/shared/app-header';

export const metadata: Metadata = {
  title: 'Junrejo Smart Sampah',
  description:
    'Penguatan Pengelolaan Sampah Pokmas Terus Maju Desa Junrejo melalui Smart Energy Berbasis IoT Monitoring Baterai sebagai Infrastruktur Operasional Bank Sampah.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=PT+Sans:wght@400;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="font-body antialiased">
        <SidebarProvider>
          <MainSidebar />
          <div className="sm:peer-data-[collapsible=icon]:pl-12 sm:peer-data-[variant=sidebar]:pl-64">
            <AppHeader />
            <main className="min-h-[calc(100vh-4rem)] bg-background p-4 sm:p-6">
              {children}
            </main>
          </div>
        </SidebarProvider>
        <Toaster />
      </body>
    </html>
  );
}
