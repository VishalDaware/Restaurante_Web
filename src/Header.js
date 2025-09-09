import React from 'react'
import "./Style.css"

export default function Header() {
  return (
    <>
           <div className="a1">
            <div className="nav1">
            <i className='fas fa-hamburger' style={{color:"orange",paddingLeft:"10px",fontSize:"50px"}}/><span style={{paddingLeft:"30px",fontSize:"30px"}}><b>Restaurant</b></span>
            </div>
          <div className="nav2"></div>
          <div className="nav3">
          <h5 style={{textAlign:"center",paddingTop: "12px"}}><span className="span1">Home</span></h5>
          
          </div>
          <div className="nav4">
          <h5 style={{textAlign:"center",paddingTop: "12px"}}><span className="span1">ABOUT</span></h5>
          
          </div>
          <div className="nav5">
          <h5 style={{textAlign:"center",paddingTop: "12px"}}><span className="span1">SERVICES</span></h5>
          
          </div>
          <div className="nav6">
           <h5 style={{textAlign:"center",paddingTop: "12px"}}><span className="span1">MENU</span></h5>
          </div>
          <div className="nav7">
           <h5 style={{textAlign:"center",paddingTop: "12px",}}><span className="span1">PAGES</span></h5>
          </div>
          <div className="nav8">
        
          <h5 style={{textAlign:"center",paddingTop: "12px",}}><span className="span1">CONTACT</span></h5>
          </div>
         <div className="nav9">
         <button className="btn btn-warning" style={{textAlign:"center",color:"white",marginTop:"5px",marginLeft:"50px"}}>BOOK A TABLE</button>
        </div>
        </div>
    </>
  )
}


