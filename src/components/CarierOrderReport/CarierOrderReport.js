import { Button, Popover, Typography } from "@mui/material";
import Modal from "../UI/Modal/Modal";
import { useRef, useState } from "react";
import ChangeCancelReason from "./operations/ChangeCancelReason";
import ChangePickupTime from "./operations/ChangePickupTime";
import CancelOrder from "../../containers/FinalOrders/Operations/CancelOrder";

const CarierOrderReport = (props) => {
  const [anchorEl, setAnchorEl] = useState(null);
  const [modalContent, setModalContent] = useState("");

  const ref = useRef();
  const order = props.order;

  const handleClick = (event) => {
    setAnchorEl(anchorEl ? null : event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  const changeOrderCancelReason = () => {
    handleClose();
    setModalContent(
      <ChangeCancelReason
        reloadGrid={() => {
          ref.current.closeModal();
          props.reloadGrid();
        }}
        order={order}
      />
    );
    ref.current.openModal();
  };
  const changeOrderPickupTime = () => {
    handleClose();
    setModalContent(
      <ChangePickupTime
        reloadGrid={() => {
          ref.current.closeModal();
          props.reloadGrid();
        }}
        order={order}
      />
    );
    ref.current.openModal();
  };
  const cancelOrder = () => {
    handleClose();
    setModalContent(
      <CancelOrder
        reloadGrid={() => {
          ref.current.closeModal();
          props.reloadGrid();
        }}
        orderId={order.id}
      />
    );
    ref.current.openModal();
  };
  const afterCloseModal = (event) => {};

  const open = Boolean(anchorEl);
  const id = open ? order.id : undefined;

  return (
    <>
      <tr>
        <td>{order.orderNumber}</td>
        <td>
          {order.registerName} {order.registerLastName}
        </td>
        <td>{order.registerCellNumber}</td>
        <td>{order.tehranCode}</td>
        <td>{order.pickupDate}</td>
        <td>
          {order.pickupFromTime}-{order.pickupToTime}
        </td>
        <td>{order.historyPickupDate}</td>
        <td>{order.historyPickupTime}</td>
        <td>{order.pickupState}</td>
        <td>{order.cancelState}</td>
        <td>{!!order.cancelReason ? order.cancelReason : ""}</td>
        <td>{order.lastUpdateUser}</td>
        <td style={{ paddingRight: 5, paddingLeft: 5 }}>
          <Button
            aria-describedby={id}
            // variant="contained"
            style={{ color: "black", fontSize: 12, fontFamily: "IRYEKANlight" }}
            onClick={handleClick}
          >
            ویرایش
          </Button>
          <Popover
            id={id}
            open={open}
            anchorEl={anchorEl}
            onClose={handleClose}
            anchorOrigin={{
              vertical: "bottom",
              horizontal: "left",
            }}
          >
            <div className="row m-0 pl-2 pr-2">
              <Button
                // variant="contained"
                disabled={!!order.cancelReason ? false : true}
                style={{
                  color: "black",
                  fontSize: 12,
                  fontFamily: "IRYEKANlight",
                }}
                onClick={changeOrderCancelReason}
              >
                تغییر علت کنسلی
              </Button>
            </div>
            <div className="row m-0 pl-2 pr-2">
              <Button
                // variant="contained"
                disabled={!!order.cancelReason ? true : false}
                style={{
                  color: "black",
                  fontSize: 12,
                  fontFamily: "IRYEKANlight",
                }}
                onClick={cancelOrder}
              >
                کنسل کردن سفارش
              </Button>
            </div>
            <div className="row m-0 pl-2 pr-2">
              <Button
                // variant="contained"
                disabled={!!order.cancelReason ? true : false}
                style={{
                  color: "black",
                  fontSize: 12,
                  fontFamily: "IRYEKANlight",
                }}
                onClick={changeOrderPickupTime}
              >
                تغییر زمان جمع آوری
              </Button>
            </div>
          </Popover>
        </td>
      </tr>
      <Modal
        content={modalContent}
        ref={ref}
        closePermission={true}
        closeModal={(event) => afterCloseModal(event)}
      />
    </>
  );
};

export default CarierOrderReport;
