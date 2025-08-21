import React from 'react'
import './Parcel.css'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faBox, faEnvelope } from '@fortawesome/free-solid-svg-icons'

        const Parcel = (props) => {
    const parcel = props.parcel
    const parcelType = parcel.parcelType
    return (
            <div className="FinalOrderParcel">
                <div className="row">
                    <div className="col-1 small-orders-prcls-col">
                        {parcelType == "PACKAGE" ? <FontAwesomeIcon icon={faBox} className="prcl-icon" /> : <FontAwesomeIcon icon={faEnvelope} className="prcl-icon" />}&ensp;&ensp;&ensp;
                        {parcel.count}
                    </div>
                    <div className="col-1 small-orders-prcls-col">
                        {parcelType == "PACKAGE" ? 'بسته' : 'پاکت'}
                    </div>
                    <div className="col-1 small-orders-prcls-col">
                        به ارزش:
                    </div>
                    <div className="col-3 small-orders-prcls-col">
                        {parcel.value.replace(/\B(?=(\d{3})+(?!\d))/g, ",")} تومان
                    </div>
                    <div className="col-1 small-orders-prcls-col">
                        به وزن:
                    </div>
                    <div className="col-1 small-orders-prcls-col">
                        {parcel.weight}
                    </div>
                    <div className="col-1 small-orders-prcls-col">
                        {parcelType == "PACKAGE" ?
                                    'با ابعاد:'
                                    : ''
                        }
                    </div>
                    <div className="col-2 small-orders-prcls-col">
                        {parcelType == "PACKAGE" ?
                                    parcel.length + '*' + parcel.width + '*' + parcel.height
                                    : ''
                        }
                    </div>
                </div>
            </div>
            )
}

export default Parcel