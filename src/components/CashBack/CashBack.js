import React from 'react'
import Button from '../UI/Button/Button'
import './CashBack.css'

const CashBackForm = (props) => {
    const child = React.useRef();
    const dsct = props.cashBack
    const dsctClass = dsct.isActive == '1' ? "active-discount pb-1" : "deactive-discount pb-1"
    const permission = sessionStorage.getItem("permission")
    return (
        <div className='row justify-content-center mt-2'>
            <div className={dsctClass}>
                {!!permission && permission.includes('CASH_BACK_WRITE') ?
                    <div className="row pl-4" dir="ltr" style={{ height: '0px' }}>
                        <Button btnType="Edit" clicked={(event) => props.editCashBack(event, dsct.id)} >ویرایش</Button>
                    </div>
                    : ''
                }

                <div className="row">
                    <div className="col-2 small-geo-col">
                        شرح:
                    </div>
                    <div className="col-2 small-geo-col">
                        {dsct.description}
                    </div>
                    <div className="col-2 small-geo-col">
                        تاریخ ثبت:
                    </div>
                    <div className="col-2 small-geo-col">
                        {dsct.registerDate}
                    </div>
                    <div className="col-2 small-geo-col">
                        تاریخ اعتبار از:
                    </div>
                    <div className="col-2 small-geo-col">
                        {dsct.fromDate}
                    </div>
                    <div className="col-2 small-geo-col">
                        تاریخ اعتبار تا:
                    </div>
                    <div className="col-2 small-geo-col">
                        {dsct.toDate}
                    </div>
                    <div className="col-2 small-geo-col">
                        درصد:
                    </div>
                    <div className="col-2 small-geo-col">
                        {dsct.cashBackPercent}
                    </div>
                </div>
            </div>
        </div>
    )
}
export default CashBackForm