import axios from 'axios'
import React, { useEffect } from 'react'
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

const Getproduct = () => {
  const [loading,setLoading] =useState("")
  const[error,setError] = useState("")
  const[products,setProducts] = useState([])
  const img_url ="https://faithchatu.alwaysdata.net/static/images/"
  const navigate =useNavigate()

  //function to get products from the database
  const getproducts = async() =>{
    
    //updating the loading mesage
    setLoading("please wait awa are retrieving the product")
    //connecting axios the flask endpoint
    try {
      //fetching the product to the database
      const response = await axios.get("https://faithchatu.alwaysdata.net/api/get_product_details")
      setLoading("")
       setProducts(response.data)
      console.log(response)
      
    } catch (error) {
      setLoading("")
      setError(error.message)
      
    }
    
  }
  useEffect(() =>{
    getproducts()
  },[])
  return (
    <div className='row'>
     <h2>Available products</h2>
     <h2 className='text-left'>school sweaters</h2>
     {loading}
     {error}
     {/*mapping alll the product to a card */}
     {products.map((product) =>(
      <div className='col-md-3 justify-content-center mb-4'>
        <div className='card shadow'>
          <img src={img_url +product.product_photo} alt="" className='product_img'/>
          <div className='card-body'>
            <h5>{product.product_name}</h5>
            <p>{product.product_description}</p>
            <p>{product.product_cost}</p>
            <button className='btn btn-dark mt-2 w-100' onClick={() =>navigate('/makepayment',{state:{product
 }})}>purchase now</button>

          </div>
        </div>
      </div>
     ))}
    </div>
  )
}

export default Getproduct