import React,{useState,useEffect} from 'react'
import { useSelector } from 'react-redux';
import { useNavigate } from 'react-router';
function Protected({
    authentication,
    children
}) {
    const [loader,setLoader]=useState(true);
    const authentic=useSelector((state)=>state.auth.status);
    const navigate=useNavigate();
    useEffect(()=>{
        if(authentication && authentic!==authentication){
            // navigate="/login"
            navigate('/login')
        }
        else if(!authentication && authentic!==authentication){
            // navigate="/"
            navigate('/')
        }
        setLoader(false)
    },[authentic,navigate,authentication])
  return loader ? <h1>Loading...</h1> : <>{children}</>
}


export default Protected
