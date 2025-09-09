import React from 'react'
import Header from './Header'
import b1 from "./box/box1.jpg"
import b2 from "./box/box2.jpg"
import b3 from "./box/box3.jpg"
import b4 from "./box/box4.jpg"
import b5 from "./box/box5.jpg"
import b6 from "./box/box6.jpg"
import b7 from "./box/box7.jpg"
import b8 from "./box/box8.jpg"
import b9 from "./box/box9.jpg"
import b10 from "./box/box10.jpg"
import b11 from "./box/box11.jpg"
import b12 from "./box/box12.jpg"
import b13 from "./box/box13.jpg"
import b14 from "./box/box14.jpg"
import b15 from "./box/box15.jpg"
import b16 from "./box/box16.jpg"

export default function Flexbox() {
  return (
    <div className='box'>
        <div className='flexbox'>
             <div><img src={b1} width={"300px"} height={"230px"}/> <br/><br/> <h5>OVEN BAKED RIBS</h5></div>
             <div> <img src={b2} width={"300px"} height={"230px"}/> <br/><br/> <h5>MOZZARELLA STICKS</h5> </div>
             <div> <img src={b3} width={"300px"} height={"230px"}/>  <br/><br/><h5>TURKEY MEATLOAF</h5></div>
             <div> <img src={b4} width={"300px"} height={"230px"}/>  <br/><br/> <h5>LEFTOVER MASHED POTATO PANCAKES</h5></div>
             <div> <img src={b5} width={"300px"} height={"230px"}/> <br/><br/> <h5>SIMPLE OVEN-BAKED SEA BASS</h5></div>
             <div> <img src={b6} width={"300px"} height={"230px"}/> <br/><br/> <h5>BEEF & BROCALLI STIRFRY</h5></div>
             <div> <img src={b7} width={"300px"} height={"230px"}/>  <br/><br/><h5>FAJITAS</h5></div>
             <div> <img src={b8} width={"300px"} height={"230px"}/>  <br/><br/><h5>WHIPPING CREAM ROSTING</h5></div>
             <div> <img src={b9} width={"300px"} height={"230px"}/>  <br/><br/><h5>RESTAURENT TERIYAKI SAUCE</h5> </div>
             <div> <img src={b10} width={"300px"} height={"230px"}/>  <br/><br/><h5>SKYLINE CHILLI</h5></div>
             <div> <img src={b11} width={"300px"} height={"230px"}/>  <br/><br/><h5>BANANA NUT BREAD</h5></div>
             <div> <img src={b12} width={"300px"} height={"230px"}/>  <br/><br/><h5>MANCHURIAN</h5></div>
             <div> <img src={b13} width={"300px"} height={"230px"}/>  <br/><br/><h5>THE BEST BELGIAN WAFFLES</h5></div>
             <div> <img src={b14} width={"300px"} height={"230px"}/>  <br/><br/><h5>BROILED STEAK</h5></div>
             <div> <img src={b15} width={"300px"} height={"230px"}/>  <br/><br/><h5>OVER CRIPS CHICKEN WINGS</h5></div>
             <div> <img src={b16} width={"300px"} height={"230px"}/>  <br/><br/><h5>PERFECT RUMP ROAST</h5></div>
        </div>
      
    </div>
  )
}
