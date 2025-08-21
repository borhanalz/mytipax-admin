import React, { useEffect, useState, useRef } from "react";
import FetchData from "../../../shared/fetchData";
import ShowParcels from "../Options/ShowParcels/ShowParcels";
import "./OrderOption.css";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faArrowCircleUp,
  faArrowCircleDown,
  faMapMarker,
  faPhoneAlt,
  faCheckCircle,
} from "@fortawesome/free-solid-svg-icons";
import Button from "../../UI/Button/Button";
import Option from "./Option/Option";
import Modal from "../../UI/Modal/Modal";
import Stepper from "../../UI/ProgressBar/Stepper";
import Pickup from "../Pickup/Pickup";
import { useHistory, Redirect } from "react-router-dom";
import RaiseCredit from "../../Credit/RaiseCredit";
import Spinner from "../../UI/Spinner/Spinner";
import HeaderForm from "../../UI/HeaderForm/HeaderForm";
import { Row, Col } from "reactstrap";
import IconMessages from "../../UI/IconMessages/IconMessages";
import Times from "../Pickup/Times/Times";
import CreditCard from "@material-ui/icons/CreditCard";
import Money from "@material-ui/icons/Money";

const OrderOption = (props) => {
  const [options, setOptions] = useState([]);
  const [optionId, setOptionId] = useState([]);
  const [order, setOrder] = useState([]);
  const [orderId, setOrderId] = useState([]);
  const [modalContent, setModalContent] = useState([]);
  const [payType, setPayType] = useState("CASH");
  const [pickups, setPickups] = useState([]);
  const [pickup, setPickup] = useState([]);
  const [pickupTimes, setPickupTimes] = useState([]);
  const [pickupTime, setPickupTime] = useState([]);
  const [orderNumber, setOrderNumber] = useState();
  const [optionType, setOptionType] = useState();
  const [showPay, setShowPay] = useState(false);
  const [confirmedOrder, setConfirmedOrder] = useState(false);
  const [url, setUrl] = useState([]);
  const [clickedBack, setClickedBack] = useState(null);
  const [amountValue, setAmountValue] = useState(null);
  const [loading, setLoading] = useState(false);
  const [orderComment, setOrderComment] = useState("");
  const [balance, setBalance] = useState("");
  const [finalOrder, setFinalOrder] = useState(false);
  const [token, setToken] = useState("");
  const [voiceOrderId, setVoiceOrderId] = useState("");
  const childRef = useRef();
  let history = useHistory();

  const onFocus = (event) => {
    const orderId = new URLSearchParams(window.location.search).get("orderId");
    var raw = JSON.stringify({ order: { id: orderId } });
    var url = "api/v1/orders/getOrderInfo";
    FetchData(raw, url)
      .then((response) => response.json())
      .then((result) => {
        if (result.order.state == "F") {
          setFinalOrder(true);
          setOrderNumber(result.order.orderNumber);
        }
      })
      .catch((error) => setLoading(false));

    var raw = JSON.stringify({ token: token });
    var url = "api/v1/accounts/getProfileInfo";
    FetchData(raw, url)
      .then((response) => response.json())
      .then((result) => {
        setBalance(
          result.account.balance
            .toString()
            .replace(/\B(?=(\d{3})+(?!\d))/g, ",")
        );
      })
      .catch((error) => setLoading(false));
  };

  useEffect(() => {
    setLoading(true);
    window.addEventListener("focus", onFocus);

    const voiceOrderId = new URLSearchParams(window.location.search).get(
      "voiceOrderId"
    );
    const orderId = new URLSearchParams(window.location.search).get("orderId");
    const optId = new URLSearchParams(window.location.search).get("optionId");
    const optType = new URLSearchParams(window.location.search).get("type");
    var raw = JSON.stringify({ voiceOrder: { id: voiceOrderId } });
    var url = "management/api/v1/orders/getVoiceOrderAccountToken";
    FetchData(raw, url)
      .then((response) => response.json())
      .then((result) => {
        setToken(result.token);
        const userToken = result.token;
        setVoiceOrderId(voiceOrderId);
        setOptionType(optType);
        setOrderId(orderId);
        setOptionId(optId);
        var oRaw = JSON.stringify({ order: { id: orderId } });
        var oUrl = "api/v1/orders/getOrderInfo";
        FetchData(oRaw, oUrl)
          .then((response) => response.json())
          .then((result) => {
            setLoading(false);
            setOptions(result.order.options);
            setOrder(result.order);
            setOrderNumber(result.order.orderNumber);

            var pRaw = JSON.stringify({ token: userToken });
            var pUrl = "api/v1/configurations/getAvailablePickup";
            FetchData(pRaw, pUrl)
              .then((response) => response.json())
              .then((result) => {
                setPickups(result.pickups);
                const pick = result.pickups.filter((p) => p.times.length != 0);
                setPickup(pick[0]);
                setPickupTimes(pick[0].times);
                setPickupTime(pick[0].times[0]);

                var raw = JSON.stringify({ token: userToken });
                var url = "api/v1/accounts/getProfileInfo";
                FetchData(raw, url)
                  .then((response) => response.json())
                  .then((result) => {
                    setBalance(
                      result.account.balance
                        .toString()
                        .replace(/\B(?=(\d{3})+(?!\d))/g, ",")
                    );
                  })
                  .catch((error) => console.log("error", error));
              })
              .catch((error) => console.log("error", error));
          })
          .catch((error) => setLoading(false));
      })
      .catch((error) => setLoading(false));
  }, []);

  let currentOption = "";
  for (let key in options) {
    if (options[key].type === optionType) {
      currentOption = options[key];
      if (options[key].id !== optionId) {
        setOptionId(options[key].id);
      }
    }
  }

  const parcelList = [];
  for (let key in order.parcels) {
    parcelList.push(order.parcels[key]);
  }

  const closeModal = (event) => {
    childRef.current.closeModal();
  };

  const chooseOption = (event, id) => {
    childRef.current.closeModal();
    const opt = options.filter((o) => o.id === id);
    setOptionId(id);
    if (opt.length !== 0) {
      currentOption = opt[0];
      setOptionType(opt[0].type);
    }
  };

  const raiseCredit = (event) => {
    let raiseContent = <RaiseCredit closeModal={closeModal} />;
    setModalContent(raiseContent);
    childRef.current.openModal();
  };
  const showAllServices = () => {
    let optionList = options.map((o) => {
      return (
        <div key={o.id} className="row justify-content-center">
          <Option key={o.id} chooseOption={chooseOption} option={o} />
        </div>
      );
    });
    optionList = <div className="OrderOptModal">{optionList}</div>;
    setModalContent(optionList);
    childRef.current.openModal();
  };
  const afterCloseModal = () => {};
  const changePayType = (event, type) => {
    setPayType(type);
  };
  const confirmOrder = (event) => {
    setLoading(true);
    if (payType === "ONLINE") {
      if (parseInt(balance) - parseInt(amountValue) < 0) {
        const modalContent = (
          <div>
            <div className="row justify-content-center">
              موجودی شما کافی نیست!
            </div>
          </div>
        );
        setModalContent(modalContent);
        childRef.current.openModal();
      } else {
        var raw = JSON.stringify({
          callBackUrlFailure: "http://86.104.33.125:8083/ERROR-PAYMENT",
          callBackUrlSuccess:
            "http://86.104.33.125:8083/SUCCESS-PAYMENT?orderNumber=" +
            orderNumber,
          option: {
            id: optionId,
          },
          pickupId: pickupTime.id,
          token: token,
        });
        var url = "api/v1/credits/payOrderOnline";
        FetchData(raw, url)
          .then((response) => response.json())
          .then((result) => {
            setLoading(false);
            if (result.status === 0) {
              setUrl(result.bankUrl);
              const raiseAmountContent = (
                <div>
                  <div className="row justify-content-center p-4">
                    موجودی حساب شما &ensp;
                    {balance.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",")}
                    &ensp; تومان، مبلغ &ensp;
                    {currentOption.finalAmount
                      .toString()
                      .replace(/\B(?=(\d{3})+(?!\d))/g, ",")}
                    &ensp; تومان هزینه سفارش می باشد، مورد تایید است؟
                  </div>
                  <div className="row justify-content-center mt-5 p-4">
                    <Button btnType="Success" clicked={urlBankSubmit}>
                      بله
                    </Button>
                  </div>
                </div>
              );
              setModalContent(raiseAmountContent);
              childRef.current.openModal();
            } else if (result.message == "INVALID_STATE") {
              let raiseContent = (
                <div className="ErrorModal">
                  <div className="row justify-content-center">
                    <div>وضعیت سفارش صحیح نیست</div>
                  </div>
                </div>
              );
              setModalContent(raiseContent);
              childRef.current.openModal();
            }
          })
          .catch((error) => setLoading(false));
      }
    } else {
      var raw = JSON.stringify({
        option: {
          id: optionId,
        },
        orderComment: orderComment,
        payType: payType,
        pickupId: pickup.id,
        token: token,
      });
      var url = "api/v1/orders/confirmOrder";
      FetchData(raw, url)
        .then((response) => response.json())
        .then((result) => {
          setLoading(false);
          if (result.status === 0) {
            setOrderNumber(result.orderNumber);
            setConfirmedOrder(true);
          } else if (result.message == "INVALID_STATE") {
            let raiseContent = (
              <div className="ErrorModal">
                <div className="row justify-content-center">
                  <div>وضعیت سفارش صحیح نیست</div>
                </div>
              </div>
            );
            setModalContent(raiseContent);
            childRef.current.openModal();
          }
        })
        .catch((error) => setLoading(false));
    }
  };

  const urlBankSubmit = (event) => {
    childRef.current.closeModal();
    window.open(url);
  };

  const changePickupHandler = (event, id) => {
    const pick = pickups.filter((p) => p.id === id);
    setPickup(pick[0]);
    setPickupTimes(pick[0].times);
    setPickupTime(pick[0].times[0]);
  };

  const changePickupTimeHandler = (event, id) => {
    const pick = pickupTimes.filter((p) => p.id === id);
    setPickupTime(pick[0]);
  };

  // pickupTypes
  const pickupList = pickups.map((p) => {
    return (
      <Pickup
        key={p.id}
        changePickup={changePickupHandler}
        active={pickup.id === p.id ? true : false}
        pickup={p}
        times={p.times}
      />
    );
  });
  let pTimes = "";
  if (pickupTimes != null) {
    pTimes = pickupTimes.map((t) => {
      return (
        <Times
          changePickupTime={changePickupTimeHandler}
          active={pickupTime.id === t.id ? true : false}
          time={t}
        />
      );
    });
  }
  const goToConfirmOrder = (event) => {
    setShowPay(true);
  };
  const back = (event) => {
    setShowPay(false);
  };
  const stepBackHandler = (index) => {
    setClickedBack(index);
  };

  const changeOrderCommentHandler = (event) => {
    setOrderComment(event.target.value);
  };
  const factor = (
    <div>
      <div className="row justify-content-center">
        <div className="OptionSummaryCntnr">
          <div>
            {parcelList.map((p) => {
              return (
                <div key={p.id} className="row justify-content-center">
                  <ShowParcels key={p.id} {...p} />
                </div>
              );
            })}
          </div>
          <div className="SenderReceiverCntnr">
            <div className="row justify-content-center">
              <div className="col-6 pr-2">
                <div className="OrderOptionOrgDest">
                  <div>
                    <Row xs={4}>
                      <Col xs="2">
                        <FontAwesomeIcon
                          className="SummaryIcon"
                          icon={faArrowCircleUp}
                        />
                      </Col>
                      <Col xs="4">
                        {order.senderName} {order.senderLastName}
                      </Col>
                      <Col xs="2">
                        <FontAwesomeIcon
                          className="SummaryIcon"
                          icon={faPhoneAlt}
                        />
                      </Col>
                      <Col xs="4">{order.senderCellNumber}</Col>
                    </Row>
                    <Row className="mt-3">
                      <Col xs="2">
                        <FontAwesomeIcon
                          className="SummaryIcon"
                          icon={faMapMarker}
                        />
                      </Col>
                      <Col xs="10 DesktopOnly">
                        {order.originText != "" && order.originText != undefined
                          ? order.originText.substring(0, 50)
                          : ""}
                        ...
                      </Col>
                      <Col xs="10 Small">
                        {order.originText != "" && order.originText != undefined
                          ? order.originText.substring(0, 15)
                          : ""}
                        ...
                      </Col>
                    </Row>
                  </div>
                </div>
              </div>
              <div className="col-6 pl-2">
                <div className="OrderOptionOrgDest">
                  <div>
                    <Row xs={4}>
                      <Col xs="2">
                        <FontAwesomeIcon
                          className="SummaryIcon"
                          icon={faArrowCircleDown}
                        />
                      </Col>
                      <Col xs="4">
                        {order.receiverName} {order.receiverLastName}
                      </Col>
                      <Col xs="2">
                        <FontAwesomeIcon
                          className="SummaryIcon"
                          icon={faPhoneAlt}
                        />
                      </Col>
                      <Col xs="4">{order.receiverCellNumber}</Col>
                    </Row>
                    <Row className="mt-3">
                      <Col xs="2">
                        <FontAwesomeIcon
                          className="SummaryIcon"
                          icon={faMapMarker}
                        />
                      </Col>
                      <Col xs="10 DesktopOnly">
                        {order.destinationText != "" &&
                        order.destinationText != undefined
                          ? order.destinationText.substring(0, 50)
                          : ""}
                        ...
                      </Col>
                      <Col xs="10 Small">
                        {order.destinationText != "" &&
                        order.destinationText != undefined
                          ? order.destinationText.substring(0, 15)
                          : ""}
                        ...
                      </Col>
                    </Row>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="row justify-content-center">
        <div className="OptionForm">
          <HeaderForm
            text={currentOption.type === "E" ? "اکسپرس هوایی" : "اکونومی"}
          />
          <div className="justify-content-center">
            <div className="OrderOptionCntnr">
              <div className="FactorCntnr">
                <div className="row justify-content-center">
                  <div className="row col-10 small-factor">
                    <div className="col-4 text-center">هزینه ارسال:</div>
                    <div className="col-4 text-center">
                      {currentOption != ""
                        ? currentOption.shippingCost
                            .toString()
                            .replace(/\B(?=(\d{3})+(?!\d))/g, ",")
                        : ""}
                    </div>
                    <div className="col-4 text-center">تومان</div>
                  </div>
                </div>
                <hr />
                <div className="row justify-content-center">
                  <div className="row col-10">
                    <div className="col-4 text-center">خدمات:</div>
                    <div className="col-4 text-center">
                      {currentOption != ""
                        ? currentOption.specialService
                            .toString()
                            .replace(/\B(?=(\d{3})+(?!\d))/g, ",")
                        : ""}
                    </div>
                    <div className="col-4 text-center">تومان</div>
                  </div>
                </div>
                <hr />
                <div className="row justify-content-center">
                  <div className="row col-10">
                    <div className="col-4 text-center">هزینه بسته بندی:</div>
                    <div className="col-4 text-center">
                      {currentOption != ""
                        ? currentOption.packageService
                            .toString()
                            .replace(/\B(?=(\d{3})+(?!\d))/g, ",")
                        : ""}
                    </div>
                    <div className="col-4 text-center">تومان</div>
                  </div>
                </div>
                <hr />
                <div className="row justify-content-center">
                  <div className="row col-10">
                    <div className="col-4 text-center">
                      مالیات بر ارزش افزوده:
                    </div>
                    <div className="col-4 text-center">
                      {currentOption != ""
                        ? currentOption.tax
                            .toString()
                            .replace(/\B(?=(\d{3})+(?!\d))/g, ",")
                        : ""}
                    </div>
                    <div className="col-4 text-center">تومان</div>
                  </div>
                </div>
                <hr />
                <div className="row justify-content-center">
                  <div className="row col-10">
                    <div className="col-4 text-center">مبلغ قابل پرداخت:</div>
                    <div className="col-4 text-center">
                      {currentOption != ""
                        ? currentOption.finalAmount
                            .toString()
                            .replace(/\B(?=(\d{3})+(?!\d))/g, ",")
                        : ""}
                    </div>
                    <div className="col-4 text-center">تومان</div>
                  </div>
                </div>
              </div>

              <div className="row justify-content-center mt-4">
                <div className="OrdOptBtnCntnr">
                  <div className="col-6">
                    <Button btnType="Success" clicked={showAllServices}>
                      تغییر سرویس
                    </Button>
                  </div>
                  <div className="col-6 text-left">
                    <Button btnType="Success" clicked={goToConfirmOrder}>
                      تایید
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
  const disableClass =
    currentOption != "" &&
    parseInt(currentOption.finalAmount) >
      parseInt(balance.replace(/[^0-9]/g, ""))
      ? "Disable"
      : "";
  const balanceClass =
    currentOption != "" &&
    parseInt(currentOption.finalAmount) >
      parseInt(balance.replace(/[^0-9]/g, ""))
      ? "LessBalance"
      : "Balance";
  const pay = (
    <div>
      <div className="row justify-content-center">
        <div className="PayFormCntnr">
          <HeaderForm text="پرداخت" />
          <div className="justify-content-center">
            <div className="PayForm">
              <div className="mt-4">
                <div className="row justify-content-center">
                  <div className="PickupsCntnr">{pickupList}</div>
                </div>
                <div className="justify-content-center mt-1">{pTimes}</div>
              </div>
              <div className="row justify-content-center mt-4">
                <textarea
                  placeholder=" توضیحات خود را وارد کنید"
                  className="OrderComment"
                  value={orderComment}
                  onChange={changeOrderCommentHandler}
                />
              </div>
              <div className="row justify-content-center mt-3">
                <div className="PayType">
                  <div className="col-2 smal-pay-type-cols">روش پرداخت:</div>

                  <div className="col-10 smal-pay-type-cols">
                    <div className="row justify-content-center small-grid">
                      <Money className="PaymentIcon" />
                      <div className="col-4 small-max-width">
                        <div className="InputRadioCntnt">
                          <label className="container">
                            نقدی
                            <input
                              checked={payType === "CASH"}
                              type="radio"
                              value="CASH"
                              id="flexCheckDefault"
                              onChange={(event) => changePayType(event, "CASH")}
                            />
                            <span className="checkmark"></span>
                          </label>
                        </div>
                      </div>
                      <div className="col-4 small-max-width">
                        <div className="InputRadioCntnt">
                          <label className="container">
                            پس کرایه
                            <input
                              checked={payType === "PAD"}
                              type="radio"
                              value="PAD"
                              id="flexCheckDefault"
                              onChange={(event) => changePayType(event, "PAD")}
                            />
                            <span className="checkmark"></span>
                          </label>
                        </div>
                      </div>
                    </div>

                    <div className="row justify-content-center small-grid">
                      <CreditCard className="PaymentIcon" />
                      <div
                        className={["col-4 small-max-width", disableClass].join(
                          " "
                        )}
                      >
                        <div className="InputRadioCntnt">
                          <label className="container">
                            اعتباری
                            <input
                              type="radio"
                              checked={payType === "CREDIT"}
                              value="CREDIT"
                              id="flexCheckDefault"
                              onChange={(event) =>
                                changePayType(event, "CREDIT")
                              }
                            />
                            <span className="checkmark"></span>
                          </label>
                        </div>
                      </div>
                      <div className="col-4 small-max-width">
                        <div className="InputRadioCntnt">
                          <label className="container">
                            پرداخت آنلاین
                            <input
                              type="radio"
                              checked={payType === "ONLINE"}
                              value="ONLINE"
                              id="flexCheckDefault"
                              onChange={(event) =>
                                changePayType(event, "ONLINE")
                              }
                            />
                            <span className="checkmark"></span>
                          </label>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="row justify-content-center mt-4">
                <div className="RaiseCntnr">
                  <div className="row">
                    <div className="col-7">
                      <div className="row w-100">
                        <div className="col-5 mr-4 small-raise-cols">
                          <div className="RaiseCol">
                            <div className="RaiseText">مبلغ قابل پرداخت:</div>
                          </div>
                        </div>
                        <div className="col-3 p-0 text-center small-raise-cols">
                          <div className="RaiseCol">
                            <div className="RaiseText Amount">
                              {currentOption != ""
                                ? currentOption.finalAmount
                                    .toString()
                                    .replace(/\B(?=(\d{3})+(?!\d))/g, ",")
                                : ""}
                            </div>
                          </div>
                        </div>
                        <div className="col-3 p-0 small-raise-cols">
                          <div className="RaiseCol">
                            <div className="RaiseText">تومان</div>
                          </div>
                        </div>
                      </div>
                      <div className="row w-100 mt-1">
                        <div className="col-5 mr-4 small-raise-cols">
                          <div className="RaiseCol">
                            <div className="RaiseText">موجودی حساب شما:</div>
                          </div>
                        </div>
                        <div className="col-3 p-0 text-center small-raise-cols">
                          <div className="RaiseCol">
                            <div
                              className={["RaiseText", balanceClass].join(" ")}
                            >
                              {balance}
                            </div>
                          </div>
                        </div>
                        <div className="col-3 p-0 small-raise-cols">
                          <div className="RaiseCol">
                            <div className="RaiseText">تومان</div>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="col-5" dir="ltr">
                      <div className="RaiseCol">
                        <div className="RaiseText">
                          <div onClick={raiseCredit} className="RaiseCredit">
                            افزایش اعتبار
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="row justify-content-center mt-4 pb-4">
                <div className="PayBtnCntnr">
                  <div className="col-6 text-right">
                    <Button btnType="Back" clicked={back}>
                      برگشت
                    </Button>
                  </div>
                  <div className="col-6 text-left">
                    <Button btnType="Success" clicked={confirmOrder}>
                      پرداخت
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
  const otherOption = (
    <div className="row justify-content-center mt-4">
      <div className="OtherService">
        <div className="row justify-content-center">
          <div className="col-2 text-left">
            <IconMessages type="warning" />
          </div>
          <div className="col-9">
            <div className="OtherServiceText">
              سرویس انتخاب شده توسط شما یافت نشد شما میتوانید{" "}
              <span onClick={showAllServices} className="OrdOptTextBtn">
                سایر سرویس ها
              </span>{" "}
              را انتخاب کنید
            </div>
          </div>
        </div>
      </div>
    </div>
  );
  const withoutOption = (
    <div className="row justify-content-center mt-4">
      <div className="OtherService" onClick={showAllServices}>
        <div className="row justify-content-center">
          <div className="col-3">
            <IconMessages type="error" />
          </div>
          <div className="col-9">
            <div className="OtherServiceText">
              متناسب با اطلاعات ورودی سرویسی یافت نشد
            </div>
          </div>
        </div>
      </div>
    </div>
  );
  const fadeIn = "fadeIn";
  const fadeOut = "fadeOut";
  const serviceClass = showPay !== true ? fadeIn : fadeOut;
  const payClass = showPay === true ? fadeIn : fadeOut;

  const payForm = (
    <div>
      <Stepper stepBack={stepBackHandler} step="4" />
      <div className={serviceClass}>
        {currentOption !== "" ? factor : ""}
        {currentOption === "" && options.length !== 0 ? otherOption : ""}
        {currentOption === "" && options.length === 0 ? withoutOption : ""}
      </div>
      <div className={payClass}>{pay}</div>
      <Modal
        content={modalContent}
        ref={childRef}
        closePermission="true"
        closeModal={(event) => afterCloseModal(event)}
      />
    </div>
  );

  const goToHome = () => {
    history.push("/");
  };

  const confirmed = (
    <div className="row justify-content-center mt-5">
      <div className="OrderOptionConfirmed">
        <div className="justify-content-center">
          <div className="row justify-content-center">
            <div className="SuccessResultCntnr">
              <div className="SuccessUp">
                <div className="col-3 p-0">
                  <IconMessages className="SuccessIcon" type="success" />
                </div>
                <div className="col-9 mt-4">سفارش شما با موفقیت ثبت شده</div>
              </div>
            </div>
          </div>
          <div className="row justify-content-center">
            <div className="SuccessDownCntnr">
              <div className="SuccessDown">
                <div className="col-4 text-center">شماره سفارش :</div>
                <div className="col-8">{orderNumber}</div>
              </div>
            </div>
          </div>
        </div>
        <div className="row justify-content-center mt-5 mb-3">
          <Button btnType="Success" clicked={goToHome}>
            برگشت به خانه{" "}
          </Button>
        </div>
      </div>
    </div>
  );
  const content = confirmedOrder === true ? confirmed : payForm;

  let backPage = "";
  if (clickedBack === 0) {
    const pPath =
      "/INQUIRY?orderId=" + orderId + "&voiceOrderId=" + voiceOrderId;
    backPage = <Redirect to={pPath} />;
  } else if (clickedBack === 1) {
    const pPath =
      "OPTIONS?orderId=" + orderId + "&voiceOrderId=" + voiceOrderId;
    backPage = <Redirect to={pPath} />;
  } else if (clickedBack === 2 || clickedBack === 3) {
    const pPath =
      "ORDER?orderId=" +
      orderId +
      "&optionId=" +
      optionId +
      "&step=" +
      clickedBack +
      "&voiceOrderId=" +
      voiceOrderId;
    backPage = <Redirect to={pPath} />;
  }

  let spinner = loading ? <Spinner /> : "";
  const path =
    "SUCCESS-PAYMENT?orderNumber=" +
    orderNumber +
    "&voiceOrderId=" +
    voiceOrderId;
  const orderState = finalOrder == true ? <Redirect to={path} /> : "";

  return (
    <div>
      {spinner}
      <div>
        {content}
        {backPage}
      </div>
      {orderState}
      <Modal
        content={modalContent}
        ref={childRef}
        closePermission={true}
        closeModal={(event) => afterCloseModal(event)}
      />
    </div>
  );
};

export default OrderOption;
