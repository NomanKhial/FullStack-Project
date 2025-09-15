import Navbar from '../Components/Navbar'
import Hero from '../Components/Hero'
import Collection from '../Components/Collection'
import Policies from '../Components/Policies'
import Neswsletter from '../Components/Neswsletter'

function Home() {
  return (
    <div className=''>
      <Navbar/>
      <Hero/>
      <Collection/>
      <Policies/>
      <Neswsletter/>
    </div>
  )
}

export default Home
