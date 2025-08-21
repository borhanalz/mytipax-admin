import Button from "../UI/Button/Button";
import Modal from "../UI/Modal/Modal";
import React, { useRef, useState } from "react";
import "./ParcelType.css";
import FetchData from "../../shared/fetchData";
import Edit from "@material-ui/icons/Edit";

const ParcelType = (props) => {

    const [parcelTypeId, setParcelTypeId] = useState('');
    const childRef = useRef();
    const changeStateParcelType = (event, id) => {
        setParcelTypeId(id);
        childRef.current.openModal();
    }
    const changeStateParcelTypeSubmit = (event) => {
        const info = {
            parcelType: {
                id: parcelTypeId
            }
        }
        var raw = JSON.stringify(info)
        var url = 'management/api/v1/parceltypes/changeParcelTypeState'
        FetchData(raw, url).then(response => response.json())
            .then(result => {
                if (result.status == 0) {
                    props.reloadGrid();
                    childRef.current.closeModal();
                }
            })
            .catch(error => () => { console.log() })
    }
    const afterCloseModal = (event) => {

    }
    const content = <>
        <div className="row justify-content-center">
            آیا از تغییر وضعیت مطمئن هستید؟
        </div>
        <div className="row justify-content-center mt-5">
            <div className="col-6">
                <Button btnType="Success" clicked={changeStateParcelTypeSubmit} >بله</Button>
            </div>
            <div className="col-6">
                <Button btnType="General" clicked={() => { childRef.current.closeModal() }} >خیر</Button>
            </div>
        </div>
    </>
    return (
        <div className="row justify-content-center mt-4">
            <div className="parcel-cntnr">
                <div className="row" dir="ltr">
                    <div className="col-1">
                        <Button btnType="Edit" clicked={(event) => { props.editParcelType(event, props.parcelType.id) }} className="ParcelListIcon" />
                    </div>
                </div>
                <div className="row">
                    <div className="col-3 mt-2 text-right">
                        شرح نوع کالا:
                    </div>
                    <div className="col-3 mt-2 text-right">
                        {props.parcelType.description}
                    </div>
                    <div className="col-3 mt-2 text-right">
                        حداکثر طول مرسوله:
                    </div>
                    <div className="col-3 mt-2 text-right">
                        {props.parcelType.maxLength}
                    </div>
                    <div className="col-3 mt-2 text-right">
                        حداکثر عرض مرسوله:
                    </div>
                    <div className="col-3 mt-2 text-right">
                        {props.parcelType.maxWidth}
                    </div>
                    <div className="col-3 mt-2 text-right">
                        حداکثر ارتفاع مرسوله:
                    </div>
                    <div className="col-3 mt-2 text-right">
                        {props.parcelType.maxHeight}
                    </div>
                    <div className="col-3 mt-2 text-right">
                        حداکثر وزن مرسوله:
                    </div>
                    <div className="col-3 mt-2 text-right">
                        {props.parcelType.maxWeight}
                    </div>
                    <div className="col-3 mt-2 text-right">
                        حداقل ارزش مرسوله:
                    </div>
                    <div className="col-3 mt-2 text-right">
                        {props.parcelType.minValue != null && props.parcelType.minValue != "" ? props.parcelType.minValue.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",") : ""} ریال
                    </div>
                    <div className="col-3 mt-2 text-right">
                        حداکثر ارزش مرسوله:
                    </div>
                    <div className="col-3 mt-2 text-right">
                        {props.parcelType.maxValue != null && props.parcelType.maxValue != "" ? props.parcelType.maxValue.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",") : ""} ریال
                    </div>
                    <div className="col-3 mt-2 text-right">
                        وضعیت:
                    </div>
                    <div className="col-3 mt-2 text-right">
                        {props.parcelType.isActive != null && props.parcelType.isActive != "" && props.parcelType.isActive === "1" ? "فعال است" : "فعال نیست"}
                    </div>
                </div>
                <div className="row w-100" dir="ltr">
                    <Button btnType="General" clicked={(event) => { changeStateParcelType(event, props.parcelType.id) }} >تغییر وضعیت</Button>
                </div>
            </div>
            <Modal
                content={content}
                ref={childRef}
                closeModal={(event) => afterCloseModal(event)}
            />
        </div>
    )
}

export default ParcelType;