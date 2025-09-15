import React from 'react'
import { products } from '../assets/frontend_assets/assets'

function CollectionCard({cardsCount, collectionType, CollectionDescription}) {
  const spaceIndex = collectionType.indexOf(" ")
  const firstSlice = collectionType.slice(0, spaceIndex)
  const lastSlice = collectionType.slice(spaceIndex + 1)

  return (
        <section className='flex flex-col gap-6 text-gray-700 items-center my-20'>
        {/* top section */}
      <div className='flex flex-col gap-4 text-center'>
        <h2 className='text-3xl'>{firstSlice} <span className='font-semibold'>{lastSlice} --</span></h2>
        <p>{CollectionDescription}</p>
      </div>

      {/* bottom section */}
      <div className='grid grid-cols-2 gap-8'>
            {
                products.slice(0, cardsCount).map((product, index)=>{
                    return (
                            <div key={index} className='flex flex-col gap-4'>
                                <img src={product.image[0]} alt={product.name}/>
                                <div className='font-semibold text-sm flex flex-col gap-1'>
                                    <p className=' leading-4'>{product.name}</p>
                                    { !(cardsCount === 4  && index > 1) && <p>${product.price}</p>}
                                </div>
                            </div>
                    )
                })
            }
      </div>
    </section>
)}

export default CollectionCard
