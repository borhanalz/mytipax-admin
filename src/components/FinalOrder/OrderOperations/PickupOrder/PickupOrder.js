import moment from "moment-jalaali";
import React from "react";
import { toast } from "react-toastify";
import FetchData from "../../../../shared/fetchData";
import Button from "../../../UI/Button/Button";

const PickupOrder = (props) => {
  const pickupCourierSubmit = (event) => {
    var today = new Date();
    var time =
      today.getHours() + ":" + today.getMinutes() + ":" + today.getSeconds();
    var info = {
      orderNumber: props.orderNumber,
      state: "PICKUP",
      description: "BOFFICE",
      date: moment(new Date()).format("jYYYY/jMM/jDD"),
      time: time,
    };
    var raw = JSON.stringify(info);
    var url = "management/api/v1/orderstates/updateStatus";
    FetchData(raw, url)
      .then((response) => response.json())
      .then((result) => {
        if (result.status == 0) {
          props.closeAllModal(event, "pickup");
        } else {
          toast.error(result.persianMessage);
        }
      })
      .catch((error) => console.log(error));
  };

  return (
    <div className="mt-2">
      <div className="row justify-content-center">
        آیا از تغییر وضعیت سفارش به جمع آوری شده مطمئن هستید؟
      </div>
      <div className="row justify-content-center mt-3">
        <Button btnType="Success" clicked={pickupCourierSubmit}>
          ثبت
        </Button>
      </div>
    </div>
  );
};

export default PickupOrder;
