import React, { useEffect, useState } from "react"
import Button from "./Button"
import GitLink from "./GitLink"
import SearchBar from "./SearchBar"

const App = () => {
    const [productsState, setProductsState] = useState([])
    const [priceState, setPriceState] = useState([])
    const [pictureState, setPictureState] = useState([])

    useEffect(() => {
        fetch('https://fakestoreapi.com/products')
            .then(res=>res.json())   
            .then((productsArray) => {         
                const newProductsState = productsArray.map((product) => {
                    return [product.title,product.price,product.image]
                })
                const newPriceState = productsArray.map((product) => {
                    return product.price
                })
                const newPictureState = productsArray.map((product) => {
                    return product.id
                })
                
            setProductsState(newProductsState)
            setPriceState(newPriceState)
            setPictureState(newPictureState)
            })

    }, [])

    const hasProducts = productsState.length > 0

  return (
    <div>
        <Button incrementBy={1} buttonColor={"green"} />
        <Button incrementBy={2} buttonColor={"red"} />
        <GitLink />
        {hasProducts ? <SearchBar products={productsState} price={priceState} picture={pictureState} /> : "Loading Products..."}

    </div>
  )

}

export default App