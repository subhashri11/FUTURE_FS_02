import { useContext } from 'react';
import { AuthContext } from '../context/AuthContext';

// Convenience hook so components do useAuth() instead of useContext(AuthContext).
const useAuth = () => useContext(AuthContext);

export default useAuth;
