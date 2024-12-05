import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { jwtDecode } from 'jwt-decode';

const useAuth = () => {
    const navigate = useNavigate();

    useEffect(() => {
        const token = localStorage.getItem('token');
        if (!token) {
            navigate('/');
        } else {
            try {
                const decodedToken = jwtDecode(token);
                const currentTime = Date.now() / 1000;
                console.log(currentTime);
                if (decodedToken.exp < currentTime) {
                    localStorage.removeItem('token');
                    navigate('/');
                }
            } catch (error) {
                console.error('Invalid token', error);
                navigate('/');
            }
        }
    }, [navigate]);
};

export default useAuth;