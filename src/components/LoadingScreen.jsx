import {motion} from "framer-motion"

export default function LoadingScreen(){

return(

<motion.div

initial={{opacity:1}}

animate={{opacity:0}}

transition={{
delay:2,
duration:2
}}

className="fixed inset-0 z-50 bg-black flex items-center justify-center"
>

<div>

<h1 className="text-5xl">
Opening Story...
</h1>

<p>
Preparing the next chapter
</p>

</div>

</motion.div>

)

}