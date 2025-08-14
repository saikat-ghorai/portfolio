import "./Footer.css"
import { menu } from "../../assets/data"
import { Link } from 'react-scroll';
import SocialHandles from "../../ui/SocialHandles";

const Footer = () => {
    return (
        <footer>
            <div className="section__wrapper">
                <ul className="flex__center nav">
                    {
                        menu.map((list, index) => (
                            <Link to={list.name.toLowerCase()} smooth={true} duration={500} className='nav__item' key={index}>{list.name}</Link>
                        ))
                    }
                </ul>
                <SocialHandles />
                <div className="copyright">
                    <h3>Copyright &copy; All right reserved</h3>
                </div>
            </div>
        </footer>
    )
}

export default Footer