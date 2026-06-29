import React from 'react'

function Logo({width = '100px', variant = 'dark'}) {
  const textColor = variant === 'light' ? 'text-white' : 'text-slate-950'
  const subTextColor = variant === 'light' ? 'text-slate-300' : 'text-slate-600'

  return (
    <div
      className='inline-flex items-center gap-2 text-slate-950'
      style={{ width }}
    >
      <span className='flex h-9 w-9 shrink-0 items-center justify-center rounded-md bg-cyan-400 text-base font-black text-slate-950 shadow-sm'>
        M
      </span>
      <span className='min-w-0 text-left leading-tight'>
        <span className={`block text-base font-bold tracking-normal ${textColor}`}>MegaBlog</span>
        <span className={`block text-xs font-medium tracking-normal ${subTextColor}`}>Write. Read. Share.</span>
      </span>
    </div>
  )
}

export default Logo
