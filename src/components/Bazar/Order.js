
import { Grid } from '@material-ui/core';
import { useEffect, useState } from 'react';
import "./Bazar.css";

const Order = (props) => {

    const [orderDetailId, setOrderDetailId] = useState('');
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
                    <div className="row justify-content-center">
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
                            </div>
                        </Grid>
                    </div>
                </div>
                : ''}
        </>
    )
}

export default Order