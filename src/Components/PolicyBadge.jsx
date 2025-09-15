import React from 'react'

function PolicyBadge({img, policyName, policyDescription}) {
  return (
    <article className='flex flex-col items-center gap-4 mb-10 text-center'>
        <img className='w-10 h-10' src={img}/>
       <div className='text-gray-600'>
         <p>{policyName}</p>
        <p>{policyDescription}</p>
       </div>
    </article>
  )
}

export default PolicyBadge
