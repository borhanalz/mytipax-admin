import React from 'react'
import Button from '../UI/Button/Button'
import './Account.css'

const Account = (props) => {

    const account = props.account

    const permission = sessionStorage.getItem("permission")
    return (
        <div className="row justify-content-center mt-3">
            <div className="Account">
                {account.isBlock != null && account.isBlock == "1" ?
                    <div className="row" dir="rtl">
                        <div className='block-account'>
                            این مشتری بلاک شده است
                        </div>
                    </div>
                    : ""}
                <div className="row justify-content-center">

                    <div className="col-2 small-acc-col">
                        شناسه حساب:
                    </div>
                    <div className="col-2 small-acc-col">
                        {account.id}
                    </div>
                    <div className="col-2 small-acc-col">
                        نام:
                    </div>
                    <div className="col-2 small-acc-col">
                        {account.name}
                    </div>
                    <div className="col-2 small-acc-col">
                        نام خانوادگی:
                    </div>
                    <div className="col-2 small-acc-col">
                        {account.lastName}
                    </div>
                </div>
                <div className="row justify-content-center mt-2">

                    <div className="col-2 small-acc-col">
                        شماره همراه:
                    </div>
                    <div className="col-2 small-acc-col">
                        {account.cellNumber}
                    </div>
                    <div className="col-2 small-acc-col">
                        بازاریاب است؟
                    </div>
                    <div className="col-2 small-acc-col">
                        {account.isMarketer != null && account.isMarketer == "1" ? "بله" : "خیر"}
                    </div>
                    <div className="col-2 small-acc-col">
                        بازاریاب است؟
                    </div>
                    <div className="col-2 small-acc-col">
                        {account.isMarketer != null && account.isMarketer == "1" ? "بله" : "خیر"}
                    </div>
                    <div className="col-2 small-acc-col">
                        موجودی حساب:
                    </div>
                    <div className="col-2 small-acc-col">
                        {account.balance != null && account.balance != '' ? account.balance.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",") : ''}
                        تومان
                        <div className="col-2 small-acc-col">
                        </div>
                        <div className="col-2 small-acc-col">
                        </div>
                    </div>
                    <hr />
                    <div className="row w-100" dir="ltr">


                        {!!permission && permission.includes('ACCOUNT_WRITE') ?
                            <div className="col-2 small-acc-btn">
                                <Button className="AccountBtn" btnType="General" clicked={props.raiseCredit} >افزایش اعتبار</Button>
                            </div>
                            : ''
                        }

                        {!!permission && permission.includes('ACCOUNT_WRITE') ?
                            <div className="col-2 small-acc-btn">
                                <Button className="AccountBtn" btnType="General" clicked={props.decreaseCredit} >کاهش اعتبار</Button>
                            </div>
                            : ''
                        }

                        <div className="col-2 small-acc-btn">
                            <Button className="AccountBtn" btnType="General" clicked=
                                {props.financialTransactional}
                            >ریز تراکنش مالی</Button>
                        </div>
                        <div className="col-2 small-acc-btn">
                            <Button className="AccountBtn" btnType="General" clicked=
                                {props.assignAsMarketer}
                            >ثبت بازاریاب</Button>
                        </div>
                        <div className="col-2 small-acc-btn">
                            <Button className="AccountBtn" btnType="General" clicked=
                                {props.blockAccount}
                            >بلاک/آنبلاک کردن</Button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Account