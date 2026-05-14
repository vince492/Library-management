const navbarTitle = 'ReadHub'

// Logo is now handled by LogoComponent with animation
// const navbarImage = `/book-min.png`

const navbarLinks = [
  {
    name: 'Home',
    url: '/',
  },
  {
    name: 'Books',
    url: '/books',
  },
  {
    name: 'About Us',
    url: '/about',
  },
  // {
  //  name : '',
  //  url : ''
  // },
]

const navbarLinksNotAuthenticated = [
  {
    name: 'Login',
    url: '/login',
  },
  {
    name: 'Signup',
    url: '/signup',
  },
]

const navbarLinksIsAuthenticated = [
  {
    name: 'Profile',
    url: '/profile',
  },
  // {
  //   name: 'Logout',
  //   url: '/logout',
  // },
]

export default {
  navbarLinks,
  navbarTitle,
  navbarLinksNotAuthenticated,
  navbarLinksIsAuthenticated,
}
