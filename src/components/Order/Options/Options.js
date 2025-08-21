import React, { useEffect, useState } from 'react'
import './Options.css'
import Option from './Option/Option'
import FetchData from '../../../shared/fetchData'
import ShowParcels from './ShowParcels/ShowParcels'
import Sender from '../Sender/Sender'
import { Redirect } from 'react-router-dom'

        const Options = (props) => {

    const [order, setOrder] = useState([])
    const [orderInfo, setOrderInfo] = useState([])
    const [orderId, setOrderId] = useState('')
    const [parcels, setParcels] = useState([])
    const [options, setOptions] = useState([])
    const [sender, setSender] = useState(false)
    const [optionId, setOptionId] = useState('')
    const [clickedBack, setClickedBack] = useState(false)
    const [loading, setLoading] = useState(false)


    useEffect(() => {
        setLoading(true)
        const orderIdURL = new URLSearchParams(window.location.search).get("orderId")
        const orderURL = new URLSearchParams(window.location.search).get("order")
        if (orderURL != null && orderURL != '') {
            setOrderInfo(JSON.parse(orderURL))
            setOrder(JSON.parse(orderURL))
            setOrderId(JSON.parse(orderURL).id != null ? JSON.parse(orderURL).id : '')
            setOptions(JSON.parse(orderURL).options != null ? JSON.parse(orderURL).options : [])
            setParcels(JSON.parse(orderURL).parcels != null ? JSON.parse(orderURL).parcels : [])
        }
    }, [])

    let path = ''
    if (order != null) {
        path = 'sender' + '?order=' + JSON.stringify(orderInfo)
    }
    let senderPath = ''
    if (sender === true) {
        senderPath = <Redirect to={path} component={Sender} />
    }
    const goToSenderInformation = (event, id) => {
        setOptionId(id)
        const option = options.filter(o => o.id === id)
        const ordInfo = orderInfo
        if (option != null && option != '') {
            ordInfo.option = option[0]
            ordInfo.options = options
        }
        setOrderInfo(ordInfo)
        setSender(true)
    }

    let optionClass = options.length > 1 ? "OrderOption" : "SingleOption"
    let optionList = options.map(option => {
        return <Option isSingle={options.length <= 1} optionClass={optionClass} option={option} key={option.id} registerOrder={goToSenderInformation} />
    })
    let parcelList = parcels.map(parcel => {
        return <ShowParcels key={parcel.id} {...parcel} />
    })
    const pPath = '/INQUIRY?orderId=' + orderId
    let parcelForm = clickedBack === true ? <Redirect to={pPath} /> : ''
    return (<div>
        <div className="OptionsCntnr">
            {parcelList}
            <div className="OrderOptions">{optionList}</div>
            {senderPath}
            {parcelForm}
        </div>
    </div>
            )
}

export default Options