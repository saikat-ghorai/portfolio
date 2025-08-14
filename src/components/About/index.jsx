import "./About.css"
import Hole from "../../ui/Hole"
import { skills } from "../../assets/data"
import CardUi from "../../assets/CardUi"

const About = () => {
    return (
        <section id="about">
            <div className="card section__wrapper">
                <Hole />
                <div className="column left-column">
                    <div className="skills__container">
                        {
                            skills.map((skill, index) => (
                                <div className="skill__group" key={{ index }}>
                                    {
                                        skill.data.map((list, key) => (
                                            <div className="blur__overlay skill" key={key}>
                                                <div className="skill__logo">
                                                    {list.logo}
                                                </div>
                                            </div>
                                        ))
                                    }
                                </div>
                            ))
                        }
                    </div>
                    <CardUi className="card__ui-item" color={"var(--color-primary)"} />
                </div>
                <div className="column right-column">
                    <h2 className="shine">About Me</h2>
                    <h1 className="title">I'm <span className="color__primary">Saikat Ghorai</span></h1>
                    <p className="text__muted description">
                        Experienced web-developer based on India. I have rich experience in developing backend. I love solving problems and building things that work smoothly behind the scenes. While I focus more on backend development, I still enjoy adding a touch of frontend magic to my projects.
                    </p>
                </div>
            </div>
        </section>
    )
}

export default About