import {forwardRef} from "react"
import {motion} from "framer-motion"
import ParticlesBG from "./ParticlesBG"

const PageWrapper=forwardRef(({
title,
background,
children,
pageNumber
},ref)=>{

return(

<div
ref={ref}
className="page"
>

<div
className="bgLayer"
style={{
backgroundImage:`url(${background})`
}}
/>

<div className="heroOverlay"/>

<ParticlesBG/>

<div className="content">

<motion.h1

initial={{
opacity:0,
y:-50
}}

animate={{
opacity:1,
y:0
}}

className="title"
>

{title}

</motion.h1>

<div className="glass">

{children}

</div>

<div className="pageNo">

{pageNumber}

</div>

</div>

</div>

)

})

export default PageWrapper