import React from 'react'
import './Times.css'

const times = (props) => {
    const timeClass = props.active ? "TimeCntnrSelected" : "TimeCntnr"
    const change = (event, id) => {
        props.changePickupTime(event, id)
    }

    return (
        <div className="row justify-content-center" onClick={(event) => change(event, props.time.id)}>
            <div className={timeClass}>
                <div className="Time">
                    {props.time.description}
                </div>
            </div>
        </div>
    )
}

export default times