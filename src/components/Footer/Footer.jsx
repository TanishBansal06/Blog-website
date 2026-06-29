import React from 'react'
import { Link } from 'react-router-dom'
import Logo from '../Logo'

function Footer() {
    const linkGroups = [
        {
            title: 'Explore',
            links: [
                { label: 'Home', to: '/' },
                { label: 'All Posts', to: '/all-posts' },
                { label: 'Write Post', to: '/add-post' },
            ],
        },
        {
            title: 'Account',
            links: [
                { label: 'Login', to: '/login' },
                { label: 'Sign Up', to: '/signup' },
            ],
        },
    ]

  return (
    <footer className="bg-slate-950 text-slate-200">
            <div className="mx-auto grid max-w-7xl gap-10 px-4 py-12 lg:grid-cols-[1.4fr_1fr_1fr]">
                <div>
                    <Logo width="160px" variant="light" />
                    <p className="mt-4 max-w-md text-sm leading-6 text-slate-400">
                        A calmer place for ideas, tutorials, notes, and stories worth keeping.
                    </p>
                    <Link
                        to="/add-post"
                        className="mt-6 inline-flex rounded-md bg-cyan-400 px-4 py-2 text-sm font-bold text-slate-950 transition hover:bg-cyan-300"
                    >
                        Start writing
                    </Link>
                </div>

                {linkGroups.map((group) => (
                    <div key={group.title}>
                        <h3 className="text-sm font-bold uppercase tracking-normal text-white">
                            {group.title}
                        </h3>
                        <ul className="mt-4 space-y-3">
                            {group.links.map((link) => (
                                <li key={link.label}>
                                    <Link
                                        to={link.to}
                                        className="text-sm font-medium text-slate-400 transition hover:text-cyan-300"
                                    >
                                        {link.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>
                ))}
            </div>

            <div className="border-t border-white/10">
                <div className="mx-auto flex max-w-7xl flex-col gap-3 px-4 py-5 text-sm text-slate-500 md:flex-row md:items-center md:justify-between">
                    <p>&copy; 2026 MegaBlog. All rights reserved.</p>
                    <p>Built for people who still like reading good posts.</p>
                </div>
            </div>
        </footer>
  )
}

export default Footer
