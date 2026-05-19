import { useRef } from "react";
import HTMLFlipBook from "react-pageflip";

import CoverPage from "../pages/CoverPage";
import WhoIAm from "../pages/WhoIAm";
import Professional from "../pages/Professional";
import Journey from "../pages/Journey";
import Enjoy from "../pages/Enjoy";
import Personality from "../pages/Personality";
import DayLife from "../pages/DayLife";
import FunFacts from "../pages/FunFacts";
import LookingFor from "../pages/LookingFor";
import RelationshipContract from "../pages/RelationshipContract";
import FinalPage from "../pages/FinalPage";

import { ChevronLeft, ChevronRight } from "lucide-react";

export default function Book() {

const bookRef = useRef(null);

const nextPage = () => {

if(bookRef.current){

bookRef.current.pageFlip().flipNext();

}

};

const prevPage = () => {

if(bookRef.current){

bookRef.current.pageFlip().flipPrev();

}

};

return(

<div className="bookContainer">

{/* LEFT BUTTON */}

<button
onClick={prevPage}
className="
navBtn
left-4
"
>

<ChevronLeft size={40}/>

</button>


<HTMLFlipBook

ref={bookRef}

width={400}
height={650}

size="stretch"

minWidth={280}
maxWidth={700}

minHeight={450}
maxHeight={900}

maxShadowOpacity={0.5}

mobileScrollSupport={true}

showCover={true}

useMouseEvents={true}

drawShadow={true}

clickEventForward={true}

swipeDistance={30}

className="flipBook"
>

<CoverPage/>

<WhoIAm/>

<Professional/>

<Journey/>

<Enjoy/>

<Personality/>

<DayLife/>

<FunFacts/>

<LookingFor/>

<RelationshipContract/>

<FinalPage/>

</HTMLFlipBook>


{/* RIGHT BUTTON */}

<button
onClick={nextPage}
className="
navBtn
right-4
"
>

<ChevronRight size={40}/>

</button>

</div>

)

}