import { NavLink, useLocation } from 'react-router-dom';
import { useEffect } from 'react';
import '../styles/app-level-components.css'

export const Banner = () => {
    return(
        <div className='banner-container'>

            <div className='banner-title-box'>
                <h1> The Dev Depositorium</h1>
                <h4> By:  FirstName LastName</h4>
            </div>
            
            
            <nav className='nav-links'>
                <NavLink className={({ isActive }) => (isActive ? 'nav-active' : undefined)} to="/">Home</NavLink> 
                <NavLink className={({ isActive }) => (isActive ? 'nav-active' : undefined)} to="/projects">Projects</NavLink>
                <NavLink className={({ isActive }) => (isActive ? 'nav-active' : undefined)} to="/about">About Me</NavLink>
                <NavLink className={({ isActive }) => (isActive ? 'nav-active' : undefined)} to="/contact">Contact</NavLink>
            </nav>
        </div>

    );
};

export const ScrollToTop = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [pathname]);

  return null;
};