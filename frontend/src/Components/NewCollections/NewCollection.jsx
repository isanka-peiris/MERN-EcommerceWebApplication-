import React, { useContext, useEffect, useState } from 'react'
import './NewCollections.css'
import Item from '../Item/Item'
import { ShopContext } from '../../Context/ShopContext'

const NewCollections = () => {
  const [new_collection, setNew_collection] = useState([]);
  const { all_product } = useContext(ShopContext);

  useEffect(() => {
    // Backend eka run wela thiyanawa nam
    fetch('http://localhost:4000/newcollections')
      .then((response) => response.json())
      .then((data) => setNew_collection(data))
      .catch((err) => {
        // Backend na nam, all_product eken latest 8 products gannawa
        console.log("Fetching from context instead");
        setNew_collection(all_product.slice(0, 8));
      });
  }, [all_product]);

  return (
    <div className='new-collections'>
      <h1>NEW COLLECTIONS</h1>
      <hr />
      <div className="collections">
        {new_collection.map((item, i) => {
          return <Item 
            key={i} 
            id={item.id} 
            name={item.name} 
            image={item.image} 
            new_price={item.new_price} 
            old_price={item.old_price} 
          />
        })}
      </div>
    </div>
  )
}

export default NewCollections