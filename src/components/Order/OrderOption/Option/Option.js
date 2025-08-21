import React, { useRef, useState }
from 'react'
import Button from '../../../UI/Button/Button'
import { Row, Col }
from 'reactstrap'
import './Option.css'
import { FontAwesomeIcon }
from '@fortawesome/react-fontawesome'
import { faPlane, faMoneyCheck }
from '@fortawesome/free-solid-svg-icons'
import Modal from '../../../UI/Modal/Modal'
import Login from '../../../../containers/Login/Login'
import HeaderForm from '../../../UI/HeaderForm/HeaderForm'
import ContentForm from '../../../UI/ContentForm/ContentForm'

        const Option = (props) => {
    return (
            <div className="Option mt-4">
                <ContentForm>
                    <HeaderForm text={props.option.type === 'E' ? 'اکسپرس هوایی' : 'اکونومی'} />
                    <div className="row justify-content-center pt-2">
                        <div className="OptionCntnr">
                            <Row className="h-25 justify-content-center">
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
                                {props.option.shippingCost.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",")}
                                </Col>
                            </Row>
                            <Row className="mt-2 justify-content-center">
                                <Col className="OptionCols" xs="4">
                                مالیات بر ارزش افزوده:
                                </Col>
                                <Col className="OptionCols" xs="6">
                                {props.option.tax.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",")}
                                </Col>
                            </Row>
                            <Row className="mt-2 justify-content-center">
                                <Col className="OptionCols" xs="4">
                                هزینه بسته بندی:
                                </Col>
                                <Col className="OptionCols" xs="6">
                                {props.option.packageService.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",")}
                                </Col>
                            </Row>
                            <Row className="mt-2 justify-content-center">
                                <Col className="OptionCols" xs="4">
                                هزینه ارسال:
                                </Col>
                                <Col className="OptionCols" xs="6">
                                {props.option.finalAmount.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",")}
                                </Col>
                            </Row>
                            <hr />
                            <div className="justify-content-center row">
                                <div className="OptionBtnCntnr">
                                    <div className="OptBtnCntnr">
                                        <div className="justify-content-center row mb-3">
                                            <buttom className="OptBtn" onClick={(event) => props.chooseOption(event, props.option.id)}>
                                                <div className="OptBtnText">انتخاب
                                                </div>
                                            </buttom>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </ContentForm>
            </div>
            )
}

export default Option