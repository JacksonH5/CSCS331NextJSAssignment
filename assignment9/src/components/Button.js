import React, { useState, useEffect } from "react"

const Button = (props) => {
    const [currentCount, setCurrentCount] = useState(0)

    const handleClick = () => {
        setCurrentCount(currentCount + props.incrementBy)
    }

    const divStyle = {
        background: props.buttonColor,
        border: "1px solid black",
        width: "30px"
    }

    useEffect(() => {
        if (currentCount > 10) {
            setCurrentCount(0)
        }
    },[currentCount])

    return (
        <div style={divStyle}>
            <button onClick={handleClick}>+{props.incrementBy}</button>
            <div>{currentCount}</div>
        </div>
    )
}

export default Button