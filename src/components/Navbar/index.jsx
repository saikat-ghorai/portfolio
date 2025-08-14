import './Navbar.css'
import lightLogo from '../../assets/Light_logo.png'
import lLogo from '../../assets/L-logo.png'
import { FaTimes } from "react-icons/fa";
import { menu } from '../../assets/data';
import { Link, animateScroll as scroll } from 'react-scroll';
import { IoDownloadSharp } from "react-icons/io5";
import { FaBarsStaggered } from "react-icons/fa6";
import { useState } from 'react';

const Navbar = () => {
    const [ showSidebar, setShowSidebar ] = useState(false);

    return (
        <nav className="card flex__center navbar">
            {showSidebar && (<div className='aside__overlay'  onClick={() => setShowSidebar(!showSidebar)} />)}
            <div className="flex__center logo" onClick={() => scroll.scrollToTop({duration:500})}>
                <img src={lightLogo} alt='logo' />
            </div>
            <aside className={`flex__center sidebar ${showSidebar && "visible"}`}>
                <div className="flex sidebar__top">
                    <img src={lLogo} className='short__img' alt='logo' />
                    <span className="icon__container close__btn" onClick={() => setShowSidebar(!showSidebar)}>
                        <FaTimes />
                    </span>
                </div>
                <div className="flex sidebar__middle">
                    {menu.map((list, index) => (
                        <Link to={list.name.toLowerCase()} spy={true} smooth={true} offset={-70} duration={500} className='tab' activeClass='btn__shine' key={index}>{list.name}</Link>
                    ))
                    }
                </div>
            </aside>
            <div className="flex__center buttons__wrapper">
                <Link to='downloadResume' className='btn flex__center hire__btn'>
                    Resume
                    <div className='flex__center icon'>
                        <IoDownloadSharp />
                    </div>
                </Link>
                <FaBarsStaggered className='menu' onClick={() => setShowSidebar(!showSidebar)} />
            </div>
        </nav>
    )
}

export default Navbar