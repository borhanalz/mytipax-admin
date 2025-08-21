import React from 'react'
import './Title.css'
import Button from '../../UI/Button/Button'

const Title = (props) => {
    const titleClass = props.title.isActive == '1' ? "Title" : "DeactiveTitle"
    const permission = sessionStorage.getItem("permission")
    return (
        <div className="row justify-content-center mt-3">
            <div className={titleClass} onClick={props.chooseTitle}>
                {!!permission && permission.includes('CONTENT_WRITE') ?
                    <div className="row pl-4" dir="ltr" style={{ height: '0px' }}>
                        <Button btnType="Edit" clicked={props.editTitle} >ویرایش</Button>
                    </div>
                    : ''
                }
                <div className="row justify-content-center">
                    <div className="col-3 small-faq-title">
                        {props.title.description}
                    </div>
                    <div className="col-2 small-faq-col">
                        وضعیت:
    </div>
                    <div className="col-2 small-faq-col">
                        {props.title.isActive == '1' ? 'فعال است' : 'فعال نیست'}
                    </div>

                    {!!permission && permission.includes('CONTENT_WRITE') ?
                        <div className="col-2 small-faq-col">
                            <Button className="TitleBtn" btnType="General" clicked={props.addNewContent}>افزودن سوال</Button>
                        </div>
                        : ''
                    }
                    {!!permission && permission.includes('CONTENT_WRITE') ?
                        <div className="col-2 ml-4 small-faq-col">
                            <Button className="TitleBtn" btnType="General" clicked={props.titleChangeState}>تغییر وضعیت</Button>
                        </div>
                        : ''
                    }
                </div>
            </div>
        </div>
    )
}

export default Title