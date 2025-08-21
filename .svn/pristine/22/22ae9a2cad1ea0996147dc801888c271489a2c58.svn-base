import React, { useEffect, useState } from 'react'
import './Options.css'
import Option from './Option/Option'
import FetchData from '../../../shared/fetchData'
import ShowParcels from './ShowParcels/ShowParcels'
import Sender from '../Sender/Sender'
import { Redirect } from 'react-router-dom'
import Stepper from '../../UI/ProgressBar/Stepper'

const Options = (props) => {

    const [order, setOrder] = useState([])
    const [orderId, setOrderId] = useState()
    const [parcels, setParcels] = useState([])
    const [options, setOptions] = useState([])
    const [sender, setSender] = useState(false)
    const [optionId, setOptionId] = useState('')
    const [clickedBack, setClickedBack] = useState(false)
    const [loading, setLoading] = useState(false)
    const [voiceOrderId, setVoiceOrderId] = useState('')


    useEffect(() => {
        setLoading(true)
        const voiceOrderId = new URLSearchParams(window.location.search).get("voiceOrderId")
        setVoiceOrderId(voiceOrderId)
        const orderId = new URLSearchParams(window.location.search).get("orderId")
        var raw = JSON.stringify({ "order": { "id": orderId } })
        var inquiryUrl = 'api/v1/orders/getOrderInfo'
        FetchData(raw, inquiryUrl).then(response => response.json())
            .then(result => {
                setLoading(false)
                setOrder(result.order)
                setOrderId(result.order.id)
                setOptions(result.order.options)
                setParcels(result.order.parcels)
            })
            .catch(error => setLoading(false))
    }, []);
    const path = 'ORDER' + '?orderId=' + order.id + '&optionId=' + optionId + '&voiceOrderId=' + voiceOrderId
    let senderPath = ''
    if (sender === true) {
        senderPath = <Redirect to={path} component={Sender} />
    }
    const goToSenderInformation = (event, id) => {
        setOptionId(id)
        setSender(true)
    }
    const stepBackHandler = (index) => {
        setClickedBack(true)
    }
    let optionClass = options.length > 1 ? "OrderOption" : "SingleOption"
    let optionList = options.map(option => {
        return < Option isSingle={options.length <= 1} optionClass={optionClass} option={option} key={option.id} registerOrder={goToSenderInformation} />
    })
    let parcelList = parcels.map(parcel => {
        return < ShowParcels key={parcel.id} {...parcel} />
    })
    const pPath = '/INQUIRY?orderId=' + orderId
    let parcelForm = clickedBack === true ? <Redirect to={pPath} /> : ''
    return (<div>
        <div className="mt-2">
            <Stepper stepBack={stepBackHandler} step={1} />
        </div>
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