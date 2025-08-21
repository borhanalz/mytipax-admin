import { useEffect, useState } from "react";
import fetchData from "../../../shared/fetchData";
import { toast } from "react-toastify";
import SelectBox from "../../UI/Select/Select";
import Button from "../../UI/Button/Button";

const ChangePickupTime = (props) => {
  const [pickups, setPickups] = useState([]);
  const [pickup, setPickup] = useState("");
  const [pickupValid, setPickupValid] = useState(true);

  useEffect(() => {
    var crInfo = {};
    var crRaw = JSON.stringify(crInfo);
    var crUrl = "api/v1/configurations/getAvailablePickup";
    fetchData(crRaw, crUrl)
      .then((response) => response.json())
      .then((result) => {
        if (result.status == "0") {
          const pDates = [];
          result.pickups.map((p) => {
            if (!!p.times && p.times.length > 0) {
              p.times.map((t) => {
                pDates.push({
                  id: t.id,
                  description: p.description + " | " + t.description,
                  pickupId: p.id,
                  pickupDescription: p.description,
                });
              });
            }
          });
          setPickups(pDates);
        }
      })
      .catch((error) => console.log(error));
  }, []);

  const changeOrderPickupTime = () => {
    if (pickup == "") {
      setPickupValid(false);
    } else {
      var info = {
        orderId: props.order.id,
        pickupId: pickup.value,
      };
      var raw = JSON.stringify(info);
      var url = "management/api/v1/orders/changeOrderPickupTime";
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
  const changePickup = (selectedOption) => {
    setPickup(selectedOption);
  };

  let pickupsList = [];
  if (pickups != null && pickups.length != 0) {
    let pickupList = [...pickups];
    pickupList.map((b) => {
      pickupsList.push({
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
            <SelectBox
              name="form-field-name"
              value={pickup}
              placeholder="زمان جمع آوری"
              inModal={true}
              options={pickupsList}
              onChange={changePickup}
              className={pickupValid ? "" : "invalid-select"}
            />
          </div>
        </div>
        <div className="row justify-content-center mt-5">
          <Button btnType="Success" clicked={changeOrderPickupTime}>
            ثبت
          </Button>
        </div>
      </div>
    </div>
  );
};
export default ChangePickupTime;
