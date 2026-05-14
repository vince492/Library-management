import React, { useContext, useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import './navbar.css'

// Importing all Navbar data's i.e. title,logo,links,etc
import navbarData from './navbardata'

// Conditionally rendering links based on user's login info
import UserLogin from './UserIsLoggedIn'
import UserSignin from './UserIsNotLoggedIn'

// navbar search option
import NavbarSearch from './NavbarSearch'

// Animated logo component
import LogoComponent from './LogoComponent'

import { useLoginState } from '../../LoginState'

const Navbar = () => {
  const [isLoggedin, setIsLoggedin] = useState(false)

  const userLoginState = useLoginState()

  const { navbarLinks, navbarTitle } = navbarData

  return (
    <nav className='navbar navbar-expand-xl '>
      <div className='container-fluid'>
        <Link to='/' className='a navbar-logo-link'>
          <LogoComponent />
        </Link>

        <button
          id='navbar-mobileview-btn'
          className='navbar-toggler'
          type='button'
          data-bs-toggle='collapse'
          data-bs-target='#navbarSupportedContent'
          aria-controls='navbarSupportedContent'
          aria-expanded='false'
          aria-label='Toggle navigation'
        >
          <span className='navbar-toggler-icon' />
        </button>

        <div className='collapse navbar-collapse' id='navbarSupportedContent'>
          <ul className='navbar-nav mb-2 mb-lg-0 justify-content-end fs-5'>
            {navbarLinks.map((link, index) => {
              const { name, url } = link
              return (
                <li className='nav-item' key={index}>
                  <Link to={url} className='nav-link'>
                    {name}
                  </Link>
                </li>
              )
            })}
            {/* {isLoggedin ? <UserLogin /> : <UserSignin />} */}
            {userLoginState.userLogState ? <UserLogin /> : <UserSignin />}
          </ul>

          {/* NAV BAR SEARCH  */}
          {/* <NavbarSearch></NavbarSearch> */}
        </div>
      </div>
    </nav>
  )
}

export default Navbar
