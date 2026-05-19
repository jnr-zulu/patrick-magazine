import { forwardRef } from "react";
import { motion } from "framer-motion";
import paper from "../assets/textures/paper.png";

const RelationshipContract = forwardRef((props, ref) => {

return(

<div
ref={ref}
className="page relative overflow-hidden"
style={{
backgroundImage:`url(${paper})`,
backgroundSize:"cover",
backgroundPosition:"center"
}}
>

<div className="heroOverlay"/>

<div
className="
content
relative
z-10
h-full
flex
flex-col
justify-center
px-10
md:px-20
text-black
"
>

<motion.h1
initial={{opacity:0,y:-30}}
animate={{opacity:1,y:0}}
className="
text-4xl
md:text-5xl
font-bold
text-center
mb-6
"
>

If You Made It This Far... ❤️

</motion.h1>


<div className="
glass
bg-white/85
backdrop-blur-xl
p-8
space-y-4
leading-relaxed
rounded-3xl
">

<p>
Congratulations 😂 You officially reached the final page and probably know more about me than most people do.
</p>

<p>
By now you probably noticed I am difficult to summarize. Part homebody, part explorer, part gamer, part lecturer, part developer... and still figuring things out.
</p>

<p>
I enjoy random drives, food, gaming, car events, sleeping, learning new things, cooking, and sometimes disappearing into my own world.
</p>

<p>
I value loyalty, honesty, effort, communication and peace. Genuine people matter.
</p>

<div className="
bg-gray-100
rounded-xl
p-4
italic
border-l-4
border-red-400
">

If money is the main thing motivating a relationship, I am probably not your person. I want a partner, not a transaction.

</div>

<p>

But if you enjoy real conversations, random adventures, late-night thoughts, drives, food, laughter and building memories... maybe there is hope 😂

</p>

</div>


<motion.div

initial={{opacity:0}}
animate={{opacity:1}}
transition={{delay:1}}

className="
mt-8
glass
text-center
p-6
bg-white/70
text-black
"

>

<h2 className="text-2xl font-bold mb-2">

Continue on WhatsApp ❤️

</h2>

<p>

If you made it this far, reply on WhatsApp and tell me your favorite page 😄

</p>

<p className="mt-3 italic">

Bonus points if you answer honestly 😂

</p>

</motion.div>


<div className="pageNo">

10

</div>

</div>

</div>

)

})

export default RelationshipContract;