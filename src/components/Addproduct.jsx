
import React, { useState } from 'react'
import axios from 'axios'
const Addproduct = () => {

  const [productname,setProductname] = useState("")
  const[description,setDescription] =useState("")
  const [cost,setCost] = useState("")
  const[productphoto,setProductphoto] = useState("")
  const[loading,setLoading] = useState("")
  const[success,setSuccess] = useState("")
  const[error,setError] = useState("")
  //function to post data into the data
  const submit = async (e) =>{
   //preventing the default reloading the behavoir of form
   e.preventDefault ()
   // updating the loading message
   setLoading("please wait as we upload product")
  //adding user input to the variables
   try {
      const data = new FormData()
      data.append("product_name",productname)
      data.append("product_description",description)
      data.append("product_cost",cost)
      data.append("product_photo",productphoto)
    
   
    //connecting to the baackend
      const response = await axios.post("https://faithchatu.alwaysdata.net/api/add_products",data)
      //updating loading message
      setLoading("")
      setSuccess(response.data.message)

      setProductname("")
      setDescription("")
      setCost("")
      setLoading("")
      setError("")
  } catch (error) {
    //updating loading message to empty
    setLoading("")
    //updating the error message
    setError(error.message)
   }


  }

  return (
    <div className='row mt-4 justify-content-center '>
      <h2>Add product</h2>
      <div className='col-md-6 card shadow p-4'>
   <form onSubmit={submit}>
    {loading}
    {success}
    {error}
    <input type="text" placeholder='product name'className='form-control'value={productname} onChange={(e) => setProductname (e.target.value)}required/><br />
    <p>The updated value is;{productname}</p>
    <textarea name="" id=""placeholder='description'className='form-control'value={description}onChange={(e) =>setDescription(e.target.value)}required></textarea><br />
    <p>The updated value is:{description}</p>
    <input type="number"placeholder='cost(ksh)' className='form-control'value={cost} onChange={(e) => setCost(e.target.value)}required/><br />
    <p>The updated value is:{cost}</p>
    <label htmlFor="">product photo</label><br />
    <input type="file" className='form-control'accept='image/*' onChange={(e) => setProductphoto (e.target.files[0])}required /><br />
    <button type='submit'className='btn btn-primary'>Add product</button>
   </form>
     </div>   
    </div>
  )
}

export default Addproduct