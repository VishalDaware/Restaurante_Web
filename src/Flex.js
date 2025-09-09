import React from 'react'
import f1 from "./flex/flex1.jpg"
import f2 from "./flex/flex2.jpg"
import f3 from "./flex/flex3.jpg"
import f4 from "./flex/flex4.jpg"
import f5 from "./flex/flex5.jpg"
import f6 from "./flex/flex6.jpg"
import f7 from "./flex/food1.jpg"
import f8 from "./flex/food2.jpg"
import f9 from "./flex/food3.jpg"
import f10 from "./flex/f1.jpg"
import f11 from "./flex/f2.jpg"
import f12 from "./flex/f3.jpg"
import f13 from "./flex/f4.jpg"

export default function Flex() {
  return (
    <div className='flex'>
        <div className='flex1'>


       <div><img src={f1} width={"150px"}  height={"155px"}  style={{borderRadius:"100%"}}></img> <span style={{paddingTop:"20px"}}>COMFORT FOOD CLASSIC</span> </div>
       <div><img src={f2} width={"150px"}  height={"155px"}  style={{borderRadius:"100%"}}></img> <span style={{paddingTop:"20px"}}>INTERNATIONAL EATS</span></div>
       <div><img src={f3} width={"150px"}  height={"155px"}  style={{borderRadius:"100%"}}></img> <span style={{paddingTop:"20px"}}>BREAKFAST & FAST</span> </div>
       <div><img src={f4} width={"150px"}  height={"155px"}  style={{borderRadius:"100%"}}></img> <span style={{paddingTop:"20px"}}>COMMUNITY PICKS</span></div>
       <div><img src={f5} width={"150px"} height={"155px"} style={{borderRadius:"100%"}}></img> <span style={{paddingTop:"20px"}}>COPYCAT RECIPES</span></div>
       <div><img src={f6} width={"150px"} style={{borderRadius:"100%"}}></img> <span style={{paddingTop:"20px"}}>QUICK & EASY</span></div>

        </div>
    </div>
  )
}


export function Flex2() {
  return (
    <div className='flex2'>
      <div className='flex21'>
          <div style={{backgroundImage:`url(${f7})`,width:"400px", backgroundSize:"cover"}}>
            {/* <h6 style={{backgroundColor:"#4F4F4F"}}>COLLECTION</h6>
            <h2 style={{backgroundColor:"#4F4F4F"}}>24 FREEZER-FRIENDLY <br/> MEALS</h2> */}
          </div>
          <div style={{backgroundImage:`url(${f8})`,width:"400px", backgroundSize:"cover"}}>
          {/* <h6 style={{backgroundColor:"#4F4F4F"}}>COLLECTION</h6>
            <h2 style={{backgroundColor:"#4F4F4F"}}>24 FREEZER-FRIENDLY <br/> MEALS</h2> */}
          </div>
          <div style={{backgroundImage:`url(${f9})`,width:"400px", backgroundSize:"cover"}}>
          {/* <h6 style={{backgroundColor:"#4F4F4F"}}>COLLECTION</h6>
            <h2 style={{backgroundColor:"#4F4F4F"}}>24 FREEZER-FRIENDLY <br/> MEALS</h2> */}
          </div>

      </div>
      
    </div>
  )
}


export function Flex3() {
  return (
    <div className='flex3'>
      <div className='flex31'>
         <div>
          <img src={f10} width={"300px"}/>
          <h5 style={{padding:"20px"}}>THE ULTIMATE CHOCOLATE BROWNIE MUFFINS</h5>
         </div>
         <div>
         <img src={f11} width={"300px"} height={"300px"}/>
         <h5 style={{padding:"20px"}}>OLD-FASHIONED VEGETABLE BEEF SOUP</h5>
         </div>
         <div>
         <img src={f12} width={"300px"} />
         <h5 style={{padding:"20px"}}>CREAMY MACARONI AND CHEESE</h5>
         </div>
         <div>
         <img src={f13} width={"300px"}/>
         <h5 style={{padding:"20px"}}>OOEY GOOEY CINNAMON ROLLS</h5>
         
         </div>

      </div>
      
    </div>
  )
}
