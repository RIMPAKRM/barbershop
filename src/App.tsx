import { RouterProvider } from 'react-router-dom';
import { BookingProvider } from '@/context/BookingContext';
import router from '@/routes';

function App(): JSX.Element {
  return (
    <BookingProvider>
      <RouterProvider router={router} />
    </BookingProvider>
  );
}

export default App;
