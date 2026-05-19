export default function ParticlesBG(){

return(

<div className="particles">

{[...Array(15)].map((_,i)=>(

<div
key={i}
className="particle"
style={{

left:`${Math.random()*100}%`,
animationDelay:`${i}s`

}}
/>

))}

</div>

)

}