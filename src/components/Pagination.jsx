import React from 'react'

function Pagination({nextpage, prevpage, pageNo}) {
  return (
    <div className='bg-red-900/50 p-4 mt-8 w-full flex justify-center '>
        <div className='px-8 cursor-pointer' onClick={prevpage}><i class="fa-solid fa-arrow-left"></i></div>
        <div>{pageNo}</div>
        <div className='px-8 cursor-pointer' onClick={nextpage} ><i class="fa-solid fa-arrow-right"></i></div>
    </div>
  )
}

export default Pagination