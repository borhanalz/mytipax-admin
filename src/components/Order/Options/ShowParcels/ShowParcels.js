import React from 'react'
import { Row, Col } from 'reactstrap'
import './ShowParcels.css'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faBox, faEnvelope } from '@fortawesome/free-solid-svg-icons'
const showParcels = (props) => {
    return (
        <div className="ShowParcelCntnr">
            <div className="h-100">
                <div className="h-100" style={{ display: 'flex' }}>
                    <div className="TypeCntnr">
                        {props.parcelType === 'PACKAGE' ?
                            <FontAwesomeIcon className="OrderShowPrclIcon" icon={faBox} /> :
                            <FontAwesomeIcon className="OrderShowPrclIcon" icon={faEnvelope} />}
                    </div>
                    <div className="ShowParcelsContent">
                        <Col className="ParcelCols" xs="3 small-show-prcl-col">
                            {props.parcelType === 'PACKAGE' ?
                                <div className="col-6">بسته</div>
                                :
                                <div className="col-6">پاکت</div>
                            }
                        </Col>
                        <Col className="ParcelCols" xs="3 small-show-prcl-col">
                            {props.parcelType === 'PACKAGE' ?
                                <div className="row justify-content-center">
                                    به ابعاد {props.length}*{props.width}*{props.height}
                                </div>
                                : <div className="row justify-content-center">به وزن {props.weight}</div>}
                        </Col>
                        <Col className="ParcelCols" xs="6 DesktopOnly">
                            <div className="row justify-content-center">به ارزش    {props.value.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",")}    تومان</div>
                        </Col>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default showParcels