import React from 'react'
import { Link } from 'react-router-dom'
const HomeBottomText = () => {
  return (
    <div className='font-[font2] flex items-center justify-center gap-5'>
      <Link  className=' text-[6.5vw] leading-[5vw] border-3 border-white rounded-full px-14 pt-5  uppercase'> Project
      </Link>
      <Link className=' text-[6.5vw] leading-[5vw]  border-3 border-white rounded-full px-14 pt-5  uppercase' > Agence
      </Link>
    </div>
  )
}

export default HomeBottomText