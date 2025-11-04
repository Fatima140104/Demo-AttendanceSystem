import { AdminSidebar } from '@/components/admin-sidebar';
import { Navigation } from '@/components/navigation';
import PageTransition from '@/components/page-transition';

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className='h-screen bg-background overflow-hidden'>
      <Navigation />
      <div className='flex'>
        <AdminSidebar />
        <main className='flex-1 md:ml-0 pt-16 md:pt-0'>
          <PageTransition>{children}</PageTransition>
        </main>
      </div>
    </div>
  );
}
