import React from 'react'
import './footer.css'
const Footer = () => {
  return (
    <div className='footer' id='contact' >
      <div className="left-footer" >
        <h2>Food Delivary </h2>
        <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Nihil eveniet beatae laborum animi maxime aliquam nisi nesciunt. Quidem vitae iusto cum doloribus culpa voluptatem. Ratione asperiores aliquam maiores accusantium corporis?</p>
        <ul>
            <li>instagram</li>
            <li>facebook</li>
            <li>twitter</li>
            <li>linkedin</li>
        </ul>
      </div>
      <div className="center-footer">
        <h2>Company</h2>
        <ul>
            <li>home</li>
            <li>About us</li>
            <li>D4elivery</li>
            <li>privacy policy</li>
        </ul>
      </div>
      <div className="right-footer">
        <h2>contact us</h2>
        <ul>
            <li>phone</li>
            <li>email</li>
            <li>address</li>
        </ul>
      </div>
      <hr />
      <p>© 2023 FoodFront. All rights reserved.</p>
    </div>
  )
}

export default Footer
