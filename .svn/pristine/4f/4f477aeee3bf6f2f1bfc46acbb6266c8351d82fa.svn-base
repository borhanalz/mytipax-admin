import React, { useEffect, useState } from "react";
import { toast } from "react-toastify";
import FetchData from "../../../shared/fetchData";
import Button from "../../UI/Button/Button";
import SelectBox from "../../UI/Select/Select";

const CancelOrder = (props) => {
  const [cancelReasons, setCancelReasons] = useState([]);
  const [cancelReason, setCancelReason] = useState("");
  const [invalidForm, setInvalidForm] = useState(false);
  const [rerender, setRerender] = useState(false);

  useEffect(() => {
    var crInfo = {};
    var crRaw = JSON.stringify(crInfo);
    var crUrl = "management/api/v1/orders/getCancelReasons";
    FetchData(crRaw, crUrl)
      .then((response) => response.json())
      .then((result) => {
        setCancelReasons(result.cancelReasons);
      })
      .catch((error) => console.log(error));
  }, []);

  const cancelOrderSubmit = (event) => {
    if (cancelReason == "") {
      setInvalidForm(false);
    } else {
      var info = {
        orderId: props.orderId,
        reasonId: cancelReason.value,
      };
      var raw = JSON.stringify(info);
      var url = "management/api/v1/orders/cancelOrderByManagement";
      FetchData(raw, url)
        .then((response) => response.json())
        .then((result) => {
          if (result.status == "0") {
            props.closeModal();
          } else {
            toast.error(result.persianMessage);
          }
        })
        .catch((error) => console.log(error));
    }
  };

  const changeCancelReason = (selectedOption) => {
    setCancelReason(selectedOption);
  };
  let reasonsList = [];
  if (cancelReasons != null && cancelReasons.length != 0) {
    cancelReasons.map((b) => {
      reasonsList.push({
        value: b.id,
        label: b.description,
      });
    });
  }
  const reasonClass =
    !invalidForm == true ? "FinalOrdrsSelectBox" : "FinalOrdrsInvalidSelectBox";
  return (
    <div className="row justify-content-center">
      <div className="FinalOrdrsModal">
        <div className="row justify-content-center">
          <div className="col-md-8 mt-4">
            <SelectBox
              name="form-field-name"
              value={cancelReason}
              placeholder="علت کنسلی"
              inModal={true}
              options={reasonsList}
              onChange={changeCancelReason}
              className={reasonClass}
            />
          </div>
        </div>
        <div className="row justify-content-center mt-5">
          <Button btnType="Success" clicked={cancelOrderSubmit}>
            ثبت
          </Button>
        </div>
      </div>
    </div>
  );
};

export default CancelOrder;
