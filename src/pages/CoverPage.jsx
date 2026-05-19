import {forwardRef} from "react"
import {motion} from "framer-motion"
import hero from "../assets/images/her/photo1.jpg"

const CoverPage=forwardRef((props,ref)=>{

return(

<div
ref={ref}
className="page"
>

<div
className="bgLayer"
style={{
backgroundImage:`url(${hero})`
}}
/>

<div className="heroOverlay"/>

<div className="content center">

<motion.h1

initial={{
opacity:0,
y:100
}}

animate={{
opacity:1,
y:0
}}

className="title"

>

Meet Patrick-Jnr Nkosingiphile Zulu

</motion.h1>

<p>

Will only give you those two names<br></br>
More than a software engineer, car guy, and vapist and someone who wants to explore new things.
More than a angat what cause I can't exactly describe me. <br></br>

A story still being written, cause everyday we wake up Nkosi.

</p>

<p className="mt-8">

👉 Click right side to turn page

</p>

</div>

</div>

)

})

export default CoverPage