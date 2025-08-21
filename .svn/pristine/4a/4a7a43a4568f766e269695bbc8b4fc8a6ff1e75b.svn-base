import { useState } from "react";
import { checkValidity, updateObject } from "../../shared/utility";
import ContentForm from "../UI/ContentForm/ContentForm";
import Select from "../UI/Select/Select";
import Button from "../UI/Button/Button";
import Input from "../UI/Input/Input";
import Add from '@material-ui/icons/Add'
import { Collapse } from "@material-ui/core";
import fetchData from "../../shared/fetchData";

const RegisterContractNumber = (props) => {
    const [contracts, setContracts] = useState([]);
    const [contract, setContract] = useState({
        contractNumber: {
            elementType: 'textarea',
            elementConfig: {
                type: 'text',
                placeholder: 'شماره قرارداد'
            },
            valid: true,
            value: ''
        },
    })
    const [loading, setLoading] = useState(false);
    const [rerender, setRerender] = useState(false);
    const [showError, setShowError] = useState(false);

    const inputChangedHandler = (event, controlName) => {
        const updatedControls = updateObject(contract, {
            [controlName]: updateObject(contract[controlName], {
                value: event.target.value,
                valid: checkValidity(event.target.value, contract[controlName].validation)
            })
        });
        setContract(updatedControls)
    }

    const registerContractNumberSubmit = () => {
        if (contracts == null || contracts.length == 0) {
            setShowError(true);
            setTimeout(() => {
                setShowError(false);
            }, 3000)
        } else {
            var info = {
                order: {
                    id: props.orderId, contractNumber: contracts.join(","),
                }
            }
            var raw = JSON.stringify(info)
            var url = 'management/api/v1/bazarOrders/registerContract'
            fetchData(raw, url).then(response => response.json())
                .then(result => {
                    setLoading(false)
                    if (result.status == 0) {
                        props.closeModalAndUpdate();
                    }
                })
                .catch(error => setLoading(false))
        }
    }

    const formElementsArray = [];
    for (let key in contract) {
        formElementsArray.push({
            id: key,
            config: contract[key]
        });
    }
    let form1 = formElementsArray.map(formElement => {
        let className = '10 mt-3'
        if (formElement.id == 'comment') {
            className = '10 mt-3'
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
    return (
        <ContentForm>
            <div className="row w-100 ml-0 mr-0 pl-4 pr-4 mt-4">
                {form1}
                <div className="col-2">
                    <div style={{ display: 'table', height: '100%' }} className="mt-2">
                        <div style={{ display: 'table-cell', verticalAlign: 'middle' }}>
                            <Add
                                onClick={() => {
                                    if (!!contract.contractNumber.value) {
                                        const cntrcts = [];
                                        const cntrct = contract;
                                        cntrcts.push(contract.contractNumber.value)
                                        cntrct.contractNumber.value = "";
                                        setContracts(cntrcts);
                                        setContract(cntrct);
                                        setRerender(!rerender);
                                    }
                                }}
                                style={{ borderRadius: '50px', border: '1px solid gray', cursor: 'pointer' }} />
                        </div>
                    </div>
                </div>
            </div>
            {contracts?.map(c => {
                return (
                    <div className="row w-100 ml-0 mr-0 pl-4 pr-4 mt-2">
                        <div className="col-md-10" >
                            {/* <div style={{ paddingRight: '15px', paddingLeft: '15px' }}> */}
                            <div style={{ border: '1px solid gray', borderRadius: '9px', padding: '5px', inlineSize: '300px', overflowWrap: 'break-word', }}>
                                {c}
                            </div>
                            {/* </div> */}
                        </div>
                    </div>
                )
            })}
            <Collapse in={showError}>
                <div className="row justify-content-center w-100 ml-0 mr-0" style={{ color: 'red' }}>
                    لطفا شماره قرارداد وارد کنید
                </div>
            </Collapse>
            <div className="row pl-4 pr-4 mt-4">
                <div className="col-6 text-center">
                    <Button btnType="General" clicked={(event) => props.closeModal()} >برگشت</Button>
                </div>
                <div className="col-6 text-center">
                    <Button btnType="Success" clicked={registerContractNumberSubmit} >ثبت</Button>
                </div>
            </div>
        </ContentForm>
    )
}

export default RegisterContractNumber;