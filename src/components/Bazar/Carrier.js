import React, { useRef } from "react";
import Button from "../UI/Button/Button";
import Modal from "../UI/Modal/Modal";
import "./Bazar.css";
import fetchData from "../../shared/fetchData";

const Carrier = (props) => {
  const childRef = useRef();
  const carrier = props.carrier;

  const permission = sessionStorage.getItem("permission");
  const changeStateSubmit = () => {
    var info = {
      carrier: {
        id: props.carrier.id,
      },
    };
    var raw = JSON.stringify(info);
    var url = "management/api/v1/bazarCarriers/changeCarrierState";
    fetchData(raw, url)
      .then((response) => response.json())
      .then((result) => {
        if (result.status == 0) {
          childRef.current.closeModal();
          props.reloadGrid();
        }
      })
      .catch((error) => console.log(error));
  };
  const changeState = () => {
    childRef.current.openModal();
  };
  const stateForm = (
    <div>
      <div className="row justify-content-center">
        آیا از تغيير وضعيت مطمئن هستید؟
      </div>
      <div className="row justify-content-center mt-4">
        <div className="col-6 text-center">
          <Button
            btnType="General"
            clicked={() => childRef.current.closeModal()}
          >
            خیر
          </Button>
        </div>
        <div className="col-6 text-center">
          <Button btnType="Success" clicked={changeStateSubmit}>
            بله
          </Button>
        </div>
      </div>
    </div>
  );
  return (
    <div className="row w-100 ml-0 mr-0 justify-content-center mt-3">
      <div className="Region">
        {!!permission && permission.includes("CARRIER_WRITE") ? (
          <div className="row pl-4" dir="ltr" style={{ height: "30px" }}>
            <Button
              btnType="Edit"
              clicked={() => props.editCarrier(carrier.id)}
            >
              ویرایش
            </Button>
            {/* <Button btnType="View" clicked={(event) => props.viewCarrier(event, carrier.id)} >مشاهده</Button> */}
          </div>
        ) : (
          ""
        )}
        <div className="row">
          <div className="col-2 small-acc-col">نام:</div>
          <div className="col-2 small-acc-col">{carrier.name}</div>
          <div className="col-2 small-acc-col">تلفن همراه:</div>
          <div className="col-2 small-acc-col">{carrier.cellNumber}</div>
          <div className="col-2 small-acc-col">کدملی:</div>
          <div className="col-2 small-acc-col">{carrier.nationalId}</div>
        </div>
        <div className="row mt-2">
          <div className="col-2 small-acc-col">وضعیت:</div>
          <div className="col-2 small-acc-col">
            {!!carrier.isActive && carrier.isActive == "1"
              ? "فعال است"
              : "فعال نیست"}
          </div>
        </div>
        <div className="row mt-3" dir="ltr">
          <div className="col-2">
            <Button clicked={changeState} btnType="General">
              تغيير وضعيت
            </Button>
          </div>
        </div>
      </div>
      <Modal
        content={stateForm}
        ref={childRef}
        closePermission={true}
        closeModal={(event) => {}}
      />
    </div>
  );
};

export default Carrier;
