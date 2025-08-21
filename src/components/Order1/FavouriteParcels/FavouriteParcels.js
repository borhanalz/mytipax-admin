import React from 'react'
import './FavouriteParcels.css'

const FavouriteParcels = (props) => {
    return (
        <div className="FavPrclsParcel" onClick={props.clicked} dir="rtl">
            <div className="FavPrclsContainer">
                <div className="FavPrclsContent">
                    {props.info.displayName}
                </div>
            </div>
        </div>
    )
}
export default FavouriteParcels