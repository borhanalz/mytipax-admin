import React from 'react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faArrowCircleDown } from '@fortawesome/free-solid-svg-icons'
import Tooltip from '../../UI/Tooltip/Tooltip'

        const ReceiverInfo = (props) => {

    return (
            <div className="FinalOrderParcel">
                <div className="row justify-content-center">
                    <div className="col-1">
                        <Tooltip head={ < FontAwesomeIcon icon = {faArrowCircleDown} className = "prcl-icon icon-ord" / > }  text='مشخصات گیرنده'/>
                    </div>
                    <div className="col-1 small-orders-prcls-col">
                        گیرنده:
                    </div>
                    <div className="col-2 small-orders-prcls-col">
                        {props.order.receiverName} {props.order.receiverLastName} {props.order.receiverCellNumber}
                    </div>
                    <div className="col-1 small-orders-prcls-col">
                        آدرس:
                    </div>
                    <div className="col-7 small-orders-prcls-col">
                        {props.order.destinationText} {props.order.destinationTextDetail}، پلاک{props.order.destinationNo}، طبقه{props.order.destinationFloor}، واحد{props.order.destinationUnit}
                    </div>
                </div>
            </div>
                    )
        }

        export default ReceiverInfo