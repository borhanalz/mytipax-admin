import { Grid } from "@material-ui/core";
import "./ChangeDestinationOrder.css";

const ChangeDestinationOrder = (props) => {
    return (
        <div className="row justify-content-center mt-2">
            <div className="last-mile-row">
                <div className="row m-0">
                    <Grid lg={2} xs={12} className="mt-2">
                        شماره سفارش:
                    </Grid>
                    <Grid lg={2} xs={12} className="mt-2">
                        {props.order.orderNumber}
                    </Grid>
                    <Grid lg={2} xs={12} className="mt-2">
                        شماره پیگیری:
                    </Grid>
                    <Grid lg={2} xs={12} className="mt-2">
                        {props.order.trackNumber}
                    </Grid>
                    <Grid lg={2} xs={12} className="mt-2">
                        تاریخ ثبت:
                    </Grid>
                    <Grid lg={2} xs={12} className="mt-2">
                        {props.order.registerDate}-{props.order.registerTime}
                    </Grid>
                </div>
                <div className="row m-0">
                    <Grid lg={2} xs={12} className="mt-2">
                        نام ثبت کننده:
                    </Grid>
                    <Grid lg={2} xs={12} className="mt-2">
                        {props.order.registerName}
                    </Grid>
                    <Grid lg={2} xs={12} className="mt-2">
                        نام خانوادگی:
                    </Grid>
                    <Grid lg={2} xs={12} className="mt-2">
                        {props.order.registerLastName}
                    </Grid>
                    <Grid lg={2} xs={12} className="mt-2">
                        تلفن همراه:
                    </Grid>
                    <Grid lg={2} xs={12} className="mt-2">
                        {props.order.registerCellNumber}
                    </Grid>
                </div>
                <div className="row m-0">
                    <Grid lg={2} xs={12} className="mt-2">
                        شهر مقصد:
                    </Grid>
                    <Grid lg={2} xs={12} className="mt-2">
                        {props.order.destinationCityDescription}
                    </Grid>
                </div>
                <div className="row m-0">
                    <Grid lg={2} xs={12} className="mt-2">
                        مقصد پیشین:
                    </Grid>
                    <Grid lg={10} xs={12} className="mt-2">
                        {props.order.oldDestinationText}
                    </Grid>
                </div>
            </div>
        </div>
    )
}
export default ChangeDestinationOrder;