import React, { Component } from "react";
import "./FinalOrder.css";
import ArrowDropDown from "@material-ui/icons/ArrowDropDown";
import ArrowDropUp from "@material-ui/icons/ArrowDropUp";
import Settings from "@material-ui/icons/Settings";
import Parcel from "./Parcel/Parcel";
import Button from "../UI/Button/Button";
import OrderDetails from "./OrderDetails/OrderDetails";
import ReceiverInfo from "./ReceiverInfo/ReceiverInfo";
import SenderInfo from "./SenderInfo/SenderInfo";
import Modal from "../UI/Modal/Modal";

class FinalOrder extends Component {
  state = {
    showParcels: "FinalOrderFadeOut",
    orderId: "",
    showBtns: false,
  };

  componentWillReceiveProps() {
    if (this.props.order.parcels === null) {
      this.setState({ showParcels: "FinalOrderFadeOut" });
    }
  }
  toggleParcelShow = (event, id) => {
    if (this.props.order.parcels === null) {
      this.props.getParcels(event, id);
      if (this.props.showGrid == false) {
        this.refs.child.openModal();
        this.setState({ orderId: id });
      }
    } else {
      this.props.emptyParcels(event, id);
    }
  };

  toggleShowButtons = (event) => {
    if (this.state.showBtns == true) {
      this.setState({ showBtns: false });
    } else {
      this.setState({ showBtns: true });
    }
  };

  afterCloseModal = (event) => {
    this.props.emptyParcels(event, this.state.orderId);
  };
  render() {
    const showGrid = this.props.showGrid;
    let orderClass = "FinalOrder";
    let btnClass = "FinalOrdBtn";
    let headerClass = "header";
    if (this.props.order.contractState == "تایید مشتری") {
      orderClass = "FinalTaeedOrder";
      btnClass = "TaeedBtn";
      headerClass = "FinalTaeedHeader";
    } else if (this.props.order.contractState == "تخصیص پیک") {
      orderClass = "FinalTakhsisOrder";
      btnClass = "TakhsisBtn";
      headerClass = "FinalTakhsisHeader";
    } else if (this.props.order.contractState == "جمع آوری شده") {
      orderClass = "FinalPickupOrder";
      btnClass = "PickupBtn";
      headerClass = "FinalPickupHeader";
    } else if (this.props.order.contractState == "تحویل به شعبه مبدا") {
      orderClass = "FinalShobeOrder";
      btnClass = "ShobeBtn";
      headerClass = "FinalShobeHeader";
    } else if (this.props.order.contractState == "تحویل به گیرنده") {
      orderClass = "FinalTahvilOrder";
      btnClass = "TahvilBtn";
      headerClass = "FinalTahvilHeader";
    } else if (this.props.order.contractState == "لغو شده") {
      orderClass = "FinalCancelOrder";
      btnClass = "CancelBtn";
      headerClass = "FinalCancelHeader";
    }
    let parcelList = "";
    parcelList =
      this.props.order.parcels !== null
        ? this.props.order.parcels.map((p) => {
            return <Parcel parcel={p} />;
          })
        : "";
    const arrowClass =
      this.props.order.parcels !== null ? (
        <ArrowDropUp className="FinalOrdIcon" />
      ) : (
        <ArrowDropDown className="FinalOrdIcon" />
      );
    const parcelClass = this.props.showParcels;
    const permission = sessionStorage.getItem("permission");
    let pickup = "";
    if (
      this.props.order.pickupDate != null &&
      this.props.order.pickupDate != ""
    ) {
      pickup = (
        <div className="row">
          <div style={{ width: "auto" }}>{this.props.order.pickupDate}</div>،
          <div style={{ width: "auto" }}>
            {this.props.order.pickupFromTime}-{this.props.order.pickupToTime}
          </div>
        </div>
      );
    }
    const detailModal = (
      <div className="dtls-modal">
        <div className="row justify-content-center">{parcelList}</div>
        <div className="row justify-content-center">
          {this.props.order.parcels !== null ? (
            <OrderDetails order={this.props.order} />
          ) : (
            ""
          )}
        </div>
        <div className="row justify-content-center">
          {this.props.order.parcels !== null ? (
            <SenderInfo order={this.props.order} />
          ) : (
            ""
          )}
        </div>
        <div className="row justify-content-center">
          {this.props.order.parcels !== null ? (
            <ReceiverInfo order={this.props.order} />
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
            <div className="row">
              <div
                className={[
                  "small-f-ord-grid",
                  showGrid ? "col-3" : "col-12",
                ].join(" ")}
              >
                <div className="row">
                  <div className={["col-5", headerClass].join(" ")}>
                    تاریخ جمع آوری:
                  </div>
                  <div className="col-7" style={{ color: "gray" }}>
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
                  <div className={["col-6", headerClass].join(" ")}>
                    فرستنده:
                  </div>
                  <div className="col-6" style={{ color: "gray" }}>
                    {this.props.order.senderName}{" "}
                    {this.props.order.senderLastName}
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
                    {this.props.order.senderCellNumber}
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
                    {this.props.order.originBranch}
                  </div>
                </div>
              </div>
            </div>
            <div
              className="row justify-content-center mt-2"
              dir="ltr"
              style={{ borderTop: "1px solid #aba7a7a1" }}
            >
              <div className="col-1 p-0">
                <div
                  onClick={(event) =>
                    this.toggleParcelShow(event, this.props.order.id)
                  }
                >
                  {arrowClass}
                </div>
              </div>
              {!!permission &&
              (permission.includes("ORDER_WRITE") ||
                permission.includes("ORDER_SUPPORT")) &&
              showGrid ? (
                <div
                  className={["text-left", showGrid ? "col-2" : "col-5"].join(
                    " "
                  )}
                >
                  <Settings
                    onClick={this.toggleShowButtons}
                    className="ord-dtils-op"
                  />
                </div>
              ) : (
                ""
              )}

              <div className="col-9 p-0">
                <div className="row w-100 m-0" dir="rtl">
                  <div
                    className={[
                      "small-f-ord-grid",
                      showGrid ? "col-4" : "col-12",
                    ].join(" ")}
                  >
                    <div className="row">
                      <div className={["col-5", headerClass].join(" ")}>
                        شماره سفارش:
                      </div>
                      <div className="col-7" style={{ color: "gray" }}>
                        {this.props.order.orderNumber}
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
                        شماره قرارداد:
                      </div>
                      <div className="col-6" style={{ color: "gray" }}>
                        {this.props.order.trackNumber}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              {this.props.order.isLockerOrder != null &&
              this.props.order.isLockerOrder == "1" ? (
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
                      {this.props.order.lockerOrderNumber}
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
                this.state.showBtns == true ? "show-ord-btns" : "hide-ord-btns",
              ].join(" ")}
              dir="rtl"
              style={{ borderTop: "1px solid #aba7a7a1" }}
            >
              {!!permission &&
              (permission.includes("ORDER_WRITE") ||
                permission.includes("ORDER_SUPPORT")) &&
              this.props.order.contractState != "لغو شده" ? (
                <div className="small-cancel-btn text-center">
                  <Button
                    btnType="grid-last-btn"
                    clicked={this.props.cancelOrder}
                  >
                    کنسل کردن سفارش
                  </Button>
                </div>
              ) : (
                <div className="small-cancel-btn text-center disable-div">
                  <Button btnType="grid-last-btn" clicked={() => {}}>
                    کنسل کردن سفارش
                  </Button>
                </div>
              )}
              {/* <div className="small-cancel-btn text-center">
                <Button btnType="grid-btn" clicked={this.props.assignCourier}>
                  تخصیص
                </Button>
              </div>
              <div className="small-cancel-btn text-center">
                <Button btnType="grid-btn" clicked={this.props.pickupOrder}>
                  جمع آوری
                </Button>
              </div>
              <div className="small-cancel-btn text-center">
                <Button
                  btnType="grid-btn"
                  clicked={this.props.tahvilShobeOrder}
                >
                  تحویل شعبه
                </Button>
              </div>
              <div className="small-cancel-btn text-center">
                <Button btnType="grid-btn" clicked={this.props.tahvilOrder}>
                  تحویل
                </Button>
              </div> */}
              {/* <div className="small-cancel-btn text-center">
                                <Button btnType="grid-btn" clicked={this.props.monitorOrder}>پایش</Button>
                            </div> */}
              {/* <div className="small-cancel-btn text-center">
                <Button
                  btnType="grid-last-btn"
                  clicked={this.props.changeBranch}
                >
                  تغییر شعبه
                </Button>
              </div> */}
            </div>
          </div>
        </div>
        {showGrid ? (
          <div className={parcelClass}>
            <div className="row justify-content-center">{parcelList}</div>
            <div className="row justify-content-center">
              {this.props.order.parcels !== null ? (
                <OrderDetails order={this.props.order} />
              ) : (
                ""
              )}
            </div>
            <div className="row justify-content-center">
              {this.props.order.parcels !== null ? (
                <SenderInfo order={this.props.order} />
              ) : (
                ""
              )}
            </div>
            <div className="row justify-content-center">
              {this.props.order.parcels !== null ? (
                <ReceiverInfo order={this.props.order} />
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
          ref="child"
          closePermission={true}
          closeModal={(event) => this.afterCloseModal(event)}
        />
      </div>
    );
  }
}

export default FinalOrder;
