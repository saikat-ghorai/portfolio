import "./Header.css"
import HeaderTitle from "../../ui/HeaderTitle"
import profilePic from "../../assets/home-img.png"
import CodeBlock from "../../ui/CodeBlock"
import SocialHandles from "../../ui/SocialHandles"
import BreathCircle from "../../ui/BreathCircle"

const Header = () => {
    const code = `const developer = {
        firstName: "Saikat",
        lastName: "Ghorai",
        hoby: repeat = () => {
            // eat()
            // sleep()
            // code()
            //repeat()
        }
    }`

    return (
        <header id="header">
            <BreathCircle />
            <div className="section__wrapper">
                <div className="grid upper">
                    <div className="column">
                        <HeaderTitle />
                    </div>
                    <div className="column">
                        <img src={profilePic} className="profile__photo" alt="Profile Picture" />
                    </div>
                </div>
                <div className="card grid lower">
                    <CodeBlock language={"javascript"} code={code} />
                    <div>
                        <p className="text__muted description">Want to use my skills in backend development and API engineering to build fast, secure, and reliable applications. My goal is to keep learning new technologies, and work on projects that help people and make a real difference.</p>
                        <SocialHandles />
                    </div>
                </div>
            </div>
        </header>
    )
}

export default Header