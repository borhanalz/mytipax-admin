import { useEffect, useState } from "react";
import fetchData from "../../shared/fetchData";
import { checkValidity, updateObject } from "../../shared/utility";
import Button from "../UI/Button/Button";
import ContentForm from "../UI/ContentForm/ContentForm";
import Input from "../UI/Input/Input";

const CarrierForm = (props) => {
    const [carrier, setCarrier] = useState({
        description: {
            type: 'input',
            elementConfig: {
                type: 'text',
                placeholder: 'شرح'
            },
            validation: {
                required: true
            },
            errorMessage: 'الزامی است',
            valid: true,
            value: ''
        },
        supportName: {
            type: 'input',
            elementConfig: {
                type: 'text',
                placeholder: 'نام پشتیبان'
            },
            validation: {
                required: true
            },
            errorMessage: 'الزامی است',
            valid: true,
            value: ''
        },
        supportCellNumber: {
            type: 'input',
            elementConfig: {
                type: 'text',
                placeholder: 'شماره تماس پشتیبان'
            },
            validation: {
                required: true
            },
            errorMessage: 'الزامی است',
            valid: true,
            value: ''
        }
    });
    const [rerender, setRerender] = useState(false);
    useEffect(() => {
        if (props.edit != null && props.edit) {
            const old = props.carrier;
            const newC = carrier;
            newC.description.value = old.description;
            newC.supportName.value = old.supportName;
            newC.supportCellNumber.value = old.supportCellNumber;
            setCarrier(newC);
            setRerender(!rerender);
        }
    }, [props.edit, props.carrier])

    const inputChangedHandler = (event, controlName) => {
        const updatedControls = updateObject(carrier, {
            [controlName]: updateObject(carrier[controlName], {
                value: event.target.value,
                valid: true,
            })
        });
        setCarrier(updatedControls)
    }

    const editCarrierSubmit = (event) => {
        const cr = carrier;
        let valid = true;
        for (let key in cr) {
            if (!checkValidity(cr[key].value, cr[key].validation)) {
                cr[key].valid = false;
                valid = false;
            }
        }
        if (valid) {
            var raw = JSON.stringify({
                "carrier": {
                    id: props.carrier.id,
                    description: carrier.description.value,
                    supportName: carrier.supportName.value,
                    supportCellNumber: carrier.supportCellNumber.value,
                }
            })
            var url = 'management/api/v1/carriers/updateCarrier'
            fetchData(raw, url)
                .then(response => response.json())
                .then(result => {
                    if (result.status == 0) {
                        props.reloadGrid();
                    }
                })
                .catch(error => console.log(error))
        } else {
            setCarrier(cr);
            setRerender(!rerender);
        }
    }

    const formElementsArray = [];
    for (let key in carrier) {
        formElementsArray.push({
            id: key,
            config: carrier[key]
        });
    }
    let form = formElementsArray.map(formElement => {

        let className = '12 small-col-100'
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
        <div className="row justify-content-center">
            <div className="col-4">
                <ContentForm header="فرم اطلاعات پیمانکار عملیاتی">
                    <div className="row justify-content-center p-4">
                        {form}
                    </div>
                    <div className="row justify-content-center">
                        <div className="col-6 text-center">
                            <Button btnType="General" clicked={props.backToGrid} >برگشت</Button>
                        </div>
                        <div className="col-6 text-center">
                            <Button btnType="Success" clicked={editCarrierSubmit} >ثبت</Button>
                        </div>
                    </div>
                </ContentForm>
            </div>
        </div>
    )
}
export default CarrierForm;