import resume from "../../assets/resume.pdf"
const Footer = () => {
    const year = new Date().getFullYear()

    return (
        <div className="container p-3 font-mono tracking-wide flex flex-col justify-center items-center gap-5 WeekSitting text-ink-soft dark:text-ink-soft-dark">
            <p>©{year} Amusa Abdullah. All rights reserved.</p>
            <div className="p-4 flex gap-2 items-center">
                <button  className="rounded-xl font-mono p-2 text-sm border w-fit text-ink-dark bg-line border-line dark:bg-surface-2-dark  dark:border-ink-soft tracking-wider flex justify-center items-center gap-2">
                    <a href={resume}>
                        Download Resume
                    </a>
                </button>
            </div>
        </div>
    )
}

export default Footer
