import React, { useContext } from 'react';
import { AuthContext } from './page/AuthProvider';
import { Navigate } from 'react-router-dom';

const PrivateRoute = ({ children }) => {
  const { user, loading } = useContext(AuthContext);

  if (loading) {
    return <h2 className="text-center text-xl">Loading...</h2>;
  }

  if (user && user.email) {
    return children;
  }

  return <Navigate to="/auth/login" replace />;
};

export default PrivateRoute;
