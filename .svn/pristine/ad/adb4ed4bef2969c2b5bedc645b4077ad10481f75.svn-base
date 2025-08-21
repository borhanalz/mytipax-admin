import { Grid } from "@material-ui/core";
import "./LockerOrder.css";

const LockerOrder = (props) => {
  return (
    <div className="row justify-content-center mt-2">
      <div className="last-mile-row">
        <div className="row m-0">
          <Grid lg={2} xs={12} className="mt-2">
            ردیف:
          </Grid>
          <Grid lg={2} xs={12} className="mt-2">
            {props.index}
          </Grid>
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
          <Grid lg={2} xs={12} className="mt-2">
            شماره همراه ثبت کننده:
          </Grid>
          <Grid lg={2} xs={12} className="mt-2">
            {props.order.registerCellNumber}
          </Grid>
          <Grid lg={2} xs={12} className="mt-2">
            شماره سفارش لاکر:
          </Grid>
          <Grid lg={2} xs={12} className="mt-2">
            {props.order.lockerOrderNumber}
          </Grid>
          <Grid lg={2} xs={12} className="mt-2">
            عنوان لاکر:
          </Grid>
          <Grid lg={2} xs={12} className="mt-2">
            {props.order.lockerName}
          </Grid>
        </div>
        <div className="row m-0">
          <Grid lg={2} xs={12} className="mt-2">
            آدرس لاکر:
          </Grid>
          <Grid lg={10} xs={12} className="mt-2">
            {props.order.lockerAddress}
          </Grid>
        </div>
      </div>
    </div>
  );
};
export default LockerOrder;
