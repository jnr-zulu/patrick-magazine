import {forwardRef} from "react"
import PageWrapper from "../components/PageWrapper"
import bg from "../assets/images/her/photo5.jpg"

const WhoIAm=forwardRef((props,ref)=>(

<PageWrapper
ref={ref}
title="Who Am I?"
background={bg}
pageNumber="2"
>

<p>

        <p>
            Now who I am personally... that one is hard to explain because,
            believe it or not, I do not really know myself anymore and hayi,
            not in a bad or concerning way.
        </p>

        <p>
            I used to think I was simply a homebody: someone who loved staying
            indoors, playing games, relaxing, and keeping to myself. But the
            way I was raised and the environments I grew up in made me realize
            I cannot be only that person. Cause I was a homebody because of how
            people (Family) but that's a long story.
        </p>

        <p>
            I am like a coin in a way. I have two sides that I show depending
            on where I am and who I am around. Actually, maybe I am a three-sided
            coin because I think only one person has truly seen and understood
            the real version of me, maybe even better than I understand myself.
            That person is Vuyo. I have spent more than 60% of my life with him,
            and because of that, he has seen sides of me that many people have not.
        </p>

        <p>
            I adapt depending on where I am and what environment I am in.
            One side of me loves attending car events, talking about cars,
            and being around that culture. Another side enjoys going out,
            attending events, concerts, and experiencing different things.
        </p>

        <p>
            More recently, I have realized that I want to explore more. I want
            to discover different places around Mpumalanga and other provinces,
            experience new environments, and try things outside of what I am
            used to.
        </p>

        <p>
            So maybe I am still figuring myself out. Maybe I am learning that
            who I am is bigger than the version of myself I used to believe in.
            And honestly, I think that journey of discovering different sides
            of myself is part of who I am too.
        </p>

</p>

</PageWrapper>

))

export default WhoIAm