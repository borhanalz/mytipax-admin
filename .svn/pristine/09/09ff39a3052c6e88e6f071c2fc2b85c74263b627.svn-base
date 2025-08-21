import React, { useState } from 'react'
import Parcel from './Parcel/Parcel'
import './ParcelList.css'
import { Redirect } from 'react-router-dom'
import Button from '../../UI/Button/Button'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faTrash } from '@fortawesome/free-solid-svg-icons'
import Edit from '@material-ui/icons/Edit'

const ParcelList = (props) => {


    const [redirectOrder, setRdirectOrder] = useState(false)

    const registerOrder = (event) => {
        setRdirectOrder(true)
    }
    const prcs = props.parcel.map(pr => {
        return pr
    })
    const parcels = prcs.map(p => {
        return <Parcel key={p.id} parcel={p} />
    })
    const deleteFavParcel = (event) => {
        props.deleteFavParcel(props.favId)
    }
    const editParcel = (event) => {
        props.editParcel(props.favId)
    }
    const path = 'REGISTERORDER' + '?favParcelId=' + props.favId
    let order = redirectOrder == true ? <Redirect to={path} /> : ''
    return (
        <div registerOrder={registerOrder} className="ParcelList">
            <div className="ParcelListHeader">
                <div className="col-10 text-right">
                    {props.name}
                </div>
                <div className="col-1 text-left">
                    <Edit onClick={editParcel} className="ParcelListIcon" />
                </div>
                <div className="col-1 text-left">
                    <FontAwesomeIcon onClick={deleteFavParcel} icon={faTrash} className="ParcelListIcon" />
                </div>
            </div>
            {parcels}
            <div className="row justify-content-center">
                <Button btnType="Success" clicked={registerOrder} >
                    ثبت سفارش
                </Button>
            </div>
            {order}
        </div>
    )
}

export default ParcelList