import React, { useContext } from 'react'
import { StoreContext } from '../../context/storeContext'
import './placeorder.css'
function PlaceOrder() {
  const {getTotalCart}=useContext(StoreContext);
  return (
    <div className='place-order'>
      <div className="place-order-left">
        <h2>Delivery information</h2>
        <div className="mutli-fields">
          <input type="text" placeholder='First name' />
          <input type="text" placeholder='Last name' />
        </div>
        <input type="email" name="" id="" placeholder='Email' />
        <input type="text" placeholder='Street' />
        <div className="multi-fields">
          <input type="text" name="" id="" placeholder='city' />
          <input type="text" name="" id="" placeholder='zip code' />
          <input type="text" placeholder='Country' />
        </div>
        <input type="text" placeholder='Phone number' />
      </div>
      <div className="place-order-right">
        <div className="cart-total">
          <h2>Cart Total</h2>
          <p>subtotal</p>
          <span>{getTotalCart()}</span><hr />
          <p>delivery fee</p>
          <span>{getTotalCart()>0?2:0}</span><hr />
          <p>total</p>
          <span>${getTotalCart()>0?getTotalCart()+2:0}</span><hr />
          <button >PROCEED TO PYMENT</button>
        </div>
      </div>
    </div>
  )
}

export default PlaceOrder
