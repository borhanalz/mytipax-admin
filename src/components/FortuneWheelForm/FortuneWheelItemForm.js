import React from 'react'
import { checkValidity, updateObject } from '../../shared/utility'
import Button from '../UI/Button/Button'
import ContentForm from '../UI/ContentForm/ContentForm'
import Input from '../UI/Input/Input'
import './FortuneWheelForm.css'

const FortuneWheelItemForm = (props) => {

    const [fortuneWheelItem, setFortuneWheelItem] = React.useState({
        title: {
            elementType: 'input',
            elementConfig: {
                type: 'text',
                placeholder: 'شرح'
            },
            validation: {
                required: true
            },
            errorMessage: 'فیلد اجباری',
            valid: true,
            value: ''
        },
        color: {
            elementType: 'input',
            elementConfig: {
                type: 'text',
                placeholder: 'رنگ'
            },
            validation: {
                required: true
            },
            errorMessage: 'فیلد اجباری',
            valid: true,
            value: ''
        },
        discountCode: {
            elementType: 'input',
            elementConfig: {
                type: 'text',
                placeholder: 'کد تخفیف'
            },
            validation: {
            },
            errorMessage: 'فیلد اجباری',
            valid: true,
            value: ''
        },
    })
    const [loading, setLoading] = React.useState(false)
    const [edit, setEdit] = React.useState(false)
    const [isValid, setIsValid] = React.useState(true)
    const [rerender, setRerender] = React.useState(false)

    React.useEffect(() => {
        setEdit(props.editFortuneWheelItem)
        if (props.editFortuneWheelItem != null && props.editFortuneWheelItem) {
            const bn = fortuneWheelItem
            bn.discountCode.value = props.fortuneWheelItem.discountCode
            bn.title.value = props.fortuneWheelItem.title
            bn.color.value = props.fortuneWheelItem.color
            setFortuneWheelItem(bn)
        }
    }, [])
    const inputChangedHandler = (event, controlName) => {
        const updatedControls = updateObject(fortuneWheelItem, {
            [controlName]: updateObject(fortuneWheelItem[controlName], {
                value: event.target.value,
                valid: true
            })
        });
        setFortuneWheelItem(updatedControls)
    }

    const insertFortuneWheelItem = (event) => {
        let valid = true
        setIsValid(true);
        const dsct = fortuneWheelItem
        for (let key in dsct) {
            if (!checkValidity(dsct[key].value, dsct[key].validation)) {
                valid = false
                dsct[key].valid = false
            } else {
                dsct[key].valid = true
            }
        }
        if (!valid) {
            setFortuneWheelItem(dsct)
            setIsValid(false)
            setRerender(!rerender)
        } else {
            setLoading(true)
            const item = {
                "index": edit ? props.fortuneWheelItem.index : '',
                "id": edit ? props.fortuneWheelItem.id : '',
                "title": fortuneWheelItem.title.value,
                "discountCode": fortuneWheelItem.discountCode.value,
                "color": fortuneWheelItem.color.value,
            }
            if (edit) {
                props.editItem(item);
            } else {
                props.addItem(item);
            }
        }
    }
    const formElementsArray = [];
    for (let key in fortuneWheelItem) {
        formElementsArray.push({
            id: key,
            config: fortuneWheelItem[key]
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
            <div className="discount-form">
                <ContentForm>
                    <div className="row pl-4 pr-4">
                        {form}
                    </div>
                    <div className="row pl-4 pr-4 mt-4">
                        <div className="col-6 text-center">
                            <Button btnType="General" clicked={(event) => props.fortuneWheelItemFormToggle(event, false)} >برگشت</Button>
                        </div>
                        <div className="col-6 text-center">
                            <Button btnType="Success" clicked={insertFortuneWheelItem} >ثبت</Button>
                        </div>
                    </div>
                </ContentForm>
            </div>
        </div>
    )
}

export default FortuneWheelItemForm