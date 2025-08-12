import './Navbar.css'
import lightLogo from '../../assets/Light_logo.png'

const Navbar = () => {
    return (
        <nav className="card flex__center navbar">
            <div className="flex__center logo">
                <img src={lightLogo} className="logo" alt='logo' />
            </div>
        </nav>
    )
}

export default Navbar