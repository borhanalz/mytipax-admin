import { useEffect, useState } from "react";
import Select from "../../../components/UI/Select/Select";
import Button from "../../../components/UI/Button/Button";
import fetchData from "../../../shared/fetchData";
import { toast } from "react-toastify";

const CancelOrder = (props) => {
  const [cancelReasons, setCancelReasons] = useState([]);
  const [cancelReason, setCancelReason] = useState("");
  const [reasonValid, setReasonValid] = useState(true);

  useEffect(() => {
    var crInfo = {};
    var crRaw = JSON.stringify(crInfo);
    var crUrl = "management/api/v1/orders/getCancelReasons";
    fetchData(crRaw, crUrl)
      .then((response) => response.json())
      .then((result) => {
        setCancelReasons(result.cancelReasons);
      })
      .catch((error) => console.log(error));
  }, []);
  const cancelOrderSubmit = (id) => {
    if (cancelReason == "") {
      setReasonValid(false);
    } else {
      var info = {
        orderId: props.orderId,
        reasonId: cancelReason.value,
      };
      var raw = JSON.stringify(info);
      var url = "management/api/v1/orders/cancelOrderByManagement";
      fetchData(raw, url)
        .then((response) => response.json())
        .then((result) => {
          if (result.status == "0") {
            props.reloadGrid();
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
  let cancelReasonsList = [];
  if (cancelReasons != null && cancelReasons.length != 0) {
    let cancelReasonList = [...cancelReasons];
    cancelReasonList.map((b) => {
      cancelReasonsList.push({
        value: b.id,
        label: b.description,
      });
    });
  }
  return (
    <div className="row justify-content-center">
      <div className="FinalOrdrsModal">
        <div className="row justify-content-center">
          <div className="col-md-8 mt-4">
            <Select
              name="form-field-name"
              value={cancelReason}
              placeholder="علت کنسلی"
              inModal={true}
              options={cancelReasonsList}
              onChange={changeCancelReason}
              className={reasonValid ? "" : "invalid-select"}
            />
          </div>
        </div>
        <div className="row justify-content-center mt-5">
          <Button btnType="Success" clicked={() => cancelOrderSubmit()}>
            ثبت
          </Button>
        </div>
      </div>
    </div>
  );
};
export default CancelOrder;
