import { useState } from "react";
import Navbar from "../components/Navbar";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const CreateBookPage = () => {
  const navigate=useNavigate()

  const [bookData,setBookData]=useState({
    bookName:"",
    bookAuthor:"",
    bookGenre:"",
    bookPrise:""
  })

  const handleChange=(e)=>{
    let {name,value}=e.target
    setBookData({
      ...bookData,
      [name]:value
    }
    )
  }

   const submitData= async(e)=>{
    e.preventDefault()

    const response=await axios.post("http://localhost:3000/api/books",bookData)
    if(response.status === 200){
      alert("Book Created successfully...")
      navigate("/")
    }
    else{
      alert("something went wrong...")
    }
   }
   
     
  return (
    <>
      <Navbar />

      <div className="bg-white border border-4 rounded-lg shadow relative m-10">
        <div className="flex items-start justify-between p-5 border-b rounded-t">
          <h3 className="text-xl font-semibold">Create Book</h3>
        </div>
        <div className="p-6 space-y-6">
          <form onSubmit={submitData}>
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
                  type="text"
                  onChange={handleChange}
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
            Create Book
          </button>
        </div>
          </form>
        </div>
       
      </div>
    </>
  );
};

export default CreateBookPage;
