import React, { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router'
import data from '../appwrite/database'
import { Container, PostForm } from '../components';
function EditPost() {
    const{slug}=useParams();
    const[post,setPost]=useState(null);
    const navigate=useNavigate();
    useEffect(async()=>{
        if(slug){
            await data.getPost(slug).then((post)=>{
            if(post){
                setPost(post);
            }
        }) 
        } else{
            navigate("/");
        }
    },[slug,navigate])
  return (
    post? (
    <div className='py-8'>
        <Container>
        <PostForm post={post}/>
    </Container>
    </div>
          )
    : null
  )
}

export default EditPost
