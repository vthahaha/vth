import { Navigate } from 'react-router-dom';

const PrivateRoute = ({ children }) => {
    const isAuthenticated = localStorage.getItem('isLoggedIn') === 'true';
    return isAuthenticated ? children : <Navigate to="/login" replace />; 
};

export default PrivateRoute;
