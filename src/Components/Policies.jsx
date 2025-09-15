import { assets } from '../assets/frontend_assets/assets'
import PolicyBadge from './PolicyBadge'

function Policies() {
  return (
    <section className='my-8'>
      <PolicyBadge img={assets.exchange_icon} policyName='Easy exchangePolicy' policyDescription='We offer hassle free exchange policy'/>
       <PolicyBadge img={assets.quality_icon} policyName='7 days return Policy' policyDescription='We provide 7 days free return policy'/>
        <PolicyBadge img={assets.support_img} policyName='Best Customer Support' policyDescription='We provide 24/7 customer support'/>
    </section>
  )
}

export default Policies
