import React from 'react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faBars, faEnvelope } from '@fortawesome/free-solid-svg-icons'
import Tooltip from '../../UI/Tooltip/Tooltip'

const OrderDetails = (props) => {

    return (
        <div className="FinalOrderParcel">
            <div className="row justify-content-center">
                <div className="col-1">
                    <Tooltip head={< FontAwesomeIcon icon={faBars} className="prcl-icon icon-ord" />} text='جزئیات سفارش' />
                </div>
                <div className="col-2 small-orders-prcls-col">
                    وضعیت سفارش:&ensp;&ensp;
                    {props.order.contractState}
                </div>
                <div className="col-2 small-orders-prcls-col">
                    هزینه سفارش:&ensp;&ensp;
                    {props.order.finalAmount != null && props.order.finalAmount != '' ? props.order.finalAmount.replace(/\B(?=(\d{3})+(?!\d))/g, ",") : ''} تومان
                </div>
                <div className="col-2 small-orders-prcls-col">
                    نام ثبت کننده:&ensp;&ensp;
                    {props.order.registerName} {props.order.registerLastName}
                </div>
                <div className="col-3 small-orders-prcls-col">
                    شماره همراه:&ensp;&ensp;
                    {props.order.registerCellNumber}
                </div>
                <div className="col-2 small-orders-prcls-col">
                    نماینده:&ensp;&ensp;
                    {props.order.carrierDescription}
                </div>
            </div>
        </div>
    )
}

export default OrderDetails