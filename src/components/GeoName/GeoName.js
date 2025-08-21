import React from 'react'
import './GeoName.css'
import Button from '../UI/Button/Button'

        const GeoName = (props) => {
    const geoNameClass = props.geoName.isActive == '1' ? "ActiveGeoName" : "DeactiveGeoName"
    const permission = sessionStorage.getItem("permission")
    return (
            <div className="row justify-content-center mt-3">
                <div className={geoNameClass}>
                    {!!permission && permission.includes('GEONAME_WRITE') ?
                            <div className="row pl-4" dir="ltr" style={{height: '0px'}}>
                                <Button btnType="Edit" clicked={props.editGeoName} >ویرایش</Button>
                            </div>
                                : ''
                    }
                    <div className="row justify-content-center">
                        <div className="col-1 small-geo-col">
                            نام:
                        </div>
                        <div className="col-4 small-geo-col">
                            {props.geoName.description}
                        </div>
                        <div className="col-2 small-geo-col">
                            قابلیت جمع آوری:
                        </div>
                        <div className="col-2 small-geo-col">
            
                            {props.geoName.supportFirstMile == '0' ? 'ندارد' : 'دارد'}
                        </div>
                        <div className="col-1 small-geo-col">
                            وضعیت:
                        </div>
                        <div className="col-2 small-geo-col">
                            {props.geoName.isActive == '1' ? 'فعال است' : 'فعال نیست'}
            
                        </div>
                    </div>
                    <hr />
                    {!!permission && permission.includes('GEONAME_WRITE') ?
                            <div className="row pr-4">
                                <div className="col-2 small-geo-btn">
                                    <Button className="GeoNameBtn" btnType="General" clicked={props.changeStateGeoName} >تغییر وضعیت</Button>
                                </div>
                            </div>
                                : ''
                    }
                </div>
            </div>
            )
}

export default GeoName