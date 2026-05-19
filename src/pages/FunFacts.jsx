import {forwardRef} from "react"
import PageWrapper from "../components/PageWrapper"
import bg from "../assets/images/her/photo2.jpg"

const FunFacts=forwardRef((props,ref)=>(

<PageWrapper
ref={ref}
title="Fun Facts"
background={bg}
pageNumber="8"
>

<ul>
            <li>🎮 I can spend hours gaming and suddenly forget what time it is.</li>

            <li>🚗 I enjoy car events so much that I can talk about cars for way longer than I probably should.</li>

            <li>🪙 I once described myself as a "three-sided coin" because different environments bring out different versions of me.</li>

            <li>🏠 I used to think I was only a homebody... turns out there is also a version of me that enjoys going out and exploring.</li>

            <li>🗺️ I grew up moving around a lot, so adapting to different places and people became normal for me.</li>

            <li>💻 I teach technology, study technology, and still somehow choose to spend my free time coding too.</li>

            <li>🍳 I enjoy cooking (Not Always), sometimes because I am hungry, sometimes because I actually enjoy making food.</li>

            <li>😴 Sleep and I have a very strong relationship.</li>

            <li>🍔 Good food can instantly improve my mood.</li>

            <li>📚 I genuinely enjoy learning random things, even when they have nothing to do with my studies.</li>

            <li>🚘 I enjoy random drives because sometimes the destination is less important than the experience itself.</li>

            <li>🎵 Depending on the day, I can be indoors all day or suddenly decide I want to attend an event or concert.</li>

            <li>😂 My life has had enough plot twists to qualify for multiple seasons.</li>
        </ul>

</PageWrapper>

))

export default FunFacts