import React from 'react'
import './Parcel.css'
import Input from '../../UI/Input/Input'
import { Row, Col } from "reactstrap"
import Select from '../../UI/Select/Select'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faCopy, faTrash, faBox, faEnvelope } from '@fortawesome/free-solid-svg-icons'

const parcel = (props) => {
    const inputChanged = (event, index, name) => {
        props.inputchange(event, index, name)
    }
    const formElementsArray = [];
    let parcelType = props.parcelInfo.parcelType.value
    let parcelIndex = props.parcelInfo.index.id
    for (let key in props.parcelInfo) {
        formElementsArray.push({
            id: key,
            config: props.parcelInfo[key]
        });
    }
    const packageTypeChange = selectedOption => {
        props.packageTypeChange(parcelIndex, selectedOption)
    }
    const parcelTypeTypeChange = selectedOption => {
        props.parcelTypeTypeChange(parcelIndex, selectedOption)
    }

    const packageTypes = parcelType === 'PACKAGE' ? props.packageTypes.filter(p => p.packageSupport === '1') : props.packageTypes.filter(p => p.envelopSupport === '1');
    const pTypes = []
    if (packageTypes != null && packageTypes.length != 0) {
        packageTypes.map(p => {
            pTypes.push({
                value: p.jetId,
                label: p.caption
            })
        })
    }
    const pTypeTypes = []
    if (props.parcelTypeTypes != null && props.parcelTypeTypes.length != 0) {
        let pT = null;
        if (parcelType === 'PACKAGE') {
            pT = props.parcelTypeTypes.filter(p => p.packageSupport === '1')
        } else {
            pT = props.parcelTypeTypes.filter(p => p.packageSupport === '0')
        }
        pT.map(p => {
            pTypeTypes.push({
                value: p.id,
                label: p.description
            })
        })
    }
    let packages = parcelType === 'PACKAGE' ? <Col className={parcelType === 'ENVELOPE' ? "col-3 h-50 smal-pckg-type small-pack-select-box" : "col-4 h-50 smal-pckg-type small-pack-select-box"}>
        <Select
            className="SelectBox small-pack-select-box"
            name="package_type"
            value={props.packageType}
            placeholder="بسته بندی"
            options={pTypes}
            onChange={packageTypeChange}
        />
    </Col> : ''
    let parcelTypeType = <Col className="col-4 h-50 smal-pckg-type small-pack-select-box">
        <Select
            className="SelectBox small-pack-select-box"
            name="parcel_type_type"
            value={props.parcelTypeType}
            placeholder="نوع مرسوله"
            options={pTypeTypes}
            onChange={parcelTypeTypeChange}
        />
    </Col>
    let inputs =
        <div>
            <Row className="small-parcel-cntnr">
                <Col xs={parcelType === 'ENVELOPE' ? "11" : "11"} className="smal-prcl-type">
                    <Row className="h-50 row">
                        <Col xs="4 p-0 small-pack-select-box">
                            <div className="ParcelTypeCntnr pr-5 pl-5">
                                <FontAwesomeIcon icon={faBox} className="OrderPrclIcon" />&ensp;&ensp;&ensp;
                                <label className="container">بسته
                                    <input checked={parcelType === 'PACKAGE'} type="radio" value="PACKAGE" id="flexCheckDefault" onChange={(event) => props.parcelTypeChange(event, parcelIndex, 'PACKAGE')} />
                                    <span className="checkmark"></span>
                                </label>&ensp;&ensp;&ensp;
                                <FontAwesomeIcon icon={faEnvelope} className="OrderPrclIcon" />&ensp;&ensp;&ensp;
                                <label className="container">پاکت
                                    <input type="radio" checked={parcelType === 'ENVELOPE'} value="ENVELOPE" id="flexCheckDefault" onChange={(event) => props.parcelTypeChange(event, parcelIndex, 'ENVELOPE')} />
                                    <span className="checkmark"></span>
                                </label>
                            </div>
                        </Col>
                        {parcelTypeType}
                        {packages}
                    </Row>
                </Col>


                <Col xs={parcelType === 'ENVELOPE' ? "11" : "11"} className="small-inputs-cntnr">
                    <Row>
                        {formElementsArray.map(formElement => {
                            let result = formElement.config.show ?
                                <Col className="small-prcl-input" xs="4" key={formElement.id}>
                                    <Input
                                        key={formElement.id}
                                        elementType={formElement.config.elementType}
                                        elementConfig={formElement.config.elementConfig}
                                        value={formElement.config.value}
                                        invalid={!formElement.config.valid}
                                        shouldValidate={formElement.config.validation}
                                        placeholder={formElement.config.placeholder}
                                        className="Input"
                                        errorMessage={formElement.config.errorMessage}
                                        col="12"
                                        changed={(event) => inputChanged(event, props.index, formElement.id)} />
                                </Col>
                                : ''
                            return (
                                result
                            )
                        })}
                    </Row>
                </Col>

                <Col xs="1" className="pt-1 small-copy-trash">
                    <Row className="h-25">
                        <Col xs="6" className="OrderPrclIconCntnr">
                            <div className="ParcelTypeCntnr">
                                <div onClick={(event) => props.copyParcel(event, parcelIndex)}><FontAwesomeIcon className="OrderPrclIcon" icon={faCopy} /></div>
                            </div>
                        </Col>
                        <Col xs="6" className="OrderPrclIconCntnr">
                            <div className="ParcelTypeCntnr">
                                {parcelIndex !== '0' && parcelIndex !== 0 ?
                                    <div onClick={(event) => props.removeParcel(event, parcelIndex)}><FontAwesomeIcon className="OrderPrclIcon" icon={faTrash} /></div>
                                    : ''}
                            </div>
                        </Col>
                    </Row>
                </Col>

            </Row>
        </div>

    return (
        inputs

    )
}

export default parcel