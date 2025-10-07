
import { useNavigate, useParams } from "react-router-dom"
import Navbar from "../components/Navbar"
import axios from "axios"
import { useEffect, useState } from "react"



const EditBookPage = () => {
  const navigate=useNavigate
   const [book,setBook]=useState({})
   const {id}=useParams()
    const fetchSingleBook=async ()=>{
        const response=await axios.get("http://localhost:3000/api/books/"+id)
        setBook(response.data.data)
        
       
    }


     useEffect(()=>{
        fetchSingleBook()
     // eslint-disable-next-line react-hooks/exhaustive-deps
     },[])


      const handleChange=(e)=>{
         let {name, value}=e.target
         setBook({
          ...book,
          [name]:value
         })

      }


      const editBook=async(e)=>{
        e.preventDefault()
        await axios.patch("http://localhost:3000/api/books/" +id ,book)
       
        
          alert("Book edit successfully..")
          navigate("/")
        
        
      }
  return (
     <>
     <Navbar/>
       <div className="bg-white border border-4 rounded-lg shadow relative m-10">
        <div className="flex items-start justify-between p-5 border-b rounded-t">
          <h3 className="text-xl font-semibold">Edit Book</h3>
        </div>
        <div className="p-6 space-y-6">
          <form onSubmit={editBook}>
            <div className="grid grid-cols-6 gap-6">
              <div className="col-span-6 sm:col-span-3">
                <label
                  htmlFor="book-name"
                  className="text-sm font-medium text-gray-900 block mb-2"
                >
                  Book Name
                </label>
                <input
                onChange={handleChange}
                  value={book.bookName}
                  type="text"
                  name="bookName"
                  id="book-name"
                  className="shadow-sm bg-gray-50 border border-gray-300 text-gray-900 sm:text-sm rounded-lg focus:ring-cyan-600 focus:border-cyan-600 block w-full p-2.5"
                  placeholder="write book name here"
                  required
                />
              </div>
              <div className="col-span-6 sm:col-span-3">
                <label
                  htmlFor="author"
                  className="text-sm font-medium text-gray-900 block mb-2"
                >
                  Book Author
                </label>
                <input
                 onChange={handleChange}
                value={book.bookAuthor}
                  type="text"
             
                  name="bookAuthor"
                  id="book-author"
                  className="shadow-sm bg-gray-50 border border-gray-300 text-gray-900 sm:text-sm rounded-lg focus:ring-cyan-600 focus:border-cyan-600 block w-full p-2.5"
                  placeholder="Book author name"
                  required
                />
              </div>
              <div className="col-span-6 sm:col-span-3">
                <label
                  htmlFor="bookGenre"
                  className="text-sm font-medium text-gray-900 block mb-2"
                >
                  Book Genre
                </label>
                <input
                 onChange={handleChange}
                 value={book.bookGenre}
                  
                  type="text"
                  name="bookGenre"
                  id="bookGenre"
                  className="shadow-sm bg-gray-50 border border-gray-300 text-gray-900 sm:text-sm rounded-lg focus:ring-cyan-600 focus:border-cyan-600 block w-full p-2.5"
                  placeholder="Book Genre"
                  required
                />
              </div>
              <div className="col-span-6 sm:col-span-3">
                <label
                  htmlFor="price"
                  className="text-sm font-medium text-gray-900 block mb-2"
                >
                  {" "}
                  Book Price
                </label>
                <input
                 onChange={handleChange}
                 value={book.bookPrise}
                
                  type="number"
                  name="bookPrise"
                  id="price"
                  className="shadow-sm bg-gray-50 border border-gray-300 text-gray-900 sm:text-sm rounded-lg focus:ring-cyan-600 focus:border-cyan-600 block w-full p-2.5"
                  placeholder="Enter book price"
                  required
                />
              </div>

             
            </div>
             <div className="p-6 border-t border-gray-200 rounded-b">
          <button
            className="text-white bg-cyan-600 hover:bg-cyan-700 focus:ring-4 focus:ring-cyan-200 font-medium rounded-lg text-sm px-5 py-2.5 text-center cursor-pointer"
            type="submit"
          >
            Edit Book
          </button>
        </div>
          </form>
        </div>
       
      </div>
     </>
  )
}

export default EditBookPage