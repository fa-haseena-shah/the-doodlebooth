import React from 'react'
import Link from 'next/link'

type DbTitleProps = {
  size?: 'default' | 'small'
}

export const DbTitle = ({ size = 'default' }: DbTitleProps) => {
  const isSmall = size === 'small'

  return (
    <Link href="/">
      <div className={`${isSmall ? 'text-[20px] tracking-[2px] mt-5' : 'text-3xl md:text-4xl lg:text-4xl tracking-[5px]'} text-stone-800 [-webkit-text-stroke:2px_#292524]`}>
        <span className='font-fa'>DOOD</span>
        <span className={`font-cd-cursive ${isSmall ? '[-webkit-text-stroke:1.5px_#292524] tracking-[3px]' : '[-webkit-text-stroke:3px_#292524] tracking-[8px]'}`}>LEB</span>
        <span className='font-fa'>OOT</span>
        <span className={`font-send-flowers ${isSmall ? '[-webkit-text-stroke:2px_#292524] text-l text-center' : '[-webkit-text-stroke:3.5px_#292524] text-4xl md:text-5xl lg:text-5xl'}`}>H</span>
      </div>
    </Link>
  )
}
