import CollectionCard from "./CollectionCard"

function Collection() {
  return (
    <>
      <CollectionCard cardsCount={6} collectionType='Latest Collection' CollectionDescription='Shop smarter with quality products, exclusive deals, and fast delivery.'/>
      <CollectionCard cardsCount={4} collectionType='Best Sellers' CollectionDescription='Simple setup, low fees, and powerful tools to grow your online business.'/>
    </>
  )
}

export default Collection
