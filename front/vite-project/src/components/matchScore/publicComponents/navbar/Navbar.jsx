import React, { useState } from 'react';
import { Home, Newspaper, Shield, BarChart3, User, LogIn } from 'lucide-react';
import './Navbar.scss'
import logo from '../../../../assets/fblogo.jpg'
import { useNavigate } from "react-router";


const Navbar = () => {
    const [activeNav, setActiveNav] = useState('Главная');
    const navigate = useNavigate()

    const navItems = [
        { name: 'Главная', icon: Home, path: '/home' },
        { name: 'Новости', icon: Newspaper, path: '/news' },
        { name: 'Клубы', icon: Shield, path: '/clubs' },
        { name: 'Статистики', icon: BarChart3, path: '/stats' }
    ];

    const handleClick = (item) => {
        setActiveNav(item.name)
        navigate(`${item.path}`)
    }

    return (
        <div className="navbar">
            <div className="navbarContainer">
                <div className="logo">
                    <div className="logoImgWrapper">
                        <img 
                            className="logoImg" 
                            src={logo} 
                            alt="Football Day Logo" 
                        />
                        <div className="logoGlow"></div>
                    </div>
                    <div className="logoText">
                        <p>Football Day</p>
                        <span className="logoSubtext">Твой футбольный мир</span>
                    </div>
                </div>

                <div className="navs">
                    {navItems.map((item) => {
                        const Icon = item.icon;
                        return (
                            <div 
                                key={item.name}
                                className={`nav ${activeNav === item.name ? 'active' : ''}`}
                                onClick={() => handleClick(item)}
                            >
                                <Icon size={20} className="navIcon" />
                                <span>{item.name}</span>
                            </div>
                        );
                    })}
                </div>

                <div className="profile">
                    <button className="profileBtn">
                        <LogIn size={18} />
                        <span>Авторизоваться</span>
                    </button>
                </div>
            </div>


        </div>
    );
};

export default Navbar;