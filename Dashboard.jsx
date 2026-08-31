import React, { useInsertionEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom';
import { useEffect } from 'react';
import axios from 'axios'
import "./Dashboard.css";

function  Dashboard() {
    const [data, set_data] = useState([])
    const [loading, setLoading] = useState(true);
  const navigate = useNavigate();


    // useEffect(() => {




        
    //     getproduct()
    // }, [])

    useEffect(() => {
        // Security Check: Agar user logged in nahi hai, to direct login page par bhej do
        const savedEmail = localStorage.getItem('userEmail');
        if (!savedEmail) {
            navigate('/login');
            getProducts();
        }
        
    }, [navigate]);
    
    
    
    const getproduct = async (e) => {
        try {
            const res = await axios.get('https://fakestoreapi.com/products')
             set_data(res.data)
        
            console.log(res.data)
        } catch (error) {
            console.error(error)
        }
    }

    // 3. Sign Out Functionality
  const handleSignOut = () => {
    localStorage.removeItem('userEmail'); // Storage clear karein
    navigate('/login'); // Wapas Login Page par redirect karein
  };

  if (loading) {
    return <div className="products-page"><h2>Loading products...</h2></div>;
  }

  
      return (
          <div className="products-page">
            <button className='Sign-out-btn' >Sign Out</button>
  <h1 className="products-title">Products</h1>

  <div className="products-grid">
    {data.map((product) => (
        <div className="product-card" key={product.id}>
        <div className="product-image-box">
          <img
            src={product.image}
            alt={product.title}
            className="product-image"
            />
        </div>

        <div className="product-info">
          <h2>{product.title}</h2>

          <p className="product-price">
            {product.category}
          </p>
          <p className="product-price">
            ${product.price}
          </p>
          <p className="product-price">
            ${product.rating.rate}
          </p>

          <button className="product-btn">
            View Product
          </button>
        </div>


      </div>



))}
  </div>
</div>

);
}





export default Dashboard;
