import React, { useEffect, useState } from 'react'
import './OnlinePaymentResult.css'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faExclamationTriangle } from '@fortawesome/free-solid-svg-icons'
import LinearProgress from '../../UI/LinearProgress/LinearProgress'

const OnlinePamentError = (props) => {

    useEffect(() => {
        setTimeout(function () {
            window.close()
        }, 5000)
    }, [])

    return (
        <div className="row justify-content-center mt-5">
            <div className="row justify-content-center w-100">
                <div className="Progress">
                    <LinearProgress />
                </div>
            </div>
            <div className="row justify-content-center w-100 mt-4">
                <div className="ErrorResult">
                    <div className="row justify-content-center w-100">
                        <div className="col-4">
                            <FontAwesomeIcon className="OnlinePayResIcon" icon={faExclamationTriangle} />
                        </div>
                        <div className="col-8">
                            خطا!
            <br />
        لطفا مجددا تلاش کنید!
        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default OnlinePamentError