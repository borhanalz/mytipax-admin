
import Edit from "@material-ui/icons/Edit";
import React from "react";
// import Alopeyk from "../../assets/images/alopeyk.png";
import Pudo from "../../assets/images/pudo.png";
// import Snapbox from "../../assets/images/snapp.png";
// import Tinext from "../../assets/images/tinext.png";
import fetchData from "../../shared/fetchData";
import Button from "../UI/Button/Button";
import Modal from "../UI/Modal/Modal";
import './Carrier.css';

const Carrier = (props) => {
    const stateRef = React.useRef();
    const carrierChangeState = () => {
        stateRef.current.openModal();
    }
    const changeStateSubmit = () => {
        var raw = JSON.stringify({
            "carrier": {
                id: props.carrier.id,
            },
        })
        var url = 'management/api/v1/carriers/carrierChangeState'
        fetchData(raw, url)
            .then(response => response.json())
            .then(result => {
                if (result.status == 0) {
                    stateRef.current.closeModal();
                    props.reloadGrid();
                }
            })
            .catch(error => console.log(''))
    }
    const afterCloseModal = (event) => {
    }
    const stateForm = <div>
        <div className="row justify-content-center">
            آیا از تغییر وضعیت مطمئن هستید؟
        </div>
        <div className="row justify-content-center mt-3">
            <div className="col-6 text-center">
                <Button btnType="Success" clicked={changeStateSubmit} >بله</Button>
            </div>
            <div className="col-6 text-center">
                <Button btnType="General" clicked={() => { stateRef.current.closeModal() }} >خیر</Button>
            </div>
        </div>
    </div>
    let imgSrc = '';
    if (props.carrier.type === 'PUDO') {
        imgSrc = Pudo;
    }
    //  else if (props.carrier.type === 'ALOPEYK') {
    //     imgSrc = Alopeyk;
    // } 
    // else if (props.carrier.type === 'SNAPPBOX') {
    //     imgSrc = Snapbox;
    // } else if (props.carrier.type === 'TINEXT') {
    //     imgSrc = Tinext;
    // }
    return (
        <div className="row justify-content-center mt-3" >
            <div className="carrier" >
                <div className="row justify-content-center mt-2" dir="ltr">
                    <div className="col-1 text-left">
                        <Edit className="edit-icon" onClick={(event) => { props.editCarrier(event, props.carrier.id) }} />
                    </div>
                    <div className="col-11 text-left">
                    </div>
                </div>
                <div className="row mt-3" dir="rtl">
                    <div className="col-3 pickup-service-col-small mt-1" >
                        <div className="row">
                            <div className="col-3">
                                <img src={imgSrc} width="50px" />
                            </div>
                            <div className="col-9">
                                {props.carrier.description}
                            </div>
                        </div>
                    </div>
                    <div className="col-3 pickup-service-col-small mt-1" >
                        نام پشتیبان:&nbsp;
                        {props.carrier.supportName}
                    </div>
                    <div className="col-3 pickup-service-col-small mt-1" >
                        شماره تماس پشتیبان:&nbsp;
                        {props.carrier.supportCellNumber}
                    </div>
                    <div className="col-3 pickup-service-col-small mt-1" >
                        وضعیت:&nbsp;
                        {props.carrier.isActive != "" && props.carrier.isActive == "1" ? "فعال است" : "فعال نیست"}
                    </div>
                </div>
                <div className="row ml-3" dir="ltr" >
                    <Button btnType="General" clicked={carrierChangeState} >تغییر وضعیت</Button>
                </div>
            </div>
            <Modal
                content={stateForm}
                ref={stateRef}
                closePermission={true}
                closeModal={(event) => afterCloseModal(event)}
            />
        </div>
    )
}

export default Carrier;