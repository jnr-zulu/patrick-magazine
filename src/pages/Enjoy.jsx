import {forwardRef} from "react"
import PageWrapper from "../components/PageWrapper"
import bg from "../assets/images/her/photo7.jpeg"

const Enjoy=forwardRef((props,ref)=>(

<PageWrapper
ref={ref}
title="Things I Enjoy"
background={bg}
pageNumber="5"
>

<p>
            🎮 <strong>Gaming</strong> — Gaming has always been one of my ways
            to relax, compete, and enjoy different experiences and stories.
        </p>

        <p>
            💻 <strong>Coding</strong> — I enjoy building things, solving
            problems, and turning ideas into something real through technology.
        </p>

        <p>
            🚗 <strong>Drives & Car Culture</strong> — I enjoy drives,
            car conversations, attending car events, and being around the
            atmosphere that comes with it.
        </p>

        <p>
            📚 <strong>Learning</strong> — I enjoy learning new things,
            gaining knowledge, and constantly discovering new sides of myself.
        </p>

        <p>
            🍳 <strong>Cooking</strong> — I enjoy cooking and experimenting
            with different meals. There is something satisfying about creating
            food and sharing it with people.
        </p>

        <p>
            🍔 <strong>Food</strong> — I genuinely enjoy good food and trying
            different meals and places. Food is more than eating; sometimes it
            becomes part of the experience and memories.
        </p>

        <p>
            😴 <strong>Sleeping</strong> — Sometimes the best way to reset is
            simply getting proper rest. Sleep is definitely one of my favorite
            ways to recharge.
        </p>

        <p>
            🍻 <strong>Social Vibes</strong> — Whether it is chilling with
            people, enjoying a drink occasionally, or just enjoying the moment,
            I appreciate good company and good energy.
        </p>

        <p>
            💨 <strong>Vaping</strong> — Part of my lifestyle and one of those
            things that became part of my everyday routine.
        </p>


</PageWrapper>

))

export default Enjoy