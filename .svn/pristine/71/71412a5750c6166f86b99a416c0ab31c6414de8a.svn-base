import React, { useEffect } from 'react'
import Select from 'react-select'
import Button from '../../UI/Button/Button'
import Input from '../../UI/Input/Input'
import Map from '../../UI/Map/Map'
import './PolygonForm.css'

const PolygonForm = (props) => {

    const [polygons, setPolygons] = React.useState(props.points.length != 0 ? props.points : [])
    const [latitude, setLatitude] = React.useState(35.7624)
    const [longitude, setLongitude] = React.useState(51.3916)
    const [zoom, setZoom] = React.useState(14)
    const [start, setStart] = React.useState(false)
    useEffect(() => {
        if (props.points != null && props.points.length != 0) {
            setLatitude(props.points[0].lat);
            setLongitude(props.points[0].lng);
            setPolygons(props.points);
        }
    }, [props.points])
    const formElementsArray = []
    for (let key in props.polygon) {
        formElementsArray.push({
            id: key,
            config: props.polygon[key]
        });
    }
    const changeMapHandler = (event) => {
        let lat = event.target.getCenter().lat
        let lng = event.target.getCenter().lng
        let zoom = event.target.getZoom()
        setLatitude(lat)
        setLongitude(lng)
        setZoom(zoom)
    }

    const changeLocation = (lat, lng) => {
        setLatitude(lat)
        setLongitude(lng)
    }

    const changePolygon = (plgn) => {
        props.setPolygons(plgn)
    }

    const changeStart = (event) => {
        setStart(start ? false : true)
    }

    const polygonSubmit = (event) => {
        props.polygonSubmit(event, polygons)
    }

    let form = formElementsArray.map(formElement => {
        return (
            <Input
                key={formElement.id}
                elementType={formElement.config.elementType}
                elementConfig={formElement.config.elementConfig}
                value={formElement.config.value}
                invalid={!formElement.config.valid}
                shouldValidate={formElement.config.validation}
                placeholder={formElement.config.placeholder}
                errorMessage={formElement.config.errorMessage}
                col="12 mt-3"
                changed={(event) => props.inputChangedHandler(event, formElement.id)} />
        );
    });
    let unitList = []
    props.units?.map(u => {
        unitList.push({
            value: u.id,
            label: u.name
        })
    })
    return (
        <div>
            <div className="col-md-12 mt-2 small-city-cntnr">
                <Select
                    name="form-field-name"
                    value={props.unit}
                    placeholder="واحد"
                    options={unitList}
                    onChange={props.unitChange}
                    className={props.invalidUnit ? "invalid-select" : ""}
                // className="RegOrderSelectBox"
                />
            </div>
            {form}
            <div className="row justify-content-center">
                <Button btnType="Success" clicked={changeStart}>{start ? 'توقف' : 'شروع'}</Button>
            </div>
            <div className="row justify-content-center mt-3">
                <Map
                    cityId="2"
                    className="polygon-map"
                    lat={latitude}
                    lng={longitude}
                    zoom={zoom}
                    latLngChangeHandler={changeMapHandler}
                    setPolygons={changePolygon}
                    changeLocation={changeLocation}
                    start={start}
                    polygons={polygons}
                />
            </div>
            <div className="row justify-content-center mt-3">
                <Button btnType="Success" clicked={polygonSubmit}>ثبت</Button>
            </div>
        </div>
    )
}

export default PolygonForm