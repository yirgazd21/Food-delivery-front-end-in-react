import React, { useContext } from 'react'
import { StoreContext } from '../../context/storeContext'
import FoodItem from '../FoodItem/FoodItem';
import './Food_dis.css'

const Food_dis = ({category}) => {
    const {food_list}= useContext(StoreContext);
  return (
    <div className='food-diplay' id='food-diplay'>
        <h2>Top dishes near you </h2>
        <div className="food-display-list">
            {food_list.map((item,index)=>{
              // filter
              if(category==="All" || category===item.category){
                return <FoodItem key={index} id={item._id} name={item.name} category={item.category} price={item.price} description={item.description} image={item.image} />
              }
            })}
        </div>
      
    </div>
  )
}

export default Food_dis

