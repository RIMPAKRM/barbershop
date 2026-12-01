import { createBrowserRouter } from 'react-router-dom';
import { Layout } from '@/components/Layout';
import { HomePage } from '@/pages/HomePage';
import { BookingPage } from '@/pages/BookingPage';
import { MyBookingsPage } from '@/pages/MyBookingsPage';
import { ProfilePage } from '@/pages/ProfilePage';
import { InfoPage } from '@/pages/InfoPage';
import { MasterCabinetPage } from '@/pages/MasterCabinetPage';
import { UnassignedBookingsPage } from '@/pages/UnassignedBookingsPage';

const router = createBrowserRouter([
  {
    path: '/',
    element: <Layout />,
    children: [
      { index: true, element: <HomePage /> },
      { path: 'booking', element: <BookingPage /> },
      { path: 'my-bookings', element: <MyBookingsPage /> },
      { path: 'profile', element: <ProfilePage /> },
      { path: 'info', element: <InfoPage /> },
      { path: 'master', element: <MasterCabinetPage /> },
      { path: 'master/unassigned', element: <UnassignedBookingsPage /> },
      { path: 'master/:masterId', element: <MasterCabinetPage /> },
    ],
  },
]);

export default router;
