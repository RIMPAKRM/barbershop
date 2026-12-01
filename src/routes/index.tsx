import { createBrowserRouter } from 'react-router-dom';
import { Layout } from '@/components/Layout';
import { HomePage } from '@/pages/HomePage';
import { BookingPage } from '@/pages/BookingPage';
import { MyBookingsPage } from '@/pages/MyBookingsPage';
import { ProfilePage } from '@/pages/ProfilePage';
import { InfoPage } from '@/pages/InfoPage';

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
    ],
  },
]);

export default router;
