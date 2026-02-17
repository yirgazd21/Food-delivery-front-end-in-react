import React, { useContext } from 'react'
import { StoreContext } from '../../context/storeContext';
import './cart.css'
import { useNavigate } from 'react-router-dom';


function Cart() {
  const {cartItems,food_list,removeFromCart,getTotalCart}=useContext(StoreContext);
  const navgate=useNavigate();
  return (
    <div className='cart'>
      <div className="cart-item">
        <div className="cart-item-title">
          <p>Item</p>
          <p>Title</p>
          <p>Price</p>
          <p>Quantity</p>
          <p>Total</p>
          <p>Remove</p>
        </div>
        <br /> <hr />
        {food_list.map((item,index)=>{
          if(cartItems[item._id]){
            return (
              <div className="cart-item-list" key={index}>
                <img className='cart-item-image' src={item.image} alt="" />
                <p>{item.name}</p>
                <p>${item.price}</p>
                <p>{cartItems[item._id]}</p>
                <p>${item.price*cartItems[item._id]}</p>
                <p className='remove' onClick={()=>removeFromCart(item._id)}>X</p>
                <hr />
              </div>
            )
          }
        })}
      </div>
      <div className="cart-total-promo">
        <div className="cart-total">
          <h2>Cart Total</h2>
          <p>subtotal</p>
          <span>{getTotalCart()}</span><hr />
          <p>delivery fee</p>
          <span>{getTotalCart()>0?2:0}</span><hr />
          <p>total</p>
          <span>${getTotalCart()>0?getTotalCart()+2:0}</span><hr />
          <button onClick={() => navgate('/PlaceOrder')}>proceed to checkout</button>
        </div>
        <div className="cart-promo">
          <h2>If you have promo code</h2>
          <input type="text" placeholder='Enter promo code' />
          <button>Apply</button>
        </div>
      </div>
    </div>
  )
}

export default Cart
