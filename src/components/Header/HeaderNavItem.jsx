import React from 'react'
import { NavLink } from 'react-router-dom'

function HeaderNavItem({ to, children, onClick }) {
  return (
    <NavLink
      to={to}
      end={to === '/'}
      onClick={onClick}
      className={({ isActive }) =>
        `inline-flex w-full items-center justify-center rounded-md px-4 py-2 text-sm font-medium transition duration-200 md:w-auto ${
          isActive
            ? 'bg-white text-slate-950 shadow-sm'
            : 'text-slate-200 hover:bg-white/10 hover:text-white'
        }`
      }
    >
      {children}
    </NavLink>
  )
}

export default HeaderNavItem
