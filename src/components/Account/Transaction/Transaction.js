import React from 'react'
import './Transaction.css'

const Transaction = (props) => {
    return (
        <div className="row justify-content-center mt-2">
            <div className="Transaction">
                <div className="row justify-content-center">
                    <div className="col-2 small-trns-title">
                        {props.transaction.changeType == '0' ? 'کاهش اعتبار' : 'افزایش اعتبار'}
                    </div>
                    <div className="col-2 small-trns-col">
                        {props.transaction.changeType == '0' ? 'علت کاهش' : 'علت افزایش'}
                    </div>
                    <div className="col-3 small-trns-col">
                        {props.transaction.description}
                    </div>
                    <div className="col-2 small-trns-col">
                        مبلغ
                    </div>
                    <div className="col-2 small-trns-col">
                        {props.transaction.value}
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Transaction