
import './styles/Footer.css'
import { IoCallSharp } from "react-icons/io5";
import { MdPlace } from "react-icons/md";
import { TbMailPlus } from "react-icons/tb";
import footerContent from '../../api/footer.json'
import { NavLink } from 'react-router-dom';
import { memo } from 'react';

const Footer = memo(() => {

    const iconMap = {
        "IoCallSharp": <IoCallSharp />,
        "MdPlace": <MdPlace />,
        "TbMailPlus": <TbMailPlus />
    }

    return (
        <footer className="footer-section">
             <div className='container grid grid-three-cols'>
                {
                    footerContent.map(currContent => {
                        const {title, value, icon} = currContent

                        return (
                            <div className='footer-contact' key={title}>
                                <div className='icon'>{iconMap[icon]}</div>
                                <div className='footer-contact-text'>
                                    <p>{title}</p>
                                    <p>{value}</p>
                                </div>
                            </div>
                        )
                    })
                }

            </div>
            <div className='copyright-area'>
                <div className='container'>
                    <div className='grid grid-two-cols'>
                        <div className='copyright-text'>
                            <p>Copyright &copy; 2025, All Rights Reserved
                            <NavLink to="https://github.com/MUmair-Ali">M.Umair Ali</NavLink>
                            </p>
                        </div>
                        <div className='footer-menu'>
                            <ul>
                                <li><NavLink to='/'>Home</NavLink></li>
                                <li><NavLink to='/about'>About</NavLink></li>
                                <li><NavLink to='/recipes'>Recipes</NavLink></li>
                                <li><NavLink to='/contact'>Contact</NavLink></li>
                            </ul>
                        </div>
                    </div>
                </div>
            </div>
        </footer>
    )
})

export default Footer;