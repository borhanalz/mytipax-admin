import React from 'react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faArrowCircleUp } from '@fortawesome/free-solid-svg-icons'
import Tooltip from '../../UI/Tooltip/Tooltip'

        const SenderInfo = (props) => {

    return (
            <div className="FinalOrderParcel">
                <div className="row justify-content-center">
                    <div className="col-1">
                        <Tooltip head={ < FontAwesomeIcon icon = {faArrowCircleUp} className = "prcl-icon icon-ord" / > }  text='مشخصات گیرنده'/>
                    </div>
                    <div className="col-1 small-orders-prcls-col">
                        فرستنده:
                    </div>
                    <div className="col-2 small-orders-prcls-col">
                        {props.order.senderName} {props.order.senderLastName} {props.order.senderCellNumber}
                    </div>
                    <div className="col-1 small-orders-prcls-col">
                        آدرس:
                    </div>
                    <div className="col-7 small-orders-prcls-col">
                        {props.order.originText} {props.order.originTextDetail}، پلاک{props.order.originNo}، طبقه{props.order.originFloor}، واحد{props.order.originUnit}
                    </div>
                </div>
            </div>
                    )
        }

        export default SenderInfo