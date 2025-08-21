
import React, { useEffect, useState } from "react";
import fetchData from "../../shared/fetchData";
import Button from "../UI/Button/Button";
import Modal from "../UI/Modal/Modal";
import Input from "../UI/Input/Input";
import './Carrier.css';
import { updateObject } from "../../shared/utility";

const CarrierTariffChangeAmount = (props) => {

    const [rerender, setRerender] = useState(false);
    const [carrier, setCarrier] = useState({
        amount: {
            type: 'input',
            elementConfig: {
                type: 'text',
                placeholder: 'قیمت',
                unit: 'ریال'
            },
            validation: {
                required: true
            },
            errorMessage: 'الزامی است',
            valid: true,
            value: ''
        }
    })

    useEffect(() => {
        if (!!props.carrier) {
            const cr = carrier;
            cr.amount.value = props.carrier.amount.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
            setCarrier(cr);
            setRerender(!rerender);
        }
    }, [])

    const carrierChangeAmountSubmit = () => {
        const cr = carrier;
        let valid = true;
        for (let key in cr) {
            if (cr[key].value == "" || cr[key].value == null) {
                valid = false;
                cr[key].valid = false;
            }
        }
        if (valid) {
            var raw = JSON.stringify({
                "carrier": {
                    id: props.carrier.id,
                    amount: carrier.amount.value.toString().replace(/[^0-9]/g, ""),
                },
            })
            var url = 'management/api/v1/carriers/updateCarrierAmount'
            fetchData(raw, url)
                .then(response => response.json())
                .then(result => {
                    if (result.status == 0) {
                        props.reloadGrid();
                    }
                })
                .catch(error => console.log(''))
        } else {
            setCarrier(cr);
            setRerender(!rerender);
        }
    }

    const inputChangedHandler = (event, controlName) => {
        const updatedControls = updateObject(carrier, {
            [controlName]: updateObject(carrier[controlName], {
                value: event.target.value.toString().replace(/[^0-9]/g, "").toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",")
            })
        });
        setCarrier(updatedControls)
    }

    const formElementsArray = [];
    for (let key in carrier) {
        formElementsArray.push({
            id: key,
            config: carrier[key]
        });
    }
    let form = formElementsArray.map(formElement => {

        let className = '10 small-col-100'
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
        )
    })

    return (
        <div>
            <div className="row justify-content-center">
                {form}
            </div>
            <div className="row justify-content-center mt-3">
                <div className="col-6 text-center">
                    <Button btnType="Success" clicked={carrierChangeAmountSubmit} >ثبت</Button>
                </div>
                <div className="col-6 text-center">
                    <Button btnType="General" clicked={() => { props.closeModal() }} >انصراف</Button>
                </div>
            </div>
        </div>
    )
}

export default CarrierTariffChangeAmount;