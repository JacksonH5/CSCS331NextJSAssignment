import React, {useState} from "react"
/*import "./SearchBar.css" */



const SearchBar = (props) => {
    const [searchValue, SetSearchValue] = useState("")

    const handleInputChange = (event) => {
        SetSearchValue(event.target.value)
    }

    const handleClearClick = () => {
        SetSearchValue("")
    }

    const filterProducts = props.products.filter((product) => {
        return product[0].includes(searchValue)
    })

    const shouldDisplayButton = searchValue.length > 0

    return (
    <div>
        <input type="text" value={searchValue} onChange={handleInputChange} />
        {shouldDisplayButton && <button onClick={handleClearClick}>clear</button>}

        <table>
            <tr>
                <th>Name</th>
                <th>Price</th>
                <th>Picture</th>
            </tr>
            {filterProducts.map((product) => {
            return <tr>
                        <td>{product[0]}</td>
                        <td>{product[1]}</td>
                        <td><img src={product[2]} style={{width: "20px", height: "20px"}} alt="the product"/></td>
                    
                    </tr>
            })}
            

        </table>
    </div>
)

}



export default SearchBar