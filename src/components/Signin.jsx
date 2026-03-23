
import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import axios from 'axios'

const Signin = () => {
 const [email,setEmail] = useState("")
  const[password,setPassword] = useState("")
  const[loading,setLoading] = useState("")
 
  const[error,setError]=useState("")
  const navigate =useNavigate()

  //function to post data in the database
  const submit=async(e) => {
    //updatingthe default behaviour
    e.preventDefault()
    //updating the loading message
    setLoading("please wait as we log you in")
    //uploading data in the database
    try {
      //adding user input to the variable data
      const data =new FormData()
      data.append("email",email)
      data.append("password",password)
      //connecting to the backend
      const response = await axios.post("https://faithchatu.alwaysdata.net/api/signin",data)
      //updating the loading messageto empty
      setLoading("")
      //checking if a user exists
      if (response.data.user){
        
      //adding the user in the browser in local storage
      localStorage.setItem("user",JSON.stringify(response.data.user))
     //redirecting the user tothe landing page
     navigate("/")
      }
    else{
      //whwn whe user inputs wrong email or password
      setError(Response.data.message)

    }
    } catch (error) {
      //making loading empty
      setLoading("")
      //updating the error message
      setError(error.response.data.message)


      }
    }    
    



  

  return (
    <div className='row mt-4 justify-content-center'>
       <div className='col-md-6 card shadow p-4'>
        <h2>signin</h2>
        <form onSubmit={submit}>
          <input type="email" placeholder='Enter your email' className='form-control'value={email}onChange={(e) =>setEmail(e.target.value)}/><br />
          <input type="password"placeholder='Enter your password' className='form-control'value={password}onChange={(e) =>setPassword (e.target.value)}/><br />
          <button type='submit' className='btn btn-primary w-100'>
            sign In
            </button>
          <p>don't have an account? <Link to="/sigup">sign Up</Link></p>
        </form>
       </div>


    </div>
  )


}

export default Signin
