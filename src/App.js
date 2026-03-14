import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import Products from './pages/Products';
import Users from './pages/UserPage';

const queryClient = new QueryClient();

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Navigate to="/Users" replace />} />
          <Route path="/Users" element={<Users />} />
        </Routes>
      </BrowserRouter>
    </QueryClientProvider>
  );
}

export default App;