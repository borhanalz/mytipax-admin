import React from 'react'
import './Content.css'
import Button from '../../UI/Button/Button'

const Content = (props) => {
    const permission = sessionStorage.getItem("permission")
    return (
        <div className="row justify-content-center mt-2">
            <div className="FaqContent">
                {!!permission && permission.includes('CONTENT_WRITE') ?
                    <div className="row pl-4" dir="ltr" style={{ height: '0px' }}>
                        <Button btnType="Edit" clicked={props.editContent} >ویرایش</Button>
                    </div>
                    : ''
                }
                <div className="row pr-3 ml-5">
                    <div className="ContentHeader">سوال:</div>
                    <div className="ContentRequest">{props.content.question.substring(0, 200)}...</div>
                </div>
                <div className="row pr-3">
                    <div className="ContentHeader">پاسخ:</div>
                    <div className="ContentResponse">{props.content.response.substring(0, 200)}...</div>
                </div>
                <div className="row pr-3">
                    <div className="ContentStateHeader">وضعیت:</div>
                    <div className="ContentState">{props.content.isActive == '1' ? 'فعال است' : 'فعال نیست'}</div>
                </div>
                <hr />
                {!!permission && permission.includes('CONTENT_WRITE') ?
                    <div className="row mt-1">
                        <div className="col-2 small-cntnt-btn">
                            <Button className="ContentBtn" btnType="General" clicked={props.contentChangeState}>تغییر وضعیت</Button>
                        </div>
                    </div>
                    : ''
                }
            </div>
        </div>
    )
}

export default Content