import React from 'react'
import { assets } from '../assets/frontend_assets/assets'

function Hero() {
  return (
    <section className='border-2 mb-8 border-black/10 flex flex-col gap-2'>
        {/* left side */}
      <article className=' flex flex-col gap-[0.3rem] text-zinc-600 p-3'>
       <header className=' text-2xl'> --- OUR BEST SELLERS</header>
        <h2 className=' text-4xl font-semibold'>Latest Arrivals</h2>
        <p className=' text-2xl'>Shope Now ----</p>
      </article>
      {/* right side */}
        <img src={assets.hero_img} alt='hero image' fetchPriority='high'/>
    </section>
  )
}

export default Hero
