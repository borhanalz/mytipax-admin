import React, { useEffect, useState } from "react";
import Button from "../../components/UI/Button/Button";
import CirclePercentage from "../../components/UI/CirclePercentage/circlePercentage";
import Input from "../../components/UI/Input/Input";
import Spinner from "../../components/UI/Spinner/Spinner";
import FetchData from "../../shared/fetchData";
import { updateObject } from "../../shared/utility";

const DiscountDashboard = () => {
  const [totalCount, setTotalCount] = useState("0");
  const [taeedCount, setTaeedCount] = useState("0");
  const [loading, setLoading] = useState(false);
  const [takhsisCount, setTakhsisCount] = useState("0");
  const [pickupCount, setPickupCount] = useState("0");
  const [tahvilShobeCount, setTahvilShobeCount] = useState("0");
  const [tahvilCount, setTahvilCount] = useState("0");
  const [cancelCount, setCancelCount] = useState("0");
  const [discountCode, setDiscountCode] = useState({
    text: {
      elementConfig: {
        type: "text",
        placeholder: "کد تخفیف را وارد کنید",
      },
      value: "",
      valid: true,
      validation: "required",
    },
  });

  const inputChangeHandler = (event, name) => {
    const updatedControls = updateObject(discountCode, {
      [name]: updateObject(discountCode[name], {
        value: event.target.value,
      }),
    });
    setDiscountCode(updatedControls);
  };
  const getDashboardInfo = () => {
    if (discountCode.text.value == null || discountCode.text.value == "") {
      return;
    }
    var raw = JSON.stringify({ discountCode: discountCode.text.value });
    var url = "management/api/v1/discountcodes/discountCodeDashboard";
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
      })
      .catch((error) => setLoading(false));
  };
  const elementsArray = [];
  for (let key in discountCode) {
    elementsArray.push({
      id: key,
      config: discountCode[key],
    });
  }
  let form = elementsArray.map((formElement) => {
    return (
      <div className="row justify-content-center p-4">
        <Input
          key={formElement.id}
          elementType={formElement.config.elementType}
          elementConfig={formElement.config.elementConfig}
          value={formElement.config.value}
          invalid={!formElement.config.valid}
          shouldValidate={formElement.config.validation}
          placeholder={formElement.config.placeholder}
          errorMessage={formElement.config.errorMessage}
          col="12"
          changed={(event) => inputChangeHandler(event, formElement.id)}
        />
      </div>
    );
  });
  const spinner = loading ? <Spinner /> : "";
  return (
    <div>
      {spinner}
      <div className="row justify-content-center small-main-cntnr">
        <div className="col-6 small-main-dates">
          <div className="row w-100 pr-4 mt-2">
            <div className="col-6 small-main-dates-col">{form}</div>
            <div className="col-3 small-main-dates-col mt-4">
              <Button
                btnType="Success"
                className="MainBtn"
                clicked={getDashboardInfo}
              >
                جستجو
              </Button>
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
      <div className="row justify-content-center mt-3 pr-3">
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
                // title="سفارشات جمع آوری شده"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
export default DiscountDashboard;
