import { useEffect, useState } from "react";
import fetchData from "../../shared/fetchData";
import { updateObject } from "../../shared/utility";
import Button from "../UI/Button/Button";
import ContentForm from "../UI/ContentForm/ContentForm";
import Input from "../UI/Input/Input";
import Spinner from "../UI/Spinner/Spinner";


const CarrierForm = (props) => {

    const [carrierInfo, setCarrierInfo] = useState({
        name: {
            elementType: 'input',
            elementConfig: {
                type: 'text',
                placeholder: 'نام'
            },
            validation: {
                required: true
            },
            errorMessage: 'فیلد اجباری',
            valid: true,
            value: ''
        },
        cellNumber: {
            elementType: 'input',
            elementConfig: {
                type: 'text',
                placeholder: 'تلفن همراه'
            },
            validation: {
                required: true
            },
            errorMessage: 'فیلد اجباری',
            valid: true,
            value: ''
        },
        nationalId: {
            elementType: 'input',
            elementConfig: {
                type: 'text',
                placeholder: 'کدملی'
            },
            validation: {
                required: true
            },
            errorMessage: 'فیلد اجباری',
            valid: true,
            value: ''
        },
    })
    const [loading, setLoading] = useState(false);
    const [carrier, setCarrier] = useState('');

    const inputChangedHandler = (event, controlName) => {
        const updatedControls = updateObject(carrierInfo, {
            [controlName]: updateObject(carrierInfo[controlName], {
                value: event.target.value,
                valid: true
            })
        });
        setCarrierInfo(updatedControls)
    }

    useEffect(() => {
        setLoading(true);
        if (!!props.edit && props.edit) {

            var raw = JSON.stringify({ carrier: { id: props.carrierId } })
            var url = 'management/api/v1/bazarCarriers/getCarrierInfo'
            fetchData(raw, url).then(response => response.json())
                .then(result => {
                    if (result.status == 0) {
                        setCarrier(result.carrier);
                        const info = carrierInfo;
                        info.name.value = result.carrier.name
                        info.cellNumber.value = result.carrier.cellNumber
                        info.nationalId.value = result.carrier.nationalId
                        setCarrierInfo(info)
                        setLoading(false);
                    }
                })
                .catch(error => setLoading(false))
        } else {
            const info = carrierInfo;
            info.name.value = ''
            info.cellNumber.value = ''
            info.nationalId.value = ''
            setCarrierInfo(info)
            setLoading(false);
        }
    }, [props.carrierId])



    const addCarrier = () => {
        var raw = JSON.stringify({
            carrier: {
                id: props.edit && !!carrier.id ? carrier.id : "",
                name: carrierInfo.name.value ?? "",
                cellNumber: carrierInfo.cellNumber.value ?? "",
                nationalId: carrierInfo.nationalId.value ?? "",
            },
        })
        if (!props.edit) {

            var url = 'management/api/v1/bazarCarriers/insertCarrier'
            fetchData(raw, url).then(response => response.json())
                .then(result => {
                    setLoading(false)
                    if (result.status == 0) {
                        props.backAndReload();
                    }
                })
                .catch(error => setLoading(false))
        } else {
            var url = 'management/api/v1/bazarCarriers/updateCarrier'
            fetchData(raw, url).then(response => response.json())
                .then(result => {
                    setLoading(false)
                    if (result.status == 0) {
                        props.backAndReload();
                    }
                })
                .catch(error => setLoading(false))
        }
    }

    const formElementsArray = [];
    for (let key in carrierInfo) {
        formElementsArray.push({
            id: key,
            config: carrierInfo[key]
        });
    }
    let form = formElementsArray.map(formElement => {
        let className = '6 mt-3'
        return (
            <Input
                key={formElement.id}
                elementType={formElement.config.elementType}
                elementConfig={formElement.config.elementConfig}
                value={formElement.config.value}
                invalid={!formElement.config.valid}
                shouldValidate={formElement.config.validation}
                placeholder={formElement.config.placeholder}
                errorMessage={formElement.config.errorMessage}
                col={className}
                changed={(event) => inputChangedHandler(event, formElement.id)} />
        );
    });
    return (
        <div className="row justify-content-center mt-3">
            {loading ? <Spinner /> : ''}
            <div className="discount-form">
                <ContentForm>
                    <div className="row pl-4 pr-4">
                        {form}
                    </div>
                    <div className="row pl-4 pr-4 mt-4">
                        <div className="col-6 text-center">
                            <Button btnType="General" clicked={(event) => props.back()} >برگشت</Button>
                        </div>
                        <div className="col-6 text-center">
                            <Button btnType="Success" clicked={addCarrier} >ثبت</Button>
                        </div>
                    </div>
                </ContentForm>
            </div>
        </div>
    )
}

export default CarrierForm;