import React, { useEffect, useRef, useState } from "react";
import "./Monitor.css";
import ArrowDropDown from "@material-ui/icons/ArrowDropDown";
import ArrowDropUp from "@material-ui/icons/ArrowDropUp";
import Parcel from "./Parcel/Parcel";
import Button from "../UI/Button/Button";
import OrderDetails from "./OrderDetails/OrderDetails";
import ReceiverInfo from "./ReceiverInfo/ReceiverInfo";
import SenderInfo from "./SenderInfo/SenderInfo";
import Modal from "../UI/Modal/Modal";
import Settings from "@material-ui/icons/Settings";
import ChangeBranch from "./ChangeBranch/ChangeBranch";
import CancelOrder from "./CancelOrder/CancelOrder";
import FetchData from "../../shared/fetchData";

const Monitor = (props) => {
  const [showParcels, setShowParcels] = useState("FinalOrderFadeOut");
  const [orderId, setOrderId] = useState("");
  const [showBtns, setShowBtns] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [modalContent, setModalContent] = useState(false);

  const childRef = useRef();
  const oprtnRef = useRef();

  useEffect(() => {
    if (props.order.parcels === null) {
      setShowParcels("FinalOrderFadeOut");
    }
  }, []);
  const toggleParcelShow = (event, id) => {
    if (props.order.parcels === null) {
      props.getParcels(event, id);
      if (props.showGrid == false) {
        childRef.current.openModal();
        setOrderId(id);
      }
    } else {
      props.emptyParcels(event, id);
    }
  };

  const toggleShowButtons = (event) => {
    if (showBtns == true) {
      setShowBtns(false);
    } else {
      setShowBtns(true);
    }
  };
  const afterCloseModal = (event) => {
    props.emptyParcels(event, orderId);
  };
  const reloadGrid = () => {
    oprtnRef.current.closeModal();
    props.reloadGrid();
  };
  const changeBranch = (event) => {
    setModalContent(
      <ChangeBranch orderId={props.order.id} closeModal={reloadGrid} />
    );
    oprtnRef.current.openModal();
  };
  const cancelOrder = (event) => {
    setModalContent(
      <CancelOrder orderId={props.order.id} closeModal={reloadGrid} />
    );
    oprtnRef.current.openModal();
  };
  const notPickupOrderSubmit = (event) => {
    var info = {
      orderId: props.order.id,
    };
    var raw = JSON.stringify(info);
    var url = "management/api/v1/orders/changeOrderStateToNotPickup";
    FetchData(raw, url)
      .then((response) => response.json())
      .then((result) => {
        if (result.status == "0") {
          oprtnRef.current.closeModal();
        }
      })
      .catch((error) => console.log(error));
  };
  const notPickupOrder = (event) => {
    setModalContent(
      <>
        <div className="row justify-content-center">
          از تغییر وضعیت سفارش به جمع آوری ناموفق مطمئن هستید؟
        </div>
        <div className="row justify-content-center mt-4">
          <div className="col-6">
            <Button
              btnType="General"
              clicked={() => {
                oprtnRef.current.closeModal();
              }}
            >
              خیر
            </Button>
          </div>
          <div className="col-6">
            <Button btnType="Success" clicked={notPickupOrderSubmit}>
              بله
            </Button>
          </div>
        </div>
      </>
    );
    oprtnRef.current.openModal();
  };
  const showGrid = props.showGrid;
  let orderClass = "FinalOrder";
  let btnClass = "FinalOrdBtn";
  let headerClass = "header";
  if (props.order.contractState == "تایید مشتری") {
    orderClass = "FinalTaeedOrder";
    btnClass = "TaeedBtn";
    headerClass = "FinalTaeedHeader";
  } else if (props.order.contractState == "تخصیص پیک") {
    orderClass = "FinalTakhsisOrder";
    btnClass = "TakhsisBtn";
    headerClass = "FinalTakhsisHeader";
  } else if (props.order.contractState == "جمع آوری شده") {
    orderClass = "FinalPickupOrder";
    btnClass = "PickupBtn";
    headerClass = "FinalPickupHeader";
  } else if (props.order.contractState == "تحویل به شعبه مبدا") {
    orderClass = "FinalShobeOrder";
    btnClass = "ShobeBtn";
    headerClass = "FinalShobeHeader";
  } else if (props.order.contractState == "تحویل به گیرنده") {
    orderClass = "FinalTahvilOrder";
    btnClass = "TahvilBtn";
    headerClass = "FinalTahvilHeader";
  } else if (props.order.contractState == "لغو شده") {
    orderClass = "FinalCancelOrder";
    btnClass = "CancelBtn";
    headerClass = "FinalCancelHeader";
  }
  let parcelList = "";
  parcelList =
    props.order.parcels !== null
      ? props.order.parcels.map((p) => {
          return <Parcel parcel={p} />;
        })
      : "";
  const arrowClass =
    props.order.parcels !== null ? (
      <ArrowDropUp className="FinalOrdIcon" />
    ) : (
      <ArrowDropDown className="FinalOrdIcon" />
    );
  const parcelClass = props.showParcels;
  const permission = sessionStorage.getItem("permission");
  let pickup = "";
  if (props.order.pickupDate != null && props.order.pickupDate != "") {
    pickup = (
      <div className="row">
        <div className="col-6 text-center p-0">{props.order.pickupDate}</div>
        <div className="col-2 text-center p-0">{props.order.pickupTime}</div>
      </div>
    );
  }
  const detailModal = (
    <div className="dtls-modal">
      <div className="row justify-content-center">{parcelList}</div>
      <div className="row justify-content-center">
        {props.order.parcels !== null ? (
          <OrderDetails order={props.order} />
        ) : (
          ""
        )}
      </div>
      <div className="row justify-content-center">
        {props.order.parcels !== null ? <SenderInfo order={props.order} /> : ""}
      </div>
      <div className="row justify-content-center">
        {props.order.parcels !== null ? (
          <ReceiverInfo order={props.order} />
        ) : (
          ""
        )}
      </div>
    </div>
  );

  return (
    <div className={!showGrid ? "display-row col-4" : ""}>
      <div className="row justify-content-center mt-2">
        <div className={orderClass}>
          <div className="row justify-content-center">
            <div
              className={[
                "small-f-ord-grid",
                showGrid ? "col-3" : "col-12",
              ].join(" ")}
            >
              <div className="row">
                <div className={["col-6", headerClass].join(" ")}>
                  تاریخ جمع آوری:
                </div>
                <div className="col-6" style={{ color: "gray" }}>
                  {pickup}
                </div>
              </div>
            </div>
            <div
              className={[
                "small-f-ord-grid",
                showGrid ? "col-3" : "col-12",
              ].join(" ")}
            >
              <div className="row">
                <div className={["col-6", headerClass].join(" ")}>فرستنده:</div>
                <div className="col-6" style={{ color: "gray" }}>
                  {props.order.senderName} {props.order.senderLastName}
                </div>
              </div>
            </div>
            <div
              className={[
                "small-f-ord-grid",
                showGrid ? "col-3" : "col-12",
              ].join(" ")}
            >
              <div className="row">
                <div className={["col-6", headerClass].join(" ")}>
                  شماره همراه :
                </div>
                <div className="col-6" style={{ color: "gray" }}>
                  {props.order.senderCellNumber}
                </div>
              </div>
            </div>
            <div
              className={[
                "small-f-ord-grid",
                showGrid ? "col-3" : "col-12",
              ].join(" ")}
            >
              <div className="row">
                <div className={["col-6", headerClass].join(" ")}>شعبه:</div>
                <div className="col-6" style={{ color: "gray" }}>
                  {props.order.originBranch}
                </div>
              </div>
            </div>
          </div>
          <div
            className="row justify-content-center mt-2 mr-1 ml-1"
            dir="ltr"
            style={{ borderTop: "1px solid #aba7a7a1" }}
          >
            <div className="col-1 p-0">
              <div onClick={(event) => toggleParcelShow(event, props.order.id)}>
                {arrowClass}
              </div>
            </div>

            <div
              className={["text-left", showGrid ? "col-2" : "col-5"].join(" ")}
            >
              <Settings onClick={toggleShowButtons} className="ord-dtils-op" />
            </div>
            <div
              className={[
                "small-f-ord-grid mt-2",
                showGrid ? "col-4" : "col-12",
              ].join(" ")}
              dir="rtl"
            >
              <div className="row">
                <div className={headerClass}>شماره سفارش:</div>
                &ensp;&ensp;&ensp;&ensp;
                <div style={{ color: "gray" }}>{props.order.orderNumber}</div>
              </div>
            </div>
            {props.order.isLockerOrder != null &&
            props.order.isLockerOrder == "1" ? (
              <div
                className={[
                  "small-f-ord-grid mt-2",
                  showGrid ? "col-5" : "col-12",
                ].join(" ")}
                dir="rtl"
              >
                <div className="row">
                  <div className={headerClass}>شماره سفارش لاکر:</div>
                  &ensp;&ensp;&ensp;&ensp;
                  <div style={{ color: "gray" }}>
                    {props.order.lockerOrderNumber}
                  </div>
                </div>
              </div>
            ) : (
              <div
                className={[
                  "small-f-ord-grid mt-2",
                  showGrid ? "col-5" : "col-12",
                ].join(" ")}
                dir="rtl"
              >
                <div className="row">
                  <div className={headerClass}></div>&ensp;&ensp;&ensp;&ensp;
                  <div style={{ color: "gray" }}></div>
                </div>
              </div>
            )}
          </div>

          <div
            className={[
              "row mr-1 ml-1 pt-2",
              showBtns == true ? "show-ord-btns" : "hide-ord-btns",
            ].join(" ")}
            dir="rtl"
            style={{ borderTop: "1px solid #aba7a7a1" }}
          >
            {!!permission &&
            permission.includes("ORDER_WRITE") &&
            props.order.contractState != "لغو شده" ? (
              <div className="small-cancel-btn text-center">
                <Button btnType="grid-btn" clicked={cancelOrder}>
                  کنسل کردن سفارش
                </Button>
              </div>
            ) : (
              ""
            )}
            <div className="small-cancel-btn text-center">
              <Button
                className="grid-btn"
                clicked={(event) =>
                  props.showHistoriesHandler(event, props.order.id)
                }
              >
                مشاهده تاریخچه
              </Button>
            </div>
            <div className="small-cancel-btn text-center">
              <Button btnType="grid-btn" clicked={notPickupOrder}>
                جمع آوری ناموفق
              </Button>
            </div>
            <div className="small-cancel-btn text-center">
              <Button btnType="grid-last-btn" clicked={changeBranch}>
                تغییر شعبه
              </Button>
            </div>
          </div>
        </div>
      </div>
      {showGrid ? (
        <div className={parcelClass}>
          <div className="row justify-content-center">{parcelList}</div>
          <div className="row justify-content-center">
            {props.order.parcels !== null ? (
              <OrderDetails order={props.order} />
            ) : (
              ""
            )}
          </div>
          <div className="row justify-content-center">
            {props.order.parcels !== null ? (
              <SenderInfo order={props.order} />
            ) : (
              ""
            )}
          </div>
          <div className="row justify-content-center">
            {props.order.parcels !== null ? (
              <ReceiverInfo order={props.order} />
            ) : (
              ""
            )}
          </div>
        </div>
      ) : (
        ""
      )}
      <Modal
        content={detailModal}
        ref={childRef}
        closePermission={true}
        closeModal={(event) => afterCloseModal(event)}
      />
      <Modal
        content={modalContent}
        ref={oprtnRef}
        closePermission={true}
        closeModal={(event) => afterCloseModal(event)}
      />
    </div>
  );
};
export default Monitor;
