
import { useState } from "react"
import { Link } from "react-router-dom"
import axios from "axios"


const Signup = () => {
  

//adding the steps for each input
    const[username,setUsername] = useState("")
    const[email,setEmail] =useState("")
    const[password,setPassword]=useState("")
    const[tel,setPhone]=useState("")
    const[loading,setLoading] =useState("")
    const[success,setSuccess]=useState("")
    const[error,setError] =useState("")
    //function to post data in the database
    const submit =async (e) =>{
        //preventing the dafault reloading the behavior of from
        e.preventDefault()
        //updating the loading message
        setLoading("please wait we upload your data")
        //posting user input to the database
        try {
            //sroring user input into data variable
            const data =new FormData()
            data.append("username",username)
            data.append("email",email)
            data.append("password",password)
            data.append("phone",tel)

            //posting the data to the database using backend api
            const response = await axios.post("https://faithchatu.alwaysdata.net/api/signup  ",data)
            //updating loarding massage to empty
            setLoading("")
            // update the success massege
            setSuccess(response.data.success)

            //clearing the input
            setUsername("")
            setEmail("")
            setPassword("")
            setPhone("")
        } catch (error) {
            
            //updating loading message to empty
            setLoading("")
            //updating the error message
            setError(error.message)
        }



    }
    
    return(
        <div className="row mt-4 justify-content-center">
        <div className="col-md-6 card shadow p-4">
            <h2>sign Up</h2>
            <form onSubmit={submit}>
                {loading}
                {success}
                {error}
                <input type="text"placeholder="Enter your username" className="form-control"value={username} onChange={(e) =>setUsername(e.target.value)}required/> <br />
                
                <input type ="email"placeholder ="Enter your email"className="form-control"value={email}onChange={(e) =>setEmail(e.target.value)}required/><br />
                
                <input type="password"placeholder="Enter your password"className="form-control" value={password}onChange={(e)=>setPassword(e.target.value)}required/><br />
                
                <input type="tel"placeholder = "Enter your phone number"className="form-control" value={tel}onChange={(e)=>setPhone(e.target.value)}required/> <br />
              
                <button type="submit"className="btn btn-primary">
                    Sign up
                </button>
                <p>already have an account?<Link to = "/signin">sign in</Link> </p> 
            </form>                                                       
        </div>
        </div>
    )
}
export default Signup