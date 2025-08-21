import React, { useState, useEffect, useRef } from "react";
import "./MainContent.css";
import CirclePercentage from "../../components/UI/CirclePercentage/circlePercentage";
import FetchData from "../../shared/fetchData";
import Button from "../../components/UI/Button/Button";
import DatePicker from "../../components/UI/DatePicker/DatePicker";
import moment from "moment-jalaali";
import { Redirect } from "react-router-dom";
import Select from "../../components/UI/Select/Select";
import Spinner from "../../components/UI/Spinner/Spinner";

const MainContent = (props) => {
  const [totalCount, setTotalCount] = useState();
  const [loading, setLoading] = useState(false);
  const [taeedCount, setTaeedCount] = useState();
  const [takhsisCount, setTakhsisCount] = useState();
  const [pickupCount, setPickupCount] = useState();
  const [tahvilShobeCount, setTahvilShobeCount] = useState();
  const [tahvilCount, setTahvilCount] = useState();
  const [cancelCount, setCancelCount] = useState();
  const [goToOrder, setGoToOrder] = useState(false);
  const [orderFilter, setOrderFilter] = useState("");
  const [fromDate, setFromDate] = useState("");
  const [toDate, setToDate] = useState("");
  const [showCustomDates, setShowCustomDates] = useState(false);
  const [showType, setShowType] = useState("TODAY");
  const [originProviances, setOriginProviances] = useState([]);
  const [originProviance, setOriginProviance] = useState("");

  useEffect(() => {
    const from = moment(new Date()).locale("fa").format("jYYYY/jMM/jDD");
    const to = moment(new Date()).locale("fa").format("jYYYY/jMM/jDD");
    setLoading(true);
    setFromDate(from);
    setToDate(to);
    var opInfo = {
      geoName: {
        type: "PRV",
      },
      pl: "1000",
      pn: "1",
    };
    var opRaw = JSON.stringify(opInfo);
    var opUrl = "management/api/v1/geonames/getGeoNames";
    FetchData(opRaw, opUrl)
      .then((response) => response.json())
      .then((result) => {
        setOriginProviances(result.geoNames);
      })
      .catch((error) => setLoading(false));

    var raw = JSON.stringify({
      fromDate: from,
      toDate: to,
      originProviance:
        originProviance != null && originProviance != ""
          ? originProviance.value
          : null,
    });
    var url = "management/api/v1/orders/dashboard";
    FetchData(raw, url)
      .then((response) => response.json())
      .then((result) => {
        setLoading(false);
        setTotalCount(result.totalCount);
        setTaeedCount(result.taeedCount);
        setTakhsisCount(result.takhsisCount);
        setPickupCount(result.pickupCount);
        setTahvilShobeCount(result.tahvilShobeCount);
        setTahvilCount(result.tahvilCount);
        setCancelCount(result.cancelCount);
      })
      .catch((error) => setLoading(false));
  }, []);

  const setToday = (event) => {
    const today = new Date();
    let from = moment(today).format("jYYYY/jMM/jDD");
    let to = moment(today).format("jYYYY/jMM/jDD");
    setFromDate(from);
    setToDate(to);
    setShowCustomDates(false);
    setShowType("TODAY");
    setLoading(true);
    var raw = JSON.stringify({
      fromDate: from,
      toDate: to,
      originProviance:
        originProviance != null && originProviance != ""
          ? originProviance.value
          : null,
    });
    var url = "management/api/v1/orders/dashboard";
    FetchData(raw, url)
      .then((response) => response.json())
      .then((result) => {
        setTotalCount(result.totalCount);
        setTaeedCount(result.taeedCount);
        setTakhsisCount(result.takhsisCount);
        setPickupCount(result.pickupCount);
        setTahvilShobeCount(result.tahvilShobeCount);
        setTahvilCount(result.tahvilCount);
        setCancelCount(result.cancelCount);
        setLoading(false);
      })
      .catch((error) => setLoading(false));
  };
  const setYesterday = (event) => {
    const today = new Date();
    const yesterday = new Date(today);
    yesterday.setDate(yesterday.getDate() - 1);
    let from = yesterday.toLocaleDateString("zh-Hans-CN");
    let to = yesterday.toLocaleDateString("zh-Hans-CN");
    from = moment(from).format("jYYYY/jMM/jDD");
    to = moment(to).format("jYYYY/jMM/jDD");
    setFromDate(from);
    setToDate(to);
    setShowCustomDates(false);
    setShowType("YESTERDAY");
    setLoading(true);
    var raw = JSON.stringify({
      fromDate: from,
      toDate: to,
      originProviance:
        originProviance != null && originProviance != ""
          ? originProviance.value
          : null,
    });
    var url = "management/api/v1/orders/dashboard";
    FetchData(raw, url)
      .then((response) => response.json())
      .then((result) => {
        setLoading(false);
        setTotalCount(result.totalCount);
        setTaeedCount(result.taeedCount);
        setTakhsisCount(result.takhsisCount);
        setPickupCount(result.pickupCount);
        setTahvilShobeCount(result.tahvilShobeCount);
        setTahvilCount(result.tahvilCount);
        setCancelCount(result.cancelCount);
      })
      .catch((error) => setLoading(false));
  };
  const setLastWeek = (event) => {
    const today = new Date();
    const yesterday = new Date(today);
    yesterday.setDate(yesterday.getDate() - 7);
    let from = yesterday.toLocaleDateString("zh-Hans-CN");
    let to = new Date().toLocaleDateString("zh-Hans-CN");

    from = moment(from).format("jYYYY/jMM/jDD");
    to = moment(to).format("jYYYY/jMM/jDD");
    setFromDate(from);
    setToDate(to);
    setShowCustomDates(false);
    setShowType("LASTWEEK");
    setLoading(true);
    var raw = JSON.stringify({
      fromDate: from,
      toDate: to,
      originProviance:
        originProviance != null && originProviance != ""
          ? originProviance.value
          : null,
    });
    var url = "management/api/v1/orders/dashboard";
    FetchData(raw, url)
      .then((response) => response.json())
      .then((result) => {
        setLoading(false);
        setTaeedCount(result.taeedCount);
        setTakhsisCount(result.takhsisCount);
        setPickupCount(result.pickupCount);
        setTahvilShobeCount(result.tahvilShobeCount);
        setTahvilCount(result.tahvilCount);
        setCancelCount(result.cancelCount);
        setTotalCount(result.totalCount);
      })
      .catch((error) => setLoading(false));
  };

  const originProvianceChange = (selectedOption) => {
    setOriginProviance(selectedOption);
    setLoading(true);
    var raw = JSON.stringify({
      fromDate: fromDate,
      toDate: toDate,
      originProviance: selectedOption != null ? selectedOption.value : null,
    });
    var url = "management/api/v1/orders/dashboard";
    FetchData(raw, url)
      .then((response) => response.json())
      .then((result) => {
        setTotalCount(result.totalCount);
        setTaeedCount(result.taeedCount);
        setTakhsisCount(result.takhsisCount);
        setPickupCount(result.pickupCount);
        setTahvilShobeCount(result.tahvilShobeCount);
        setTahvilCount(result.tahvilCount);
        setCancelCount(result.cancelCount);
        setLoading(false);
      })
      .catch((error) => setLoading(false));
  };

  const setCustomDate = (event) => {
    setShowCustomDates(true);
    setShowType("CUSTOMDATE");
  };
  const changeFromDate = (unix, formatted) => {
    let gDate = "";
    gDate = formatted;
    setFromDate(gDate);
    if (gDate != "" && toDate != "") {
      setLoading(true);
      var raw = JSON.stringify({
        fromDate: gDate,
        toDate: toDate,
        originProviance: originProviance.value,
      });
      var url = "management/api/v1/orders/dashboard";
      FetchData(raw, url)
        .then((response) => response.json())
        .then((result) => {
          setTotalCount(result.totalCount);
          setTaeedCount(result.taeedCount);
          setTakhsisCount(result.takhsisCount);
          setPickupCount(result.pickupCount);
          setTahvilShobeCount(result.tahvilShobeCount);
          setTahvilCount(result.tahvilCount);
          setCancelCount(result.cancelCount);
          setLoading(false);
        })
        .catch((error) => setLoading(false));
    }
  };
  const changeToDate = (unix, formatted) => {
    let gDate = "";
    gDate = formatted;
    setToDate(gDate);
    if (gDate !== "" && fromDate !== "") {
      setLoading(true);
      var raw = JSON.stringify({
        fromDate: fromDate,
        toDate: gDate,
        originProviance: originProviance.value,
      });
      var url = "management/api/v1/orders/dashboard";
      FetchData(raw, url)
        .then((response) => response.json())
        .then((result) => {
          setTotalCount(result.totalCount);
          setTaeedCount(result.taeedCount);
          setTakhsisCount(result.takhsisCount);
          setPickupCount(result.pickupCount);
          setTahvilShobeCount(result.tahvilShobeCount);
          setTahvilCount(result.tahvilCount);
          setCancelCount(result.cancelCount);
          setLoading(false);
        })
        .catch((error) => setLoading(false));
    }
  };

  const getTaeedOrders = (event) => {
    setGoToOrder(true);
    setOrderFilter("1");
  };

  const getTakhsisOrders = (event) => {
    setGoToOrder(true);
    setOrderFilter("2");
  };

  const getPickupOrders = (event) => {
    setGoToOrder(true);
    setOrderFilter("3");
  };

  const getShobeOrders = (event) => {
    setGoToOrder(true);
    setOrderFilter("4");
  };

  const getTahvilOrders = (event) => {
    setGoToOrder(true);
    setOrderFilter("5");
  };

  const getCancelOrders = (event) => {
    setGoToOrder(true);
    setOrderFilter("6");
  };
  let originProvianceList = [];
  if (originProviances != null && originProviances.length != 0) {
    originProviances.map((b) => {
      originProvianceList.push({
        value: b.id,
        label: b.description,
      });
    });
  }

  const customDateClass = showCustomDates ? "MainFadeIn" : "MainFadeOut";
  const path =
    "Final-Orders?" +
    "state=" +
    orderFilter +
    "&from=" +
    fromDate +
    "&to=" +
    toDate +
    (originProviance != null && originProviance != ""
      ? "&proviance=" + JSON.stringify(originProviance)
      : "");
  const order = goToOrder == true ? <Redirect to={path} /> : "";
  const spinner = loading ? <Spinner /> : "";
  return (
    <div>
      {order}
      {spinner}
      <div className="row justify-content-center small-main-cntnr">
        <div className="col-6 small-main-dates">
          <div className="row w-100 pr-4 mt-2">
            <div className="col-3 small-main-dates-col">
              <Button
                btnType={showType == "TODAY" ? "Success" : "General"}
                className="MainBtn"
                clicked={setToday}
              >
                امروز
              </Button>
            </div>
            <div className="col-3 small-main-dates-col">
              <Button
                btnType={showType == "YESTERDAY" ? "Success" : "General"}
                className="MainBtn"
                clicked={setYesterday}
              >
                دیروز
              </Button>
            </div>
            <div className="col-3 small-main-dates-col">
              <Button
                btnType={showType == "LASTWEEK" ? "Success" : "General"}
                className="MainBtn"
                clicked={setLastWeek}
              >
                هفته اخیر
              </Button>
            </div>
            <div className="col-3 small-main-dates-col">
              <Button
                btnType={showType == "CUSTOMDATE" ? "Success" : "General"}
                className="MainBtn"
                clicked={setCustomDate}
              >
                بازه دلخواه
              </Button>
            </div>
          </div>
          <div className="row w-100 pr-4 mt-2">
            <div className="col-md-6 mt-3 small-selectbox-cntnr">
              <Select
                name="form-field-name"
                value={originProviance}
                placeholder="استان مبدا"
                options={originProvianceList}
                onChange={originProvianceChange}
                className="OrdersSelectBox"
              />
            </div>
          </div>
          <div className={customDateClass}>
            <div className="row w-100 pr-4 mt-4">
              <div className="col-6 small-col-date-picker">
                <DatePicker
                  placeHolder="از تاریخ"
                  value={fromDate}
                  change={changeFromDate}
                />
              </div>
              <div className="col-6 small-col-date-picker">
                <DatePicker
                  placeHolder="تا تاریخ"
                  value={toDate}
                  change={changeToDate}
                />
              </div>
            </div>
          </div>
        </div>
        <div className="col-6 small-main-dates">
          <CirclePercentage
            total={totalCount}
            count={totalCount}
            progress={100}
            size={window.innerWidth < 394 ? 250 : 250}
            strokeWidth={15}
            circleOneStroke="#007752"
            circleTwoStroke="#007752"
            title="تعداد کل سفارشات"
          />
        </div>
      </div>
      <div className="row justify-content-center mt-3">
        <div className="col-2 small-main-dates">
          <div className="MainCounter">
            <div className="TaeedHeader">سفارشات تایید شده</div>
            <div className="MainContent">
              <CirclePercentage
                total={totalCount}
                count={taeedCount}
                progress={(taeedCount * 100) / totalCount}
                size={150}
                strokeWidth={15}
                circleOneStroke="#ffb347"
                circleTwoStroke="#ffb347"
                textClass="Taeed"
                clicked={getTaeedOrders}
                // title="سفارشات تایید شده"
              />
            </div>
          </div>
        </div>
        <div className="col-2 small-main-dates">
          <div className="MainCounter">
            <div className="TakhsisHeader">سفارشات تخصیص شده</div>
            <div className="MainContent">
              <CirclePercentage
                total={totalCount}
                count={takhsisCount}
                progress={(takhsisCount * 100) / totalCount}
                size={150}
                strokeWidth={15}
                circleOneStroke="#ffd800"
                circleTwoStroke="#ffd800"
                textClass="Takhsis"
                clicked={getTakhsisOrders}
                // title="سفارشات تخصیص شده"
              />
            </div>
          </div>
        </div>
        <div className="col-2 small-main-dates">
          <div className="MainCounter">
            <div className="PickupHeader">سفارشات جمع آوری شده</div>
            <div className="MainContent">
              <CirclePercentage
                total={totalCount}
                count={pickupCount}
                progress={(pickupCount * 100) / totalCount}
                size={150}
                strokeWidth={15}
                circleOneStroke="#1e90ff"
                circleTwoStroke="#1e90ff"
                textClass="Pickup"
                clicked={getPickupOrders}
                // title="سفارشات جمع آوری شده"
              />
            </div>
          </div>
        </div>
        <div className="col-2 small-main-dates">
          <div className="MainCounter">
            <div className="ShobeHeader">تحویل به شعبه مبدا</div>
            <div className="MainContent">
              <CirclePercentage
                total={totalCount}
                count={tahvilShobeCount}
                progress={(tahvilShobeCount * 100) / totalCount}
                size={150}
                strokeWidth={15}
                circleOneStroke="#39ff14"
                circleTwoStroke="#39ff14"
                textClass="Shobe"
                clicked={getShobeOrders}
                // title="سفارشات جمع آوری شده"
              />
            </div>
          </div>
        </div>
        <div className="col-2 small-main-dates">
          <div className="MainCounter">
            <div className="TahvilHeader">تحویل شده</div>
            <div className="MainContent">
              <CirclePercentage
                total={totalCount}
                count={tahvilCount}
                progress={(tahvilCount * 100) / totalCount}
                size={150}
                strokeWidth={15}
                circleOneStroke="#059033"
                circleTwoStroke="#059033"
                textClass="Tahvil"
                clicked={getTahvilOrders}
                // title="سفارشات جمع آوری شده"
              />
            </div>
          </div>
        </div>
        <div className="col-2 small-main-dates">
          <div className="MainCounter">
            <div className="CancelHeader">کنسل شده</div>
            <div className="MainContent">
              <CirclePercentage
                total={totalCount}
                count={cancelCount}
                progress={(cancelCount * 100) / totalCount}
                size={150}
                strokeWidth={15}
                circleOneStroke="#dc143c"
                circleTwoStroke="#dc143c"
                textClass="Cancel"
                clicked={getCancelOrders}
                // title="سفارشات جمع آوری شده"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
export default MainContent;
