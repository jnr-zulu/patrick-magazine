import {forwardRef} from "react"
import PageWrapper from "../components/PageWrapper"
import bg from "../assets/images/her/photo5.jpg"

const LookingFor=forwardRef((props,ref)=>(

<PageWrapper
ref={ref}
title="Looking For"
background={bg}
pageNumber="9"
>

<p>
            If I am being honest, I am not looking for perfection. I am simply
            looking for someone real. Someone I can genuinely connect with,
            laugh with, grow with, and experience life with.
        </p>

        <p>
            I value loyalty, communication, honesty, effort, and consistency.
            I appreciate someone who can be themselves around me and allows me
            to be myself around them too. I want a relationship where both
            people can be comfortable, support one another, and continue
            growing together.
        </p>

        <p>
            I enjoy both quiet moments and experiences outside of routine.
            So having someone who can enjoy simple things like drives,
            random conversations, food, gaming, events, exploring places,
            or even just spending time together would mean a lot.
        </p>

        <p>
            I have experienced enough in life to know that genuine intentions
            matter. I appreciate people who value character, effort, and
            connection more than appearances or material things.
        </p>

        <p>
            And one thing I can say honestly: if money is the main thing that
            motivates someone or defines relationships for them, then I am
            probably not the right person for them.
        </p>

        <p>
            I am looking for a partner, not a transaction. I want something
            built on understanding, peace, trust, and choosing each other —
            not because of what either person has, but because of who they are.
        </p>

</PageWrapper>

))

export default LookingFor