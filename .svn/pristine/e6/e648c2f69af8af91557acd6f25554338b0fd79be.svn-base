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
import Pickup from "../Pickup/Pickup";
import { useHistory, Redirect } from "react-router-dom";
import RaiseCredit from "../../Credit/RaiseCredit";
import Spinner from "../../UI/Spinner/Spinner";
import HeaderForm from "../../UI/HeaderForm/HeaderForm";
import ContentForm from "../../UI/ContentForm/ContentForm";
import { Row, Col } from "reactstrap";
import IconMessages from "../../UI/IconMessages/IconMessages";
import Times from "../Pickup/Times/Times";
import CreditCard from "@material-ui/icons/CreditCard";
import Money from "@material-ui/icons/Money";
import { properties } from "../../../shared/properties";
import PickupOption from "./PickupOption/PickupOption";
import PickupImg from "../../../assets/images/pickup.png";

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
  const [showSummary, setShowSummary] = useState(false);
  const [currentOption, setCurrentOption] = useState("");
  const [hasOption, setHasOption] = useState(true);
  const [voiceOrderId, setVoiceOrderId] = React.useState("");
  const [pickupOptions, setPickupOptions] = useState([]);
  const [pickupOption, setPickupOption] = useState("");
  const [pickupAmount, setPickupAmount] = useState("0");
  const childRef = useRef();
  let history = useHistory();

  const onFocus = (event) => {
    const token = sessionStorage.getItem("token");

    const orderId =
      new URLSearchParams(window.location.search).get("order") != "" &&
      new URLSearchParams(window.location.search).get("order") != null
        ? JSON.parse(new URLSearchParams(window.location.search).get("order"))
            .id
        : "";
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
    const orderURL = new URLSearchParams(window.location.search).get("order");
    const optId = new URLSearchParams(window.location.search).get("optionId");
    let voiceOrderIdURL = "";
    if (orderURL != null && orderURL != "") {
      setOptionType(
        JSON.parse(new URLSearchParams(window.location.search).get("order"))
          .option.type
      );
      setOptionId(
        JSON.parse(new URLSearchParams(window.location.search).get("order"))
          .option.id
      );
      setOptions(
        JSON.parse(new URLSearchParams(window.location.search).get("order"))
          .options
      );
      setPickupOptions(
        JSON.parse(orderURL).pickupOptions != null
          ? JSON.parse(orderURL).pickupOptions
          : []
      );
      setOrderId(
        JSON.parse(new URLSearchParams(window.location.search).get("order")).id
      );
      setOrder(
        JSON.parse(new URLSearchParams(window.location.search).get("order"))
      );
      setOrderNumber(
        JSON.parse(new URLSearchParams(window.location.search).get("order"))
          .orderNumber
      );
      let hasOption = false;
      for (let key in JSON.parse(
        new URLSearchParams(window.location.search).get("order")
      ).options) {
        const optns = JSON.parse(
          new URLSearchParams(window.location.search).get("order")
        ).options;
        const optType = JSON.parse(
          new URLSearchParams(window.location.search).get("order")
        ).option.type;
        if (optns[key].type === optType) {
          setCurrentOption(optns[key]);
          if (optns[key].id !== optionId) {
            setOptionId(optns[key].id);
            hasOption = true;
            setHasOption(hasOption);
          }
        }
      }
      setHasOption(hasOption);
      setVoiceOrderId(JSON.parse(orderURL).voiceOrderId);
      voiceOrderIdURL = JSON.parse(orderURL).voiceOrderId;
    }
    var raw = JSON.stringify({ voiceOrderId: voiceOrderIdURL });
    var url = "api/v1/accounts/getProfileInfo";
    FetchData(raw, url)
      .then((response) => response.json())
      .then((result) => {
        setLoading(false);
        console.log(result);
        setBalance(
          result.account.balance
            .toString()
            .replace(/\B(?=(\d{3})+(?!\d))/g, ",")
        );
      })
      .catch((error) => setLoading(false));
  }, []);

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
      setCurrentOption(opt[0]);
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
    optionList = <div className="OrderOptionModal">{optionList}</div>;
    setModalContent(optionList);
    childRef.current.openModal();
  };
  const afterCloseModal = () => {};
  const changePayType = (event, type) => {
    setPayType(type);
  };
  const confirmOrder = (event) => {
    let valid = true;
    if (pickupOption == null || pickupOption == "") {
      valid = false;
    }
    if (valid) {
      setLoading(true);
      if (payType === "ONLINE") {
        var raw = JSON.stringify({
          callBackUrlFailure: properties.ErrorUrlBank,
          callBackUrlSuccess:
            properties.SuccessUrlBank + "?orderNumber=" + orderNumber,
          option: {
            id: optionId,
          },
          pickup: {
            id: pickupOption,
          },
          voiceOrderId: voiceOrderId,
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
                    <Button
                      btnType="Success"
                      clicked={(event) => urlBankSubmit(event, result.bankUrl)}
                    >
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
      } else {
        var raw = JSON.stringify({
          option: {
            id: optionId,
          },
          pickupOption: {
            id: pickupOption,
          },
          orderComment: orderComment,
          payType: payType,
          voiceOrderId: voiceOrderId,
        });
        var url = "api/v1/orders/confirmOrder";
        FetchData(raw, url)
          .then((response) => response.json())
          .then((result) => {
            setLoading(false);
            if (result.status === 0) {
              setOrderNumber(result.orderNumber);
              setConfirmedOrder(true);
            } else {
              let msg = "اطلاعات وارد شده صحیح نیست!";
              if (result.message == "INVALID_STATE") {
                msg = "وضعیت سفارش صحیح نیست";
              } else if (result.message == "LOCKER_IS_FULL") {
                msg = "لاکر مورد نظر در این بازه زمانی پر می باشد!";
              }
              let raiseContent = (
                <div className="ErrorModal">
                  <div className="row justify-content-center">
                    <div>{msg}</div>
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
      let errorContent = (
        <div className="ErrorModal">
          <div className="row justify-content-center">
            <div>لطفا زمان جمع آوری را مشخص کنید</div>
          </div>
        </div>
      );
      setModalContent(errorContent);
      childRef.current.openModal();
    }
  };

  const urlBankSubmit = (event, urlBank) => {
    childRef.current.closeModal();
    window.open(urlBank);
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
  if (pickupOptions != null && pickupOptions.length != 0) {
    pickupOptions.sort((a, b) => {
      return a.finalAmount - b.finalAmount;
    });
  }
  const goToConfirmOrder = (event) => {
    if (pickupOption == null || pickupOption == "") {
      let errorContent = (
        <div className="ErrorModal">
          <div className="row justify-content-center">
            <div>لطفا زمان جمع آوری را مشخص کنید</div>
          </div>
        </div>
      );
      setModalContent(errorContent);
      childRef.current.openModal();
    } else {
      setShowPay(true);
    }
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
  const pickupOptionChange = (event, pickupOptionId) => {
    setPickupOption(pickupOptionId);
    let pickup = pickupOptions.filter((p) => p.id == pickupOptionId);
    if (pickup != null && pickup.length != 0) {
      setPickupAmount(Math.ceil(parseInt(pickup[0].finalAmount)));
    }
  };
  const showSummaryChange = (event) => {
    if (showSummary) {
      setShowSummary(false);
    } else {
      setShowSummary(true);
    }
  };
  const arrowClass = showSummary ? "summary-arrowUp" : "summary-arrowDown";
  const factor = (
    <div>
      <div className="row justify-content-center">
        <div className="summary-head">
          <div className="row">
            <div className="p-1" onClick={showSummaryChange}>
              <div className={arrowClass}></div>
            </div>
            جزئیات سفارش
          </div>
        </div>
      </div>
      <div className="row justify-content-center">
        <div className="OptionSummaryCntnr">
          <div className={showSummary ? "fadeIn" : "fadeOut"}>
            <div>
              {parcelList.map((p) => {
                return (
                  <div key={p.id} className="row justify-content-center">
                    <ShowParcels key={p.id} {...p} />
                  </div>
                );
              })}
            </div>
            <div>
              <div className="row justify-content-center">
                <div className="SenderReceiverCntnr">
                  <div className="col-6 pr-0">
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
                            {order.originText != "" &&
                            order.originText != undefined
                              ? order.originText.substring(0, 50)
                              : ""}
                            ...
                          </Col>
                          <Col xs="10 Small">
                            {order.originText != "" &&
                            order.originText != undefined
                              ? order.originText.substring(0, 15)
                              : ""}
                            ...
                          </Col>
                        </Row>
                      </div>
                    </div>
                  </div>
                  <div className="col-6 pl-0">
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
        </div>
      </div>
      <div className="row justify-content-center mt-2">
        <div className="pickup-opt-form">
          <div className="pickup-opt-head">لطفا زمان جمع آوری را مشخص کنید</div>
          <div className="row">
            <div className="col-8 fullRow">
              <div className="row justify-content-center">
                {pickupOptions.map((option) => {
                  return (
                    <PickupOption
                      pickupOptionChange={pickupOptionChange}
                      pickupOption={pickupOption}
                      option={option}
                      key={option.id}
                    />
                  );
                })}
              </div>
            </div>
            <div className="col-4 mt-3 DesktopOnly">
              <img className="pickup-img" src={PickupImg} />
            </div>
          </div>
        </div>
      </div>
      <div className="row justify-content-center mt-4">
        <div className="OptionForm">
          <ContentForm>
            <HeaderForm
              text={currentOption.type === "E" ? "اکسپرس هوایی" : "اکونومی"}
            />
            <div className="justify-content-center">
              <div className="OrderOptionCntnr">
                <div className="FactorCntnr">
                  <div className="row justify-content-center">
                    <div className="row col-10 small-factor">
                      <div className="col-4 text-right">هزینه ارسال:</div>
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
                  <hr className="factor-line" />
                  <div className="row justify-content-center">
                    <div className="row col-10">
                      <div className="col-4 text-right">خدمات:</div>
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
                  <hr className="factor-line" />
                  <div className="row justify-content-center">
                    <div className="row col-10">
                      <div className="col-4 text-right">هزینه بسته بندی:</div>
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
                  <hr className="factor-line" />
                  <div className="row justify-content-center">
                    <div className="row col-10">
                      <div className="col-4 text-right">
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
                  <hr className="factor-line" />
                  <div className="row justify-content-center">
                    <div className="row col-10">
                      <div className="col-4 text-right">هزینه جمع آوری:</div>
                      <div className="col-4 text-center">
                        {pickupAmount != ""
                          ? pickupAmount
                              .toString()
                              .replace(/\B(?=(\d{3})+(?!\d))/g, ",")
                          : ""}
                      </div>
                      <div className="col-4 text-center">تومان</div>
                    </div>
                  </div>
                  <hr className="factor-line" />
                  <div className="row justify-content-center">
                    <div className="row col-10">
                      <div className="col-4 text-right">مبلغ قابل پرداخت:</div>
                      <div className="col-4 text-center">
                        {currentOption != ""
                          ? (
                              parseInt(currentOption.finalAmount) +
                              parseInt(pickupAmount)
                            )
                              .toString()
                              .replace(/\B(?=(\d{3})+(?!\d))/g, ",")
                          : ""}
                      </div>
                      <div className="col-4 text-center">تومان</div>
                    </div>
                  </div>
                </div>

                <div className="row justify-content-center">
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
          </ContentForm>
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
      <div className="row justify-content-center mt-4">
        <div className="PayFormCntnr">
          <ContentForm>
            <HeaderForm text="پرداخت" />
            <div className="justify-content-center">
              <div className="PayForm">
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
                        <div className="col-4 small-max-width p-0">
                          <div className="InputRadioCntnt">
                            <label className="container">
                              نقدی
                              <input
                                checked={payType === "CASH"}
                                type="radio"
                                value="CASH"
                                id="flexCheckDefault"
                                onChange={(event) =>
                                  changePayType(event, "CASH")
                                }
                              />
                              <span className="checkmark"></span>
                            </label>
                          </div>
                        </div>
                        <div className="col-4 small-max-width p-0">
                          <div className="InputRadioCntnt">
                            <label className="container">
                              پس کرایه
                              <input
                                checked={payType === "PAD"}
                                type="radio"
                                value="PAD"
                                id="flexCheckDefault"
                                onChange={(event) =>
                                  changePayType(event, "PAD")
                                }
                              />
                              <span className="checkmark"></span>
                            </label>
                          </div>
                        </div>
                      </div>

                      <div className="row justify-content-center small-grid">
                        <CreditCard className="PaymentIcon" />
                        <div
                          className={[
                            "col-4 small-max-width p-0",
                            disableClass,
                          ].join(" ")}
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
                        <div className="col-4 small-max-width p-0">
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
                      <div className="col-10 raise-text-small">
                        <div className="row w-100">
                          <div className="col-4 mr-4 small-raise-cols">
                            <div className="RaiseCol">
                              <div className="RaiseText">مبلغ قابل پرداخت:</div>
                            </div>
                          </div>
                          <div className="col-4 p-0 text-right small-raise-cols">
                            <div className="RaiseCol">
                              <div className="RaiseText Amount">
                                {currentOption != ""
                                  ? (
                                      parseInt(currentOption.finalAmount) +
                                      parseInt(pickupAmount)
                                    )
                                      .toString()
                                      .replace(/\B(?=(\d{3})+(?!\d))/g, ",")
                                  : ""}
                              </div>
                            </div>
                          </div>
                          <div className="col-2 p-0 small-raise-cols">
                            <div className="RaiseCol">
                              <div className="RaiseText">تومان</div>
                            </div>
                          </div>
                        </div>
                        <div className="row w-100 mt-1">
                          <div className="col-4 mr-4 small-raise-cols">
                            <div className="RaiseCol">
                              <div className="RaiseText">موجودی حساب شما:</div>
                            </div>
                          </div>
                          <div className="col-4 p-0 text-right small-raise-cols">
                            <div className="RaiseCol">
                              <div
                                className={["RaiseText", balanceClass].join(
                                  " "
                                )}
                              >
                                {balance}
                              </div>
                            </div>
                          </div>
                          <div className="col-2 p-0 small-raise-cols">
                            <div className="RaiseCol">
                              <div className="RaiseText">تومان</div>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className="col-2 raise-btn-small" dir="ltr">
                        <div className="RaiseCol">
                          <div className="RaiseBtnText">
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
          </ContentForm>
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
      <div className="OtherService">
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
      <div className={serviceClass}>
        {hasOption && !loading ? factor : ""}
        {!hasOption && !loading && options.length !== 0 && !loading
          ? otherOption
          : ""}
        {!hasOption && !loading && options.length === 0 && !loading
          ? withoutOption
          : ""}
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
    <Redirect
      to={"SUCCESS-PAYMENT?orderNumber=" + orderNumber + "&close=" + false}
    />
  );
  const content = confirmedOrder === true ? confirmed : payForm;

  let backPage = "";
  if (clickedBack === 0) {
    const pPath = "/INQUIRY?orderId=" + orderId;
    backPage = <Redirect to={pPath} />;
  } else if (clickedBack === 1) {
    const pPath = "OPTIONS?orderId=" + orderId;
    backPage = <Redirect to={pPath} />;
  } else if (clickedBack === 2 || clickedBack === 3) {
    const pPath =
      "ORDER?orderId=" +
      orderId +
      "&optionId=" +
      optionId +
      "&step=" +
      clickedBack;
    backPage = <Redirect to={pPath} />;
  }

  let spinner = loading ? <Spinner /> : "";
  const path = "SUCCESS-PAYMENT?orderNumber=" + orderNumber;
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
