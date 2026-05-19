import {forwardRef} from "react"
import PageWrapper from "../components/PageWrapper"
import bg from "../assets/images/her/photo6.jpeg"

const Personality=forwardRef((props,ref)=>(

<PageWrapper
ref={ref}
title="Personality"
background={bg}
pageNumber="6"
>

<p>
            If there is one thing I have learned about myself, it is that I am
            difficult to place into one category. I am not simply an introvert,
            extrovert, homebody, or outgoing person. I adapt.
        </p>

        <p>
            I used to think I understood myself completely, but as I have grown
            older, I realized there are many versions of me depending on where
            I am, who I am around, and what stage of life I am in. I am someone
            who can enjoy quiet time indoors gaming, coding, relaxing, and
            keeping to myself, but I also have another side that enjoys being
            outside, attending events, exploring places, and creating memories.
        </p>

        <p>
            I can be quiet at first, observant, and someone who takes time to
            understand people and situations. But once I am comfortable, a
            different side appears. I enjoy conversations, laughing, sharing
            experiences, and connecting with people on a real level.
        </p>

        <p>
            My experiences growing up taught me independence very early in life.
            Because of that, I value loyalty, effort, respect, and genuine
            connections. I do not easily forget how people treat me, whether
            positively or negatively, because experiences shape people.
        </p>

        <p>
            I believe I am still learning who I am. Every new experience,
            person, place, and challenge introduces me to another side of
            myself that I did not know existed.
        </p>

        <p>
            So maybe my personality is not one thing. Maybe I am a collection
            of different experiences, different environments, and different
            versions of myself that are still growing.
        </p>

</PageWrapper>

))

export default Personality