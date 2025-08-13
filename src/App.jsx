import { useEffect, useState } from 'react'
import {useDispatch} from 'react-redux'
import './App.css'
import { Footer,Header } from './components/index'
import authUser from './appwrite/auth.js'
import { login, logout } from './store/authpage';
import { Outlet } from 'react-router'
import conf from './conf/conf.js'

function App() {
  const [loader,setLoader]=useState(true);
  const dispatch=useDispatch();
  useEffect(()=>{
    authUser.getCurrentUser()
    .then((user)=>{
        if(user){
      dispatch(login({user}));
    }
    else{
     dispatch( logout());
    }
    })
    .finally(()=>{
      setLoader(false);
    })
  },[])
  return (
    <>
    <Header/>
    <main>
      <Outlet/>
    </main>
    <Footer/>
    </>
  )
}

export default App
