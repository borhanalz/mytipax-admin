import React from 'react'
import './FavouriteParcel.css'

const FavouriteParcel = (props) => {
    return (
        <div className="FavPrclParcel" onClick={props.clicked}>
            <div className="FavPrclContainer">
                <div className="FavPrclContent">
                    {props.parcel.displayName}
                </div>
            </div>
        </div>
    )
}

export default FavouriteParcel