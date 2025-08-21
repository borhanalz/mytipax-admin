import React from 'react'
import './Pickup.css'
import Times from './Times/Times'

const pickup = (props) => {
    const pickupClass = props.active ? "PickupSelected" : "Pickup"
    const change = (event, id) => {
        props.changePickup(event, id)
    }
    const disabled = props.pickup.times.length == 0 ? "PickupDisabled" : ''
    return (
        <div className={["PickupCntnr", disabled].join(' ')} onClick={(event) => change(event, props.pickup.id)}>
            <div className={pickupClass}>

                <label className="container">
                    <input type="radio" checked={props.active} />
                    <span className="checkmark"></span>
                </label>
                <div>{props.pickup.description}</div>

            </div>
        </div>
    )
}

export default pickup