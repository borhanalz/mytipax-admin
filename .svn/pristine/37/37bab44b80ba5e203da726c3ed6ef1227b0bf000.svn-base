import { useState } from "react";
import fetchData from "../../shared/fetchData";
import { checkValidity, updateObject } from "../../shared/utility";
import Input from "../UI/Input/Input";
import Select from "../UI/Select/Select";
import ContentForm from "../UI/ContentForm/ContentForm";
import { useEffect } from "react";
import Button from "../UI/Button/Button";

const CancelOrder = (props) => {
    const [cancelReasons, setCancelReasons] = useState([]);
    const [hasDescription, setHasDescription] = useState(false);
    const [cancelReason, setCancelReason] = useState(false);
    const [loading, setLoading] = useState(false);
    const [form, setForm] = useState({
        description: {
            elementType: 'textarea',
            elementConfig: {
                type: 'text',
                placeholder: 'توضیحات'
            },
            valid: true,
            value: ''
        },
    })

    const inputChangedHandler = (event, controlName) => {
        const updatedControls = updateObject(form, {
            [controlName]: updateObject(form[controlName], {
                value: event.target.value,
                valid: checkValidity(event.target.value, form[controlName].validation)
            })
        });
        setForm(updatedControls)
    }

    useEffect(() => {

        var info = {
            "pn": "1", "pl": "1000000"
        }
        var raw = JSON.stringify(info)
        var url = 'management/api/v1/bazarOrders/getCancelReasons'
        fetchData(raw, url).then(response => response.json())
            .then(result => {
                setLoading(false)
                if (result.status == 0) {
                    setCancelReasons(result.cancelReasons);
                }
            })
            .catch(error => setLoading(false))
    }, [])

    const cancelOrderSubmit = (values) => {
        var info = {
            orderId: props.orderId, reasonId: cancelReason?.value, description: form.description.value
        }
        var raw = JSON.stringify(info)
        var url = 'management/api/v1/bazarOrders/cancelOrderByManagement'
        fetchData(raw, url).then(response => response.json())
            .then(result => {
                setLoading(false)
                if (result.status == 0) {
                    props.closeModalAndUpdate();
                }
            })
            .catch(error => setLoading(false))
    }
    const reasonChanged = (value) => {
        setCancelReason(value);
        if (!!value) {
            setHasDescription(value.hasComment == "1");
        }
    }

    const formElementsArray = [];
    for (let key in form) {
        formElementsArray.push({
            id: key,
            config: form[key]
        });
    }
    let form1 = formElementsArray.map(formElement => {
        let className = '12 mt-3'
        if (formElement.id == 'comment') {
            className = '12 mt-3'
        }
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
                search={true}
                changed={(event) => inputChangedHandler(event, formElement.id)} />
        );
    });
    let reasonList = []
    cancelReasons.map(r => {
        reasonList.push({
            value: r.id,
            label: r.description
        })
    })

    return (

        <ContentForm>
            <div className="row w-100 ml-0 mr-0 pl-4 pr-4 mt-4">

                <Select
                    name="form-field-name"
                    value={cancelReason}
                    placeholder="علات لغو"
                    options={reasonList}
                    onChange={reasonChanged}
                    col="12 mt-4"
                />
                {hasDescription ? form1 : ''}
            </div>
            <div className="row pl-4 pr-4 mt-4">
                <div className="col-6 text-center">
                    <Button btnType="General" clicked={(event) => props.closeModal()} >برگشت</Button>
                </div>
                <div className="col-6 text-center">
                    <Button btnType="Success" clicked={cancelOrderSubmit} >ثبت</Button>
                </div>
            </div>
        </ContentForm>
    )
}

export default CancelOrder