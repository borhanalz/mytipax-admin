import React from 'react'
import Edit from '@material-ui/icons/Edit'
import './Polygon.css'
import Button from '../UI/Button/Button'

const Polygon = (props) => {
    return (
        <div className="row justify-content-center mt-2">
            <div className="polygon">
                <div className="row justify-content-center mt-2" dir="ltr">
                    <div className="col-1 text-left">
                        <Edit className="edit-icon" onClick={(event) => props.editPolygon(event, props.info.id)} />
                    </div>
                    <div className="col-11 text-left">
                    </div>
                </div>
                <div className="row justify-content-center">
                    <div className="col-3 tipaxyar-col-small">
                        نام محدوده:&nbsp; {props.info.polygonName}
                    </div>
                    <div className="col-3 tipaxyar-col-small">
                        کد محدوده:&nbsp; {props.info.polygonCode}
                    </div>
                    <div className="col-3 DesktopOnly">
                        محدوده:&nbsp; {props.info.polygon != null && props.info.polygon != '' ? props.info.polygon.substring(0, 30) : ''}
                    </div>
                    <div className="col-3 tipaxyar-col-small">
                        وضعیت:&nbsp; {props.info.isActive != null && props.info.isActive == '1' ? "فعال است" : "فعال نیست"}
                    </div>
                </div>
                <div className="row justify-content-center mt-2" dir="ltr">
                    <div className="col-2 text-left tipaxyar-col-small">
                        <Button className="agency-btn" btnType="General" clicked={(event) => props.polygonChangeState(event, props.info.id)} >تغییر وضعیت</Button>
                    </div>
                    <div className="col-10 text-left">
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Polygon