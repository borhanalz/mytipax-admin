import React from 'react'
import './Parcel.css'

const Parcel = (props) => {
    const parcel = props.parcel
    const parcelType = parcel.parcelType
    return (
        <div className="AllOrderParcel">
            <div className="row pl-2 pr-2">
                <div className="col-1 small-ord-prcl p-0">
                    {parcel.count}
                </div>
                <div className="col-2 small-ord-prcl p-0">
                    {parcelType == "PACKAGE" ? 'بسته' : 'پاکت'}
                </div>
                <div className="col-1 small-ord-prcl p-0">
                    به ارزش:
                </div>
                <div className="col-3 small-ord-prcl p-0">
                    {parcel.value.replace(/\B(?=(\d{3})+(?!\d))/g, ",")} تومان
                </div>
                <div className="col-1 small-ord-prcl p-0">
                    به وزن:
                </div>
                <div className="col-1 small-ord-prcl p-0">
                    {parcel.weight}
                </div>
                <div className="col-1 small-ord-prcl p-0">
                    نوع بسته بندی:
                </div>
                <div className="col-2 small-ord-prcl p-0">
                    {parcel.packageJetCaption}
                </div>
                <div className="col-1 small-ord-prcl p-0 mt-2">
                    {parcelType == "PACKAGE" ?
                        'با ابعاد:'
                        : ''
                    }
                </div>
                <div className="col-2 small-ord-prcl p-0 mt-2">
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