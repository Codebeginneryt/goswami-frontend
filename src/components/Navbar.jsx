import { Link, useLocation, useNavigate } from 'react-router-dom'
import { useEffect, useState } from 'react'

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false)
  const location = useLocation()
  const navigate = useNavigate()

  const handleNavClick = (e, targetId) => {
    e.preventDefault()

    if (location.pathname === '/') {
      document.querySelector(targetId)?.scrollIntoView({ behavior: 'smooth' })
    } else {
      navigate('/')
      setTimeout(() => {
        document.querySelector(targetId)?.scrollIntoView({ behavior: 'smooth' })
      }, 300)
    }

    setIsOpen(false)
  }

  useEffect(() => {
    setIsOpen(false)
  }, [location.pathname])

  return (
    <nav className="sticky top-0 z-[50] bg-white shadow">
      <div className="mx-auto max-w-7xl px-4">
        <div className="flex h-16 items-center justify-between">
          {/* LOGO */}
          <Link to="/" className="flex items-center">
            <img src="/assets/img/logo1.png" alt="logo" className="h-20 w-auto" />
          </Link>

          {/* DESKTOP MENU */}
          <div className="hidden lg:flex items-center gap-8">
            <button
              onClick={(e) => handleNavClick(e, '#destinations')}
              className="text-gray-700 hover:text-blue-600 font-medium"
            >
              Locations
            </button>
            <button
              onClick={(e) => handleNavClick(e, '#packages')}
              className="text-gray-700 hover:text-blue-600 font-medium"
            >
              Packages
            </button>
            <button
              onClick={(e) => handleNavClick(e, '#activities')}
              className="text-gray-700 hover:text-blue-600 font-medium"
            >
              Activities
            </button>
          </div>

          {/* DESKTOP RIGHT */}
          <div className="hidden lg:flex items-center gap-3">
            <button className="text-gray-600 hover:text-blue-600">
              Support
            </button>
            <Link
              to="/admin/login"
              className="border border-blue-600 text-blue-600 px-4 py-1.5 rounded hover:bg-blue-600 hover:text-white transition"
            >
              Admin
            </Link>
          </div>

          {/* MOBILE TOGGLE */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="lg:hidden text-gray-700 focus:outline-none"
          >
            <svg
              className="h-6 w-6"
              fill="none"
              stroke="currentColor"
              strokeWidth={2}
              viewBox="0 0 24 24"
            >
              {isOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* MOBILE MENU */}
      {isOpen && (
        <div className="lg:hidden bg-white shadow-md">
          <div className="flex flex-col gap-4 px-6 py-4">
            <button
              onClick={(e) => handleNavClick(e, '#destinations')}
              className="text-gray-700 text-left"
            >
              Locations
            </button>
            <button
              onClick={(e) => handleNavClick(e, '#packages')}
              className="text-gray-700 text-left"
            >
              Packages
            </button>
            <button
              onClick={(e) => handleNavClick(e, '#activities')}
              className="text-gray-700 text-left"
            >
              Activities
            </button>

            <hr />

            <button className="text-gray-600 text-left">Support</button>

            <Link
              to="/admin/login"
              className="border border-blue-600 text-blue-600 px-4 py-2 rounded text-center"
            >
              Admin
            </Link>
          </div>
        </div>
      )}
    </nav>
  )
}

export default Navbar
