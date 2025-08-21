import React, { useEffect, useRef, useState } from 'react'
import Map from '../../UI/Map/Map'
import Input from '../../UI/Input/Input'
import { Row, Col } from 'reactstrap'
import Button from '../../UI/Button/Button'
import './Sender.css'
import FetchData from '../../../shared/fetchData'
import HeaderForm from '../../UI/HeaderForm/HeaderForm'

const Sender = (props) => {
    const [order, setOrder] = useState([])
    const [parcels, setParcels] = useState([])
    const [options, setOptions] = useState([])
    const [optionId, setOptionId] = useState('')
    const [origins, setOrigins] = useState([])
    const [origin, setOrigin] = useState([])
    const [loading, setLoading] = useState(false)

    useEffect(() => {
        setLoading(true)
        const orderId = new URLSearchParams(window.location.search).get("orderId")
        const optId = new URLSearchParams(window.location.search).get("optionId")
        setOptionId(optId)
        var raw = JSON.stringify({ "order": { "id": orderId } })
        var inquiryUrl = 'api/v1/orders/getOrderInfo'
        FetchData(raw, inquiryUrl).then(response => response.json())
            .then(result => {
                setLoading(false)
                if (result.order !== undefined) {
                    setOrder(result.order)
                    var raw = JSON.stringify({ "parentId": "1", "type": "AC" })
                    var originUrl = 'api/v1/geonames/getOriginCities'
                    FetchData(raw, originUrl).then(res => res.json())
                        .then(rslt => {
                            setOrigins(rslt.geoNames)
                            const org = rslt.geoNames.filter(o => o.id === result.order.originCity)
                            org.map(o => {
                                setOrigin({
                                    value: o.id,
                                    label: o.description
                                })
                            })
                        })
                    setOptions(result.order.options)
                    setParcels(result.order.parcels)
                }
            })
            .catch(error => setLoading(false))
    }, []);

    const inputChanged = (event, name) => {
        props.inputchange(event, name)
    }

    const formElementsArray = [];
    for (let key in props.senderInfo) {
        formElementsArray.push({
            id: key,
            config: props.senderInfo[key]
        });
    }
    const addressClass = "AddressClass"
    let inputs =
        <div>
            <Row>
                {formElementsArray.map(formElement => {

                    return (
                        <Col xs={formElement.config.elementConfig.type === 'text' ? '6' : '12'} key={formElement.id}>
                            <Input
                                key={formElement.id}
                                elementType={formElement.config.elementType}
                                elementConfig={formElement.config.elementConfig}
                                value={formElement.config.value}
                                invalid={!formElement.config.valid}
                                shouldValidate={formElement.config.validation}
                                placeholder={formElement.config.placeholder}
                                // className={formElement.id === 'address' ? addressClass : ''}
                                errorMessage={formElement.config.errorMessage}
                                col="12"
                                changed={(event) => inputChanged(event, formElement.id)} />
                        </Col>
                    )
                })}
            </Row>
        </div>

    return (
        <div>
            <div className="row justify-content-center mt-3">
                <div className="SenderMapCntnr">

                    {props.map}
                </div>
            </div>


            <div className="row justify-content-center">
                <div className="SenderForm">
                    <HeaderForm text="اطلاعات فرستنده" />
                    <div className="justify-content-center">
                        <div className="Inputs">
                            <div className="row justify-content-center">
                                {inputs}
                            </div>
                            <div className="row mt-4" dir="ltr">
                                <div className="OrdSenderBtnCntnr">
                                    <div className="col-3 text-left pl-0">
                                        <Button className="OrdSenderBtn" btnType="Success" clicked={props.submit}>ادامه</Button>
                                    </div>
                                    <div className="col-3 text-left pl-0">
                                        <Button className="OrdSenderBtn" btnType="General" clicked={props.addToContact}>ذخیره اطلاعات</Button>
                                    </div>
                                    <div className="col-6 text-right pr-0">
                                        <Button btnType="Back" clicked={props.backToSenderMap}>برگشت</Button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div >
    )
}

export default Sender