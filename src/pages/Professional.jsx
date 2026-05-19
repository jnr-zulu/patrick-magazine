import {forwardRef} from "react"
import PageWrapper from "../components/PageWrapper"
import bg from "../assets/images/her/photo2.jpg"

const Professional=forwardRef((props,ref)=>(

<PageWrapper
ref={ref}
title="Professional Self"
background={bg}
pageNumber="3"
>

<p>

        <p>
            Hi, I'm <strong>Patrick-Jnr Zulu</strong>, a passionate software developer,
            educator, and lifelong learner with a strong background in Information
            Technology and Software Engineering. I enjoy creating meaningful digital
            experiences, solving real-world problems through technology, and helping
            others grow through education.
        </p>

        <p><br></br>
            I completed my Bachelor of Science Honours in Information Technology,
            specializing in Software Engineering, and have continued expanding my
            knowledge across software development, Python, data-focused technologies,
            and research. My journey combines technical expertise with a passion
            for teaching and mentorship.
        </p>

        <p><br></br>
            Beyond coding, I am someone who values growth, discipline, leadership,
            and continuous improvement. I enjoy challenging myself, learning new
            technologies, and finding better ways to inspire and engage people.
            Whether I am building applications, teaching students, or conducting
            research, I aim to create a positive impact wherever I contribute. Cause
            my only competition is the person I was yesterday, and it create a better life
            for the people who will come after me. Ngisho from me not people I do not not know.
            I am not Jesus
        </p>

        <p><br></br>
            I believe technology is not only about writing code but it is about
            creating solutions, empowering people, and turning ideas into reality.
        </p>

</p>

</PageWrapper>

))

export default Professional