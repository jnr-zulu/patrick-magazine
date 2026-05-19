import {forwardRef} from "react"
import PageWrapper from "../components/PageWrapper"
import bg from "../assets/images/her/photo3.jpg"

const Journey=forwardRef((props,ref)=>(

<PageWrapper
ref={ref}
title="Journey"
background={bg}
pageNumber="4"
>

<p>
            I grew up in many places throughout Mpumalanga — Lekazi, Sabie,
            Game, Bush, Mariti, Valencia, Kamagugu, and White River. Moving
            around became a normal part of my life, and in many ways, those
            places shaped different parts of who I became.
        </p>

        <p>
            I was mainly raised by my grandmother's sister from my maternal
            side. My own grandmother passed away when Oledi was still very
            young, and from what I understand, her sisters stepped in and
            helped raise her. Life was not easy for them. Whenever Oledi
            speaks about her journey, you realize she went through things
            that could have easily made someone give up.
        </p>

        <p>
            The same person who raised me and caused me to move around so much
            between Sabie, Bush, Game, and Mariti was also the person who
            babysat me and taught me how to spell and write English words.
            Funny enough, she never even finished school herself.
        </p>

        <p>
            Looking back now, I genuinely believe I am where I am academically
            because of her. The way she raised me, the values she gave me,
            and the effort she put into me mattered more than she probably
            realized. Life was rough — especially growing up in that shack —
            but she still made sure I learned and kept moving forward.
        </p>

        <p>
            Later I moved to Kamagugu and stayed with Oledi's husband and his
            wife/girlfriend, who is also my little sister's mother. Truthfully,
            I did not enjoy living there for many reasons. But that period of
            my life taught me something very early: from around 2006, I learned
            that if you wanted things of your own, you needed money.
        </p>

        <p>
            Maybe that is one reason I struggle accepting things from people
            today. Even simple things like eating somewhere I did not contribute
            to can sometimes make me uncomfortable because of experiences and
            treatment from back then. Certain lessons stay with you long after
            you leave a place.
        </p>

        <p>
            After that, I moved to Lekazi to live with another grandmother —
            the same one who later helped support Oledi through Grade 12 and
            university. I honestly believe I would not have the life I have
            today without her influence. She was a teacher, and education
            mattered deeply to her. She became another major reason I pushed
            myself to continue studying and pursue greater opportunities.
        </p>

        <p>
            Eventually I moved to White River to stay with Oledi... or more
            accurately, to stay alone in a way.
        </p>

        <p>
            And the rest is history.
        </p>

</PageWrapper>

))

export default Journey