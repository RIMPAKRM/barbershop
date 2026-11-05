import { createBrowserRouter } from 'react-router-dom';
import { Layout } from '@/components/Layout';
import { BookingPage } from '@/pages/BookingPage';
import { MyBookingsPage } from '@/pages/MyBookingsPage';

const router = createBrowserRouter([
  {
    path: '/',
    element: <Layout />,
    children: [
      { index: true, element: <BookingPage /> },
      { path: 'my-bookings', element: <MyBookingsPage /> },
    ],
  },
]);

export default router;
