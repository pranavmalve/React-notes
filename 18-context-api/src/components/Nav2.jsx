import React from 'react'

const Nav2 = (props) => {
    return (
        <div>
            <h4>Home</h4>
            <h4>About </h4>
            <h4>contact</h4>
            <h4>Services</h4>
            <h4>{props.theme}</h4>



        </div>
    )
}

export default Nav2