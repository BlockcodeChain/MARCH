import React, { useEffect, useState } from 'react'
import axios from 'axios'

const Project = () => {

  const [products, setProducts] = useState([]);
// Axios wraps the actual response from server inside .data.
  useEffect(() => {
    async function fetchingdata() {
      const response = await axios.get('https://dummyjson.com/products');
      setProducts(response.data.products);
    }

    fetchingdata();
  }, []);

  return (
    <div className='border-2 px-7 py-2 bg-black w-full h-full'>
      {
        products.map((elem,id) => (
          <div key={elem.id} className='bg-gray-800 text-white list-none py-2 px-4 my-4'>
  <ul>
    <li className='bg-red-500 font-bold'>{elem.title}</li>
    <li className='bg-green-500'>{elem.description}</li>
  
  </ul>
{/* Images */}
  <div className="images-container">
    {elem.images && elem.images.map((img, i) => (
      <img key={i} src={img} alt={elem.title} className="w-32 h-32" />
    ))}
  </div>
  <ul className='bg-gray-700 mt-2 p-2'>
    {elem.reviews && elem.reviews.map((review, idx) => (
      <li key={idx} className='bg-gray-600 my-1 p-2'>
        <p><strong>{review.reviewerName}</strong> ({review.rating}⭐)</p>
        <p>{review.comment}</p>
      </li>
    ))}
  </ul>
</div>
       
        ))
      }
    </div>
  )
}

export default Project;