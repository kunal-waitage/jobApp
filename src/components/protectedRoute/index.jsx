import Cookies from "js-cookie";
import { useEffect } from "react";
import { useNavigate } from 'react-router-dom';

const ProtectedRoute = ({children})=>{

    const navigate = useNavigate();
    
    useEffect(()=>{
        const token = Cookies.get("myToken");
        if(token === undefined){
            navigate("/login");
        }
    }, [navigate]);

    return children;
}

export default ProtectedRoute;