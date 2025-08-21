
import { Grid } from '@material-ui/core';
import { useEffect, useRef, useState } from 'react';
import "./Bazar.css";
import Button from '../UI/Button/Button';
import Modal from '../UI/Modal/Modal';
import AcceptOrder from './AcceptOrder';
import CancelOrder from './CancelOrder';
import ChangeRegion from './ChangeRegion';
import RegisterContractNumber from './RegisterContractNumber';

const UnitOrder = (props) => {

    const [orderDetailId, setOrderDetailId] = useState('');
    const [modalData, setModalData] = useState()
    const childRef = useRef();
    useEffect(() => { }, [orderDetailId])
    window.addEventListener('click', function (e) {
        const btnId = e.target.id;
        if (!!btnId && btnId !== '' && btnId != undefined && btnId.startsWith("more_")) {
            return null;
        } else {
            setOrderDetailId('');
        }
    });
    const showDetails = (id) => {
        if (orderDetailId === id) {
            setOrderDetailId('');
        } else {
            setOrderDetailId(id);
        }
    }
    const acceptOrder = (id) => {
        setModalData(<AcceptOrder orderId={id} closeModal={() => childRef.current.closeModal()} closeModalAndUpdate={() => {
            childRef.current.closeModal()
            props.reloadGrid();
        }} />)
        childRef.current.openModal()
    }
    const cancelOrder = (id) => {
        setModalData(<CancelOrder orderId={id} closeModal={() => childRef.current.closeModal()} closeModalAndUpdate={() => {
            childRef.current.closeModal()
            props.reloadGrid();
        }} />)
        childRef.current.openModal()
    }
    const registerContractNumber = (id) => {
        setModalData(<RegisterContractNumber orderId={id} closeModal={() => childRef.current.closeModal()} closeModalAndUpdate={() => {
            childRef.current.closeModal()
            props.reloadGrid();
        }} />)
        childRef.current.openModal()
    }
    const changeRegion = (id) => {
        setModalData(<ChangeRegion orderId={id} closeModal={() => childRef.current.closeModal()} closeModalAndUpdate={() => {
            childRef.current.closeModal()
            props.reloadGrid();
        }} />)
        childRef.current.openModal()
    }
    const roles = sessionStorage.getItem("permission");
    return (
        <>
            <tr>
                <td>
                    {props.order.orderNumber}
                </td>
                <td>
                    {props.order.cycleStateText}
                </td>
                <td>
                    {props.order.accountName} {props.order.accountLastName}
                </td>
                <td>
                    {props.order.accountCellNumber}
                </td>
                <td>
                    {props.order.largeCount}/{props.order.mediumCount}/{props.order.smallCount}
                </td>
                <td>
                    {props.order.carrierName}
                </td>
                <td>
                    {props.order.carrierCellNumber}
                </td>
                <td><span style={{ backgroundColor: props.order.colorCode, margin: 'auto', border: '1px solid gray', borderRadius: '50px', width: '15px', height: '15px', display: 'block' }} /></td>
                <td onClick={() => { showDetails(props.order.id) }} id={"more_" + props.order.id}>
                    <div style={{ display: 'flex', textAlign: 'center', justifyContent: 'center', cursor: 'pointer' }} >
                        <div id={"more_" + props.order.id + "_div1"} onClick={() => { showDetails(props.order.id) }} style={{ width: '10px', height: '10px', padding: '1px' }} >
                            <span id={"more_" + props.order.id + "_span1"} onClick={() => { showDetails(props.order.id) }} style={{ width: '100%', height: '100%', display: 'block', backgroundColor: 'gray', borderRadius: '100px', }} ></span>
                        </div>
                        <div id={"more_" + props.order.id + "_div2"} onClick={() => { showDetails(props.order.id) }} style={{ width: '10px', height: '10px', padding: '1px' }} >
                            <span id={"more_" + props.order.id + "_span2"} onClick={() => { showDetails(props.order.id) }} style={{ width: '100%', height: '100%', display: 'block', backgroundColor: 'gray', borderRadius: '100px', }} ></span>
                        </div>
                        <div id={"more_" + props.order.id + "_div3"} onClick={() => { showDetails(props.order.id) }} style={{ width: '10px', height: '10px', padding: '1px' }} >
                            <span id={"more_" + props.order.id + "_span3"} onClick={() => { showDetails(props.order.id) }} style={{ width: '100%', height: '100%', display: 'block', backgroundColor: 'gray', borderRadius: '100px', }} ></span>
                        </div>
                    </div>
                </td>
            </tr>
            {!!orderDetailId && orderDetailId === props.order.id ?
                <div className="details" id={"dtl_" + props.order.id}>
                    <div className="row w-100 ml-0 mr-0 justify-content-center">
                        <Grid lg={11} md={11} sm={11} xs={11} >
                            <div className="row justify-content-center">
                                <Grid lg={3} md={3} sm={6} xs={6} className="mt-2" >
                                    تاریخ و ساعت پیامک:
                                </Grid>
                                <Grid lg={3} md={3} sm={6} xs={6} className="mt-2" >
                                    {!!props.order.smsDate ? props.order.smsDate + "-" + props.order.smsTime : ""}
                                </Grid>
                                <Grid lg={3} md={3} sm={6} xs={6} className="mt-2" >
                                    تاریخ و ساعت ثبت:
                                </Grid>
                                <Grid lg={3} md={3} sm={6} xs={6} className="mt-2" >
                                    {!!props.order.registerDate ? props.order.registerDate + "-" + props.order.registerTime : ""}
                                </Grid>
                                <Grid lg={3} md={3} sm={6} xs={6} className="mt-2" >
                                    تاریخ و ساعت پذیرش:
                                </Grid>
                                <Grid lg={9} md={9} sm={6} xs={6} className="mt-2" >
                                    {!!props.order.acceptDate ? props.order.acceptDate + "-" + props.order.acceptTime : ""}
                                </Grid>
                                <Grid lg={3} md={3} sm={6} xs={6} className="mt-2" >
                                    تعداد پذیرش شده(ب/م/ک):
                                </Grid>
                                {!!props.order.acceptedLargeCount ?
                                    <Grid lg={9} md={9} sm={6} xs={6} className="mt-2" >
                                        {props.order.acceptedLargeCount}/{props.order.acceptedMediumCount}/{props.order.acceptedSmallCount}
                                    </Grid>
                                    :
                                    <Grid lg={9} md={9} sm={6} xs={6} className="mt-2" >
                                    </Grid>
                                }
                                <Grid lg={3} md={3} sm={6} xs={6} className="mt-2" >
                                    آدرس جمع آوری:
                                </Grid>
                                <Grid lg={9} md={9} sm={6} xs={6} className="mt-2" >
                                    {props.order.originRegionName} - {props.order.originText} - پلاک {props.order.originNo}
                                </Grid>
                                <Grid lg={3} md={3} sm={6} xs={6} className="mt-2" >
                                    توضیحات سفارش:
                                </Grid>
                                <Grid lg={9} md={9} sm={6} xs={6} className="mt-2" >
                                    {props.order.orderComment}
                                </Grid>
                                <Grid lg={3} md={3} sm={6} xs={6} className="mt-2" >
                                    شماره قرارداد:
                                </Grid>
                                <Grid lg={9} md={9} sm={6} xs={6} className="mt-2" >
                                    {props.order.contractNumber}
                                </Grid>
                            </div>
                        </Grid>
                    </div>
                    <div className="row w-100 mb-4" dir="ltr">
                        <Grid lg={2} md={2} sm={6} xs={6}>
                            <Button disabled={props.order.cycleState != 'TAEED' && props.order.cycleState != 'REGISTER'} className={props.order.cycleState !== 'TAEED' && props.order.cycleState !== 'REGISTER' ? "disableTrackBtn" : "trackBtn"} clicked={() => { acceptOrder(props.order.id) }} >پذیرش بار</Button>
                        </Grid>
                        <Grid lg={2} md={2} sm={6} xs={6}>
                            <Button disabled={props.order.cycleState != 'ACCEPT'} className={props.order.cycleState !== 'ACCEPT' ? "disableTrackBtn" : "trackBtn"} clicked={() => { registerContractNumber(props.order.id) }} >ثبت قرارداد</Button>
                        </Grid>
                        <Grid lg={2} md={2} sm={6} xs={6}>
                            <Button disabled={props.order.cycleState != 'TAEED' && props.order.cycleState != 'REGISTER'} className={props.order.cycleState !== 'TAEED' && props.order.cycleState !== 'REGISTER' ? "disableTrackBtn" : "trackBtn"} clicked={() => { cancelOrder(props.order.id) }} >لغو سفارش</Button>
                        </Grid>
                        {!!roles && roles.length != 0 && roles.includes('ADMIN_WRITE') ?
                            <Grid lg={2} md={2} sm={6} xs={6}>
                                <Button disabled={props.order.cycleState != 'TAEED' && props.order.cycleState != 'REGISTER'} className={props.order.cycleState !== 'TAEED' && props.order.cycleState !== 'REGISTER' ? "disableTrackBtn" : "trackBtn"} clicked={() => { changeRegion(props.order.id) }} >تغییر ناحیه</Button>
                            </Grid>
                            : ''}
                    </div>
                </div>
                : ''}
            <Modal
                content={modalData}
                ref={childRef}
                closePermission={true}
                closeModal={(event) => { }}
            />
        </>
    )
}

export default UnitOrder