import './Experiences.css'
import { experiences } from "../../assets/data"
import ExperienceCard from '../../ui/ExperienceCard'

const Experiences = () => {
    return (
        <section id="experiences">
            <div className="section__wrapper">
                <div className="section__header">
                    <h2 className="shine">Experiences</h2>
                </div>
                <div className="experience__container">
                    {
                        experiences.map((list, index) => (
                            <ExperienceCard data={list} key={index} />
                        ))
                    }
                </div>
            </div>
        </section>
    )
}

export default Experiences