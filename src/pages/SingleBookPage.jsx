/* eslint-disable react-hooks/exhaustive-deps */
import { useEffect, useState,  } from "react"
import Navbar from "../components/Navbar"
import { Link, useNavigate, useParams } from "react-router-dom"
import axios from "axios"
import Card from "../components/Card"

import Button from "../components/Button"



const SingleBookPage = () => {
   const [book,setBook]=useState({})
   const navigate=useNavigate()

    const {id}=useParams()
    const fetchSingleBook=async ()=>{
        const response=await axios.get("http://localhost:3000/api/books/"+id)
        setBook(response.data.data)
        
       
    }


     useEffect(()=>{
        fetchSingleBook()
     },[])


     const deleteBook=async()=>{
       const response= await axios.delete("http://localhost:3000/api/books/"+id)
        if(
            response.status === 200
        )
        {
             navigate("/")

        }
        else{
            alert("some thing went wrong....")
        }
       

       
        

     }


  return (
    <>
    <Navbar/>
   
     <div className="gap-4">
         <Card book={book}/>
         <button onClick={deleteBook} className="bg-red-800 px-4 py-2 cursor-pointer ml-6 gap">Delete</button>
         <Link to={`/edit-book/${id}`}>
         <button className="bg-teal-800 px-4 py-2 cursor-pointer ml-4 ">Edit</button>
         </Link>
         
     </div>
     


      

    </>
  )
}

export default SingleBookPage