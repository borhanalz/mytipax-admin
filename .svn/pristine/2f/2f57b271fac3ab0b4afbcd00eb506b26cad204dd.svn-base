import React from 'react'
import './Contact.css'

        const contact = (props) => {
    console.log(props.info)
    return (
            <div className="OrderContact" onClick={props.clicked}>
                <div className="OrderContactContainer">
                    <div className="OrderContactContent">
                        {props.info.displayName != null && props.info.displayName != '' ? props.info.displayName : (props.info.name + ' ' + props.info.lastName)}
                    </div>
                </div>
            </div>
            )
}

export default contact