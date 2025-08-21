import { useState } from "react";
import "./Bazar.css";
import fetchData from "../../shared/fetchData";
import { Grid } from "@material-ui/core";
import Add from "@material-ui/icons/Add";
import Remove from "@material-ui/icons/Remove";
import Button from "../UI/Button/Button";
import { useEffect } from "react";

const AcceptOrder = (props) => {

    const [updateData, setUpdateData] = useState();
    const [largeCount, setlargeCount] = useState(0);
    const [mediumCount, setmediumCount] = useState(0);
    const [smallCount, setSmallCount] = useState(0);
    const [loading, setLoading] = useState(false);
    useEffect(() => {

        var info = {
            order: { id: props.orderId }
        }
        var raw = JSON.stringify(info)
        var url = 'management/api/v1/bazarOrders/getOrderInfo'
        fetchData(raw, url).then(response => response.json())
            .then(result => {
                setLoading(false)
                if (result.status == 0) {
                    setlargeCount(parseInt(result.order.largeCount));
                    setmediumCount(parseInt(result.order.mediumCount));
                    setSmallCount(parseInt(result.order.smallCount));
                }
            })
            .catch(error => setLoading(false))
    }, [])


    const acceptOrderSubmit = (values) => {
        var info = {
            order: {
                id: props.orderId,
                acceptedLargeCount: largeCount,
                acceptedMediumCount: mediumCount,
                acceptedSmallCount: smallCount,
            }
        }
        var raw = JSON.stringify(info)
        var url = 'management/api/v1/bazarOrders/acceptOrder'
        fetchData(raw, url).then(response => response.json())
            .then(result => {
                setLoading(false)
                if (result.status == 0) {
                    props.closeModalAndUpdate();
                }
            })
            .catch(error => setLoading(false))
    }
    return (
        <>
            <div className="orderCntnr p-2" >
                <div className="row justify-content-center mt-3">
                    <Grid lg={6} md={6} sm={6} xs={6}>
                        بسته بزرگ
                    </Grid>
                    <Grid lg={2} md={2} sm={2} xs={2} className="text-center">
                        <Add className="icon" onClick={() => {
                            setlargeCount(largeCount + 1);
                        }} />
                    </Grid>
                    <Grid lg={2} md={2} sm={2} xs={2} className="text-center">
                        {largeCount}
                    </Grid>
                    <Grid lg={2} md={2} sm={2} xs={2} className="text-center">
                        <Remove className="icon" onClick={() => {
                            setlargeCount(largeCount > 0 ? largeCount - 1 : 0);
                        }} />
                    </Grid>
                </div>
                <div className="row justify-content-center mt-3">
                    <Grid lg={6} md={6} sm={6} xs={6}>
                        بسته متوسط
                    </Grid>
                    <Grid lg={2} md={2} sm={2} xs={2} className="text-center">
                        <Add className="icon" onClick={() => {
                            setmediumCount(mediumCount + 1);
                        }} />
                    </Grid>
                    <Grid lg={2} md={2} sm={2} xs={2} className="text-center">
                        {mediumCount}
                    </Grid>
                    <Grid lg={2} md={2} sm={2} xs={2} className="text-center">
                        <Remove className="icon" onClick={() => {
                            setmediumCount(mediumCount > 0 ? mediumCount - 1 : 0);
                        }} />
                    </Grid>
                </div>
                <div className="row justify-content-center mt-3">
                    <Grid lg={6} md={6} sm={6} xs={6}>
                        بسته کوچک
                    </Grid>
                    <Grid lg={2} md={2} sm={2} xs={2} className="text-center">
                        <Add className="icon" onClick={() => {
                            setSmallCount(smallCount + 1);
                        }} />
                    </Grid>
                    <Grid lg={2} md={2} sm={2} xs={2} className="text-center">
                        {smallCount}
                    </Grid>
                    <Grid lg={2} md={2} sm={2} xs={2} className="text-center">
                        <Remove className="icon" onClick={() => {
                            setSmallCount(smallCount > 0 ? smallCount - 1 : 0);
                        }} />
                    </Grid>
                </div>
                <div className="row justify-content-center mt-5">
                    <Grid lg={6} md={6} sm={6} xs={6} className="text-center">
                        <Button btnType="Success" className="btnAcc" clicked={acceptOrderSubmit} disabled={largeCount == 0 && mediumCount === 0 && smallCount === 0} >ثبت</Button>
                    </Grid>
                    <Grid lg={6} md={6} sm={6} xs={6} className="text-center">
                        <Button btnType="General" className="btnAcc" clicked={() => props.closeModal()}>برگشت</Button>
                    </Grid>
                </div>
            </div>
        </>
    )
}

export default AcceptOrder;