import AboutText from "./AboutText"
import CareerLog from "./CareerLog"

const About = () => {
    return (
            <div className="container  p-5 itemSpan items-center pt-30 flex flex-col gap-10 WeekSitting">
                <AboutText />
                <CareerLog />
            </div>
    )
}

export default About
