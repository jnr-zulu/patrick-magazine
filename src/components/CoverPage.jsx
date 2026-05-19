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

Meet Patrick-Jnr

</motion.h1>

<p>

More than a developer.
More than a lecturer.

A story still being written.

</p>

<p className="mt-8">

👉 Click right side to turn page

</p>

</div>

</div>

)

})

export default CoverPage