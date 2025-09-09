
import React, { useState } from 'react';

export default function RestCard(props) {
    const[l,lik]=useState(0)
    const[l1,lik1]=useState(0)
    const[l2,lik2]=useState(0)
    const[l3,lik3]=useState(0)
    const[d,dik]=useState(0)
    const[d1,dik1]=useState(0)
    const[d2,dik2]=useState(0)
    const[d3,dik3]=useState(0)
    const abc=()=>{
        
        lik(l+1);
    }
    const abc1=()=>{
        alert();
        lik1(l1+1);
    }
    const abc2=()=>{
        lik2(l2+1);
    }
    const abc3=()=>{
        lik3(l3+1);
    }
    const xyz=()=>{
        dik(d+1);
    }
    const xyz1=()=>{
        dik1(d1+1);
    }
    const xyz2=()=>{
        dik2(d2+1);
    }
    const xyz3=()=>{
        dik3(d3+1);
    }

  return (
    <>
        <div className='c1'>
        <div className="flex1">
<div style={{marginTop:"60px"}}>
<i className="fa fa-user-secret" style={{paddingLeft:"10px",fontSize:"80px",marginTop:"50px",marginLeft:"15px"}} />
    <h1 style={{fontFamily:"'Gill Sans', 'Gill Sans MT', Calibri, 'Trebuchet MS', sans-serif",marginTop: "5px", fontSize:"25px",marginLeft:"15px"}}><b>{props.d1}</b></h1>
    <p style={{fontFamily:"'Gill Sans', 'Gill Sans MT', Calibri, 'Trebuchet MS', sans-serif",marginTop: "5px", fontSize:"18px",marginLeft:"15px"}}>{props.d2}</p>
    <i className="fa fa-thumbs-up" aria-hidden="true" style={{paddingLeft:"10px",position:"absolute"}} onClick={abc}></i><span style={{paddingLeft:"30px"}}>{l}</span>
    <i className="fas fa-thumbs-down" style={{paddingLeft:"190px",position:"absolute"}} onClick={xyz}></i><span style={{paddingLeft:"220px"}}>{d}</span>
</div>

<div style={{marginTop:"60px"}}>
<i className='fas fa-hamburger' style={{paddingLeft:"10px",fontSize:"80px",marginTop:"50px",marginLeft:"15px"}} />
    <h1 style={{fontFamily:"'Gill Sans', 'Gill Sans MT', Calibri, 'Trebuchet MS', sans-serif",marginTop: "5px", fontSize:"25px",marginLeft:"15px"}}><b>{props.d3}</b></h1>
    <p style={{ fontFamily:"'Gill Sans', 'Gill Sans MT', Calibri, 'Trebuchet MS', sans-serif",marginTop: "5px", fontSize:"18px",marginLeft:"15px"}}>{props.d2}</p>
    <i className="fa fa-thumbs-up" aria-hidden="true" style={{paddingLeft:"10px",position:"absolute"}} onClick={abc1}></i><span style={{paddingLeft:"30px"}}>{l1}</span>
    <i className="fas fa-thumbs-down" style={{paddingLeft:"190px",position:"absolute"}} onClick={xyz1}></i><span style={{paddingLeft:"220px"}}>{d1}</span>
</div>

<div style={{marginTop:"60px"}}>
<i className="fa fa-cart-plus" style={{paddingLeft:"10px",fontSize:"80px",marginTop:"50px",marginLeft:"15px"}} />
    <h1 style={{ fontFamily:"'Gill Sans', 'Gill Sans MT', Calibri, 'Trebuchet MS', sans-serif",marginTop: "5px", fontSize:"25px",marginLeft:"15px"}}><b>{props.d4}</b></h1>
    <p style={{ fontFamily:"'Gill Sans', 'Gill Sans MT', Calibri, 'Trebuchet MS', sans-serif",marginTop: "5px", fontSize:"18px",marginLeft:"15px"}}>{props.d2}</p>
    <i className="fa fa-thumbs-up" aria-hidden="true" style={{paddingLeft:"10px",position:"absolute"}} onClick={abc2}></i><span style={{paddingLeft:"30px"}}>{l2}</span>
    <i className="fas fa-thumbs-down" style={{paddingLeft:"190px",position:"absolute"}} onClick={xyz2}></i><span style={{paddingLeft:"220px"}}>{d2}</span>
</div>

<div style={{marginTop:"60px"}}>
<i className="fa fa-comments" style={{paddingLeft:"10px",fontSize:"80px",marginTop:"50px",marginLeft:"15px"}} />
    <h1 style={{fontFamily:"'Gill Sans', 'Gill Sans MT', Calibri, 'Trebuchet MS', sans-serif",marginTop: "5px", fontSize:"25px",marginLeft:"15px"}}><b>{props.d5}</b></h1>
    <p style={{fontFamily:"'Gill Sans', 'Gill Sans MT', Calibri, 'Trebuchet MS', sans-serif",marginTop: "5px", fontSize:"18px",marginLeft:"15px"}}>{props.d2}</p>
    <i className="fa fa-thumbs-up" aria-hidden="true" style={{paddingLeft:"10px",position:"absolute"}} onClick={abc3}></i><span style={{paddingLeft:"30px"}}>{l3}</span>
    <i className="fas fa-thumbs-down" style={{paddingLeft:"190px",position:"absolute"}} onClick={xyz3}></i><span style={{paddingLeft:"220px"}}>{d3}</span>
</div>

    </div>
        </div>
    </>
  )
}
