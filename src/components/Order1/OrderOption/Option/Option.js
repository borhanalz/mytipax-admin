import React, { useRef, useState } from 'react'
import Button from '../../../UI/Button/Button'
import { Row, Col } from 'reactstrap'
import './Option.css'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faPlane, faMoneyCheck } from '@fortawesome/free-solid-svg-icons'
import Modal from '../../../UI/Modal/Modal'
import Login from '../../../../containers/Login/Login'

const Option = (props) => {
    return (
        <div className="Option">
            {/* <Container className="h-100">
                <Row className="h-100">

                    <Col className={classes.OptionCols} xs="1">
                        {props.option.type === 'E' ? <FontAwesomeIcon className={classes.Icon} icon={faPlane} /> : <FontAwesomeIcon className={classes.Icon} icon={faMoneyCheck} />}
                    </Col>
                    <Col className={classes.OptionCols} xs="3">
                        {props.option.type === 'E' ? 'اکسپرس هوایی' : 'اکونومی'}
                    </Col>
                    <Col className={classes.OptionCols} xs="2">
                        هزینه ارسال:
                        </Col>
                    <Col className={classes.OptionCols} xs="3">
                        <div className="row"><div className="col-6">{props.option.finalAmount}</div><div className="col-6">تومان</div></div>
                    </Col>
                    <Col className={classes.OptionBtnCntnr} xs="3">
                        <div className={classes.OptionBtnRight}>
                            <div className={classes.ArrowLeft}></div>
                        </div>
                        <div
                            className={classes.OptionBtn}
                            onClick={(event) => props.chooseOption(event, props.option.id)}
                        >
                            <div className={classes.OptionBtnText}>
                                انتخاب
                            </div>
                        </div>
                    </Col>
                </Row>
            </Container> */}


            <div className="row justify-content-center mt-3">
                <div className="OptionHeader">
                    <div className="OptionHeaderText">
                        <div className="row justify-content-center">
                            <Col className="OptionCols" xs="6">
                                {/* {props.option.type === 'E' ? <FontAwesomeIcon className={classes.Icon} icon={faPlane} /> : <FontAwesomeIcon className={classes.Icon} icon={faMoneyCheck} />} */}
                                {props.option.type === 'E' ? 'اکسپرس هوایی' : 'اکونومی'}
                            </Col>
                        </div>
                    </div>
                </div>
            </div>
            <div className="row justify-content-center">
                <div className="OptionCircle">
                    <div className="OptionArrowDown"></div>
                </div>
            </div>
            <div className="row justify-content-center pt-2">
                <div className="OptionCntnr">
                    <Row className="h-25 justify-content-center">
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
                    <div className="justify-content-center row mb-4">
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





        </div>
    )
}

export default Option