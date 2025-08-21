import React, { useEffect } from 'react'
import './OrderParcels.css'

const OrderParcels = (props) => {

    let parcel = ''
    let envelope = ''
    if (props.parcel.parcelType === 'parcel') {
        parcel = <div className="row">
            <div className="col-3">
                {'بسته'}
            </div>
            <div className="col-3">
                {props.parcel.length} {"*"} {props.parcel.width} {"*"} {props.parcel.height}
            </div>
        </div>
    } else {
        envelope = <div className="row">
            <div className="col-3">
                {'پاکت'}
            </div>
            <div className="col-3">
                {props.parcel.weight} {"کیلوگرمی"}
            </div>
        </div>
    }
    return (
        <div className="OrderPrclFadeIn">
            <div className="row mb-4 justify-content-center">
                <div className="OrderPrclContainer">
                    {parcel}
                    {envelope}
                </div>
            </div>
        </div>
    )
}

export default OrderParcels