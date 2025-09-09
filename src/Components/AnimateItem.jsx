import React from 'react'
import {useGSAP} from '@gsap/react'
import gsap from 'gsap'
export default function AnimateItem() {

    useGSAP(()=>{
        gsap.to('#blue-box',{
            y:-350,
            repeat:-1,
            yoyo:true,
            rotate:360,
            duration:1.5,
            ease:'back.out'
        })
        gsap.to('#red-box',{
            x:280,
            repeat:-1,
            yoyo:true,
            rotate:360,
            duration:1.5,
            ease:'back.out'
        })
    },[])

  return (
    <div style={{height:"420px",width:"420px", margin:'20px',border:"1px solid red",display:"flex",justifyContent:"flex-start", gap:"4px",alignItems:"end"}}>

            <div 
            id='blue-box'
             style={{width:"70px", height:"70px", background:"blue", borderRadius:"8px",marginBottom:"2px"}}
            />
            <div 
            id='red-box'
             style={{width:"70px", height:"70px", background:"red", borderRadius:"8px",marginBottom:"2px"}}
            />
    </div>
  )
}
