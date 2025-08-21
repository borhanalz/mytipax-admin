import React, { useEffect, useState } from 'react'
import './OnlinePaymentResult.css'
import IconMessages from '../../UI/IconMessages/IconMessages'
import Button from '../../UI/Button/Button'
import { useHistory } from "react-router-dom"
import LinearProgress from '../../UI/LinearProgress/LinearProgress'

        const OnlinePamentSuccess = (props) => {

    const [orderNumber, setOrderNumber] = useState([])
    let history = useHistory();

    useEffect(() => {
        const oNum = new URLSearchParams(window.location.search).get("orderNumber")
        setOrderNumber(oNum)
        if (new URLSearchParams(window.location.search).get("close") !== false) {
            setTimeout(function () {
                window.close()
            }, 5000)
        }
    }, []);
    const goToHome = () => {
        history.push('/')
    }

    return (
            <div className="row justify-content-center mt-2">
                <div className="row justify-content-center w-100">
                    <div className="Progress linearSuccess">
                        <LinearProgress />
                    </div>
                </div>
                <div className="row justify-content-center mt-1 w-100">
                    <div className="Confirmed">
                        <div className="row justify-content-center">
                            <div className="SuccessResultCntnr">
                                <div className="SuccessUp">
            
                                    <div className="col-3 p-0">
                                        <IconMessages className="SuccessIcon" type="success" />
                                    </div>
                                    <div className="col-9 mt-4">
                                        پرداخت با موفقیت انجام شد
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="row justify-content-center">
                            <div className="SuccessDownCntnr">
                                <div className="SuccessDown">
                                    <div className="col-4 text-center">
                                        شماره سفارش :
                                    </div>
                                    <div className="col-8">
                                        {orderNumber}
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="row justify-content-center mt-5 mb-3">
                            <Button btnType="Success" clicked={goToHome} >برگشت به خانه </Button>
                        </div>
                    </div>
                </div>
            </div>
            )
}

export default OnlinePamentSuccess