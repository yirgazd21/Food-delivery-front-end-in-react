import React, { useState } from 'react'
import Header from '../../Component/Header/Header'
import ExploreMenu from '../../Component/ExplorMenu/ExploreMenu'
import Food_dis from '../../Component/FoodDisplay/Food_dis';
import AppDownlaod from '../../Component/AppDown/AppDownlaod';


function HomePage() {
    const [category,setCategory]=useState("All");
    
  return (
    <div>
      <Header />
      <ExploreMenu category={category} setCategory={setCategory} />
      <Food_dis category={category} />
      <AppDownlaod />
    </div>
  )
}

export default HomePage
