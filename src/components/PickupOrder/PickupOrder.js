import { Grid } from "@material-ui/core";
import "./PickupOrder.css";
import ArrowDropDown from '@material-ui/icons/ArrowDropDown'
import ArrowDropUp from '@material-ui/icons/ArrowDropUp'
import Parcel from "./Parcel/Parcel";
import Button from "../UI/Button/Button";
import fetchData from "../../shared/fetchData";
import { saveAs } from "file-saver";

const PickupOrder = (props) => {

    const toggleParcelShow = (event, id) => {
        if (props.order.parcels == null || props.order.parcels.length == 0) {
            props.getParcels(event, id);
        } else {
            props.emptyParcels(event, id);
        }
    }

    const printBarcode = (event) => {
        var raw = JSON.stringify({
            "pickupOrder": {
                "id": props.order.id,
            }
        })
        var url = 'management/api/v1/reports/pickupOrderBarcode'
        fetchData(raw, url)
            .then(result => {
                return result.blob().then(blob => {
                    const name = 'barcode.pdf';
                    saveAs(blob, name);
                });
            })
            .catch(error => { console.log() })
    }
    const arrowClass = props.order.parcels != null ? <ArrowDropUp className="OrderIcon" /> : <ArrowDropDown className="OrderIcon" />
    const parcelClass = props.order.parcels != null ? "fadeIn" : "fadeOut";

    let parcelList = ''
    parcelList = props.order.parcels !== null ? props.order.parcels.map(p => {
        return <Parcel parcel={p} />
    }) : ''
    return (
        <div className="row justify-content-center mt-2">
            <div className="pckp-order-cntnr">
                <div className="row m-0 w-100">
                    <Grid lg={2} xs={6}>
                        شماره سفارش عملیاتی:
                    </Grid>
                    <Grid lg={2} xs={6}>
                        {props.order.carrierOrderNumber}
                    </Grid>
                    <Grid lg={2} xs={6}>
                        شماره سفارش:
                    </Grid>
                    <Grid lg={2} xs={6}>
                        {props.order.orderNumber}
                    </Grid>
                </div>
                <div className="row m-0 w-100 mt-2">
                    <Grid lg={2} xs={6}>
                        نام فرستنده:
                    </Grid>
                    <Grid lg={2} xs={6}>
                        {props.order.senderName} {props.order.senderLastName}
                    </Grid>
                    <Grid lg={2} xs={6}>
                        تلفن همراه فرستنده:
                    </Grid>
                    <Grid lg={2} xs={6}>
                        {props.order.senderCellNumber}
                    </Grid>
                    <Grid lg={2} xs={6}>
                        واحد عملیاتی:
                    </Grid>
                    <Grid lg={2} xs={6}>
                        {props.order.unitName}
                    </Grid>
                </div>
                <div className="row mt-2" dir="ltr" style={{ borderTop: '1px solid #aba7a7a1' }}>
                    <div onClick={(event) => toggleParcelShow(event, props.order.id)}>{arrowClass}</div>
                    <div className="ml-2 mt-2">
                        <Button className="tpxyr-opr-barcode" btnType="General" clicked={printBarcode}>چاپ بارکد</Button>
                    </div>
                </div>
            </div>
            <div className={parcelClass}>
                <div className="row justify-content-center">
                    {parcelList}
                </div>
            </div>
        </div>
    )
}

export default PickupOrder;