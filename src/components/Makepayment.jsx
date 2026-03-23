import React, { useState } from 'react'
import { useLocation } from 'react-router-dom'
import axios from 'axios'

const Makepayment = () => {
 const [phone,setPhone] =useState("")
    const [message,setMessage] = useState("")
    const[error,setError] =useState("")
    
    const{product} = useLocation().state||{}
    const img_url ="https://faithchatu.alwaysdata.net/static/images/"
    
    
    //function to make payment
    const submit = async(e) =>{
        //preventing form default loading behavior
        e.preventDefault()
        //set loading message
        setMessage("please wait as we prosess..")
        //attaching user input to the user variables
        const data = new FormData()
        data.append("phone",phone)
        data.append("amount",product.product_cost)
        //connnecting data to the backend
        try {
         const response = await axios .post("https://faithchatu.alwaysdata.net/api/mpesa_payment",data) 
         setMessage("please complete payment")
        } catch (error) {
          setError(error.message)  
        }




    }
  return (
    <div>
        <h1>Makepayment - lipa na Mpesa</h1>
        {/*binding the product information to makepayment page*/ }
        <img src= {img_url+product.product_photo}alt="" className='product_img' />
        <p>product name:{product.product_name}</p>
        <p>product discription:{product.product_description}</p>
        <p>product cost:{product.product_cost}</p>
        <form onSubmit={submit}>
            {message}
            {error}
            <input type="tel" placeholder='Enter phone 254xxxx' value={phone}onChange={(e) => setPhone(e.target.value)}/><br />
            <button type='submit'>make payment</button>
        </form>
    </div>
  ) 
  
}

export default Makepayment