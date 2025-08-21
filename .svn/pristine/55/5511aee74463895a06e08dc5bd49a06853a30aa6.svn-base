import React, { useRef, useState } from 'react'
import Button from '../../../UI/Button/Button'
import { Row, Col } from 'reactstrap'
import './Option.css'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faTruck, faPlane, faClock } from '@fortawesome/free-solid-svg-icons'
import Modal from '../../../UI/Modal/Modal'
import Login from '../../../../containers/Login/Login'

const Option = (props) => {

    const [closePermission, setClosePermission] = useState('')
    const [token, setToken] = useState('')
    const [voiceOrderId, setVoiceOrderId] = useState('')


    const permission = token === '' ? false : true
    const childRef = useRef();

    const afterLogin = () => {
        setClosePermission(true)
        childRef.current.closeModal()
    }
    const afterCloseModal = (event) => {
    }
    const content = <div><Login closeLoginModal={afterLogin} /></div>


    const registerOrder = (event, id) => {
        props.registerOrder(event, id)
    }
    const iconClass = props.isSingle == true ? "IconCntnrSingle" : "OrderOptionIconCntnr"
    return (
        <div className={props.optionClass}>

            <div className="row justify-content-center mt-3">
                <div className="OptionHeader">
                    <div className="OrdOptionHeaderText">
                        <div className="row justify-content-center">
                            <Col className="OptionCols" xs="6">
                                {/* {props.option.type === 'E' ? <FontAwesomeIcon className="OrderOptionIcon" icon={faPlane} /> : <FontAwesomeIcon className="OrderOptionIcon" icon={faMoneyCheck} />} */}
                                {props.option.type === 'E' ? 'اکسپرس هوایی' : 'اکونومی'}
                            </Col>
                        </div>
                    </div>
                </div>
            </div>
            <div className="row justify-content-center">
                <div className="OrdOptionCircle">
                    <div className="OrdOptionArrowDown"></div>
                </div>
            </div>
            <div className="row justify-content-center pt-2">
                <div className="OptionCntnr">
                    <div className="row justify-content-center pt-2">
                        <div className="col-2 text-center DesktopOnly">
                            <div className={iconClass}>
                                {props.option.type === 'E' ? <FontAwesomeIcon className="OptionIcon" icon={faPlane} /> : <FontAwesomeIcon className="OptionIcon" icon={faTruck} />}
                            </div>
                        </div>
                        <div className="col-9 small-opt-row">
                            <Row className="mt-2 justify-content-center">
                                <Col className="OptionCols" xs="4">
                                    زمان تحویل:
                        </Col>
                                <Col className="OptionCols" xs="6">
                                    {props.option.type === 'E' ? 'سه تا پنج روز کاری' : 'پنج تا هفت روز کاری'}
                                </Col>
                            </Row>
                            <Row className="mt-2 justify-content-center">
                                <Col className="OptionCols" xs="4">
                                    هزینه حمل:
                        </Col>
                                <Col className="OptionCols" xs="6">
                                    {props.option.shippingCost.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",")} تومان
                        </Col>
                            </Row>
                            <Row className="mt-2 justify-content-center">
                                <Col className="OptionCols" xs="4">
                                    مالیات بر ارزش افزوده:
                        </Col>
                                <Col className="OptionCols" xs="6">
                                    {props.option.tax.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",")} تومان
                        </Col>
                            </Row>
                            <Row className="mt-2 justify-content-center">
                                <Col className="OptionCols" xs="4">
                                    هزینه بسته بندی:
                        </Col>
                                <Col className="OptionCols" xs="6">
                                    {props.option.packageService.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",")} تومان
                        </Col>
                            </Row>
                            <Row className="mt-2 justify-content-center">
                                <Col className="OptionCols" xs="4">
                                    هزینه ارسال:
                        </Col>
                                <Col className="OptionCols" xs="6">
                                    {props.option.finalAmount.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",")} تومان
                        </Col>
                            </Row>
                        </div>
                    </div>
                    <hr />
                    <div className="justify-content-center row mb-4">
                        <div className="OptionBtnCntnr">
                            <div className="OrderOptionBtnCntnr">
                                <div className="justify-content-center row mb-3">
                                    <buttom className="OrderOptionBtn" onClick={(event) => registerOrder(event, props.option.id)} >
                                        <div className="OrderOptionBtnText">سفارش
                                        </div>
                                    </buttom>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <Modal
                content={content}
                ref={childRef}
                closePermission={closePermission}
                closeModal={(event) => afterCloseModal(event)}
            />
        </div >

    )
}

export default Option