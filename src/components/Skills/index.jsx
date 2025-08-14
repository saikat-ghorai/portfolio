import "./Skills.css"
import { skillsTabData } from "../../assets/data"
import SkillCard from "../../ui/SkillCard"

const Skills = () => {
    return (
        <section id="skills">
            <div className="section__wrapper">
                <div className="section__header">
                    <h2 className="shine">Skills</h2>
                </div>
                <div className="skill__container">
                    {
                        skillsTabData.map((list, index) => (
                            <SkillCard {...list} key={index} />
                        ))
                    }
                </div>
            </div>
        </section>
    )
}

export default Skills