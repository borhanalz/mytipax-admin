import React from 'react'
import './User.css'
import Button from '../UI/Button/Button'

        const User = (props) => {
    const userClass = props.user.isActive == '1' ? "ActiveUser" : "DeactiveUser"
    const permission = sessionStorage.getItem("permission")
    return (
            <div className="row justify-content-center">
            
                <div className={userClass}>
                    {!!permission && permission.includes('USER_WRITE') ?
                            <div className="row pl-4" dir="ltr" style={{height: '0px'}}>
                                <Button btnType="Edit" clicked={props.editUser} >ویرایش</Button>
                            </div>
                                : ''
                    }
                    <div className="row">
            
                        <div className="col-3 small-user-col">
                            نام و نام خانوادگی:
                        </div>
                        <div className="col-3 small-user-col">
                            <div>{props.user.name} {props.user.lastname}</div>
                        </div>
                        <div className="col-3 small-user-col">
                            نام کاربری:
                        </div>
                        <div className="col-3 small-user-col">
                            <div>{props.user.username}</div>
                        </div>
                    </div>
                    <div className="row mt-3">
                        <div className="col-3 small-user-col">
                            تلفن همراه:
                        </div>
                        <div className="col-3 small-user-col">
                            <div>{props.user.cellNumber}</div>
                        </div>
                        <div className="col-3 small-user-col">
                            وضعیت کاربر:
                        </div>
                        <div className="col-3 small-user-col">
                            <div>{props.user.isActive == '1' ? 'فعال است' : 'فعال نیست'}</div>
                        </div>
                    </div>
                    {!!permission && permission.includes('USER_WRITE') ?
                            <div className="row pr-3" dir="ltr">
                                <div className="pr-2 pl-2">
                                    <Button btnType="State" clicked={props.changeStateUser} >تغییر وضعیت</Button>
                                </div>
                            </div>
                                : ''
                    }
                </div>
            </div>
            )
}

export default User