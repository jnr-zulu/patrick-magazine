import {forwardRef} from "react"
import PageWrapper from "../components/PageWrapper"
import bg from "../assets/images/her/photo4.jpg"

const DayLife=forwardRef((props,ref)=>(

<PageWrapper
ref={ref}
title="Daily Life"
background={bg}
pageNumber="7"
>

<p>
            My daily life is honestly a mixture of structure, randomness,
            responsibilities, and figuring things out as I go. Some days are
            planned and productive, while other days just happen naturally.
        </p>

        <p>
            A big part of my day revolves around technology, learning, and
            teaching. Whether I am coding, preparing lessons, researching,
            helping students, or learning something new, there is usually
            something keeping my mind busy.
        </p>

        <p>
            Outside of work and responsibilities, I enjoy slowing things down.
            Sometimes that means gaming, watching random videos, sleeping a bit
            longer than I probably should, cooking, or just relaxing and
            disconnecting from everything for a while.
        </p>

        <p>
            Other days I become the complete opposite. I might decide to go for
            a drive, attend a car event, explore somewhere different, or just
            go out to experience new places and different environments.
            I enjoy discovering things outside of my normal routine.
        </p>

        <p>
            Food also plays a role in my daily life. Whether it is cooking,
            trying something different, or just enjoying good food, it somehow
            becomes part of the day. Sometimes food is simply food, and other
            times it becomes an experience.
        </p>

        <p>
            Most importantly, I think my daily life right now is about growth.
            I am still learning who I am, still discovering new interests,
            and still creating the version of myself I want to become.
        </p>

        <p>
            Some days are simple, some days are chaotic, but every day adds
            something to my story.
        </p>

</PageWrapper>

))

export default DayLife