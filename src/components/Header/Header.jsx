import React, { useState } from 'react'
import {Container, Logo, LogoutBtn} from '../index'
import { Link } from 'react-router-dom'
import {useSelector} from 'react-redux'
import HeaderNavItem from './HeaderNavItem'

function Header() {
  const authStatus = useSelector((state) => state.auth.status)
  const [menuOpen, setMenuOpen] = useState(false)

  const navItems = [
    {
      name: 'Home',
      slug: "/",
      active: true
    }, 
    {
      name: "Login",
      slug: "/login",
      active: !authStatus,
  },
  {
      name: "Signup",
      slug: "/signup",
      active: !authStatus,
  },
  {
      name: "All Posts",
      slug: "/all-posts",
      active: authStatus,
  },
  {
      name: "Add Post",
      slug: "/add-post",
      active: authStatus,
  },
  ]

  const activeNavItems = navItems.filter((item) => item.active)


  return (
    <header className='sticky top-0 z-40 border-b border-slate-700 bg-slate-950/95 shadow-lg shadow-slate-950/10 backdrop-blur'>
      <Container>
        <nav className='flex min-h-16 items-center justify-between gap-4'>
          <Link to='/' onClick={() => setMenuOpen(false)} className='shrink-0'>
            <Logo width='150px' variant='light' />
          </Link>

          <ul className='ml-auto hidden items-center gap-2 md:flex'>
            {activeNavItems.map((item) => (
              <li key={item.name}>
                <HeaderNavItem to={item.slug}>{item.name}</HeaderNavItem>
              </li>
            ))}
            {authStatus && (
              <li>
                <LogoutBtn />
              </li>
            )}
          </ul>

          <button
            type='button'
            className='inline-flex h-10 w-10 items-center justify-center rounded-md border border-white/10 text-slate-100 transition hover:bg-white/10 md:hidden'
            onClick={() => setMenuOpen((open) => !open)}
            aria-label='Toggle menu'
            aria-expanded={menuOpen}
          >
            <span className='sr-only'>Menu</span>
            <span className='flex w-5 flex-col gap-1'>
              <span className='h-0.5 rounded bg-current'></span>
              <span className='h-0.5 rounded bg-current'></span>
              <span className='h-0.5 rounded bg-current'></span>
            </span>
          </button>
        </nav>

        {menuOpen && (
          <div className='pb-4 md:hidden'>
            <ul className='grid gap-2 border-t border-white/10 pt-4'>
              {activeNavItems.map((item) => (
                <li key={item.name}>
                  <HeaderNavItem to={item.slug} onClick={() => setMenuOpen(false)}>
                    {item.name}
                  </HeaderNavItem>
                </li>
              ))}
              {authStatus && (
                <li>
                  <LogoutBtn className='w-full justify-center' />
                </li>
              )}
            </ul>
          </div>
        )}
        </Container>
    </header>
  )
}

export default Header
