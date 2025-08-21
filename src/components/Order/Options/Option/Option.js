import React, { useRef, useState } from 'react'
import Button from '../../../UI/Button/Button'
import { Row, Col } from 'reactstrap'
import './Option.css'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faTruck, faPlane, faClock } from '@fortawesome/free-solid-svg-icons'
import Modal from '../../../UI/Modal/Modal'
import Login from '../../../../containers/Login/Login'
import HeaderForm from '../../../UI/HeaderForm/HeaderForm'
import ContentForm from '../../../UI/ContentForm/ContentForm'

        const Option = (props) => {

    const [closePermission, setClosePermission] = useState(true)
    const [token, setToken] = useState(window.sessionStorage.getItem("token"))


    // window.sessionStorage.setItem("token", '')

    const permission = token === '' ? false : true
    const childRef = useRef();

    const afterLogin = () => {
        setClosePermission(true)
        childRef.current.closeModal()
    }
    const afterCloseModal = (event) => {
        setToken(window.sessionStorage.getItem("token"))
    }
    const content = <div className="option-login-modal"><Login closeLoginModal={afterLogin} /></div>


    const registerOrder = (event, id) => {
        if (token === '' || token === null) {
            childRef.current.openModal()
        } else {
            props.registerOrder(event, id)
        }
    }
    const iconClass = props.isSingle == true ? "IconCntnrSingle" : "OrderOptionIconCntnr"
    return (<div className={[props.optionClass, "mt-4"].join(' ')}>
        <div className="row justify-content-center">
            <div className="opt-cntnr">
                <ContentForm>
                    <HeaderForm text={props.option.type === 'E' ? 'اکسپرس هوایی' : 'اکونومی'} />
                    <div className="row justify-content-center pt-2">
                        <div className="col-2 text-center DesktopOnly">
                            <div className={iconClass}>{props.option.type === 'E' ? <FontAwesomeIcon className="OptionIcon" icon={faPlane} /> : <FontAwesomeIcon className="OptionIcon" icon={faTruck} />}
                            </div>
                        </div>
                        <div className="col-9">
                            <Row className="mt-2 justify-content-center">
                                <Col className="OptionCols" xs="4">
                                زمان تحویل:
                                </Col>
                                <Col className="OptionCols" xs="6">
                                {props.option.delivereDate}
                                </Col>
                            </Row>
                            <Row className="mt-2 justify-content-center">
                                <Col className="OptionCols" xs="4">
                                هزینه حمل:
                                </Col>
                                <Col className="OptionCols" xs="6">
                                {props.option.shippingCost.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",")}تومان
                                </Col>
                            </Row>
                            <Row className="mt-2 justify-content-center">
                                <Col className="OptionCols" xs="4">
                                مالیات بر ارزش افزوده:
                                </Col>
                                <Col className="OptionCols" xs="6">
                                {props.option.tax.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",")}تومان
                                </Col>
                            </Row>
                            <Row className="mt-2 justify-content-center">
                                <Col className="OptionCols" xs="4">
                                هزینه بسته بندی:
                                </Col>
                                <Col className="OptionCols" xs="6">
                                {props.option.packageService.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",")}تومان
                                </Col>
                            </Row>
                            <Row className="mt-2 justify-content-center">
                                <Col className="OptionCols" xs="4">
                                هزینه ارسال:
                                </Col>
                                <Col className="OptionCols" xs="6">
                                {props.option.finalAmount.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",")}تومان
                                </Col>
                            </Row>
                        </div>
                    </div>
                    <hr />
                    <div className="row justify-content-center mt-3">
                        <div className="OptionBtnCntnr">
                            <div className="OrderOptionBtnCntnr">
                                <div className="justify-content-center row mb-3">
                                    <buttom className="OrderOptionBtn" onClick=
                                                                                            {(event) => registerOrder(event, props.option.id)}>
                                        <div className="OrderOptionBtnText">سفارش
                                        </div>
                                    </buttom>
                                </div>
                            </div>
                        </div>
                    </div>
                </ContentForm>
            </div>
        </div>
        <Modal 
            content= {content} 
            ref={childRef}
            closePermission={closePermission}
            closeModal={(event) => afterCloseModal(event)}
            />
    </div >

            )
}

export default Option