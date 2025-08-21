import React from "react";
import Button from "../UI/Button/Button";
import Modal from "../UI/Modal/Modal";
import "./FortuneWheel.css";
import FetchData from "../../shared/fetchData";
import { useState } from "react";

const FortuneWheel = (props) => {
  const [modalContent, setModalContent] = useState();
  const child = React.useRef();
  const changeStateFortuneWheel = (event) => {
    setModalContent(
      <div>
        <div className="row justify-content-center">
          آیا از تغيير وضعيت مطمئن هستید؟
        </div>
        <div className="row justify-content-center mt-4">
          <div className="col-6 text-center">
            <Button btnType="General" clicked={changeStateFortuneWheelCancel}>
              خیر
            </Button>
          </div>
          <div className="col-6 text-center">
            <Button btnType="Success" clicked={changeStateFortuneWheelSubmit}>
              بله
            </Button>
          </div>
        </div>
      </div>
    );
    child.current.openModal();
  };
  const changeStateFortuneWheelCancel = (event) => {
    child.current.closeModal();
  };
  const changeStateFortuneWheelSubmit = (event) => {
    var info = {
      fortuneWheel: {
        id: props.fortuneWheel.id,
      },
    };
    var raw = JSON.stringify(info);
    var url = "management/api/v1/fortunewheels/changeFortuneWheelState";
    FetchData(raw, url)
      .then((response) => response.json())
      .then((result) => {
        if (result.status == 0) {
          child.current.closeModal();
          props.reloadGrid();
        }
      })
      .catch((error) => console.log(error));
  };
  const finalizeFortuneWheel = (event) => {
    setModalContent(
      <div>
        <div className="row justify-content-center">
          آیا از تغییر وضعیت (نهایی) مطمئن هستید؟
        </div>
        <div className="row justify-content-center mt-4">
          <div className="col-6 text-center">
            <Button btnType="General" clicked={finalizeFortuneWheelCancel}>
              خیر
            </Button>
          </div>
          <div className="col-6 text-center">
            <Button btnType="Success" clicked={finalizeFortuneWheelSubmit}>
              بله
            </Button>
          </div>
        </div>
      </div>
    );
    child.current.openModal();
  };
  const finalizeFortuneWheelCancel = (event) => {
    child.current.closeModal();
  };
  const finalizeFortuneWheelSubmit = (event) => {
    var info = {
      fortuneWheel: {
        id: props.fortuneWheel.id,
      },
    };
    var raw = JSON.stringify(info);
    var url = "management/api/v1/fortunewheels/finalizeFortuneWheel";
    FetchData(raw, url)
      .then((response) => response.json())
      .then((result) => {
        if (result.status == 0) {
          child.current.closeModal();
          props.reloadGrid();
        }
      })
      .catch((error) => console.log(error));
  };
  const afterCloseModal = (event) => {};
  const dsct = props.fortuneWheel;
  const dsctClass =
    dsct.isActive == "1" ? "active-discount pb-1" : "deactive-discount pb-1";
  const permission = sessionStorage.getItem("permission");

  return (
    <div className="row justify-content-center mt-2">
      <div className={dsctClass}>
        {!!permission && permission.includes("BANNER_WRITE") ? (
          <div
            className={[
              dsct.isFinal != null && dsct.isFinal == "1" ? "disable-div" : "",
              "row pl-4",
            ].join(" ")}
            dir="ltr"
            style={{ height: "0px" }}
          >
            <Button
              btnType="Edit"
              clicked={(event) => props.editFortuneWheel(event, dsct.id)}
            >
              ویرایش
            </Button>
          </div>
        ) : (
          ""
        )}
        <div className="row">
          <div className="col-2 small-geo-col">شرح چرخونه گردون :</div>
          <div className="col-2 small-geo-col">{dsct.title}</div>
          <div className="col-2 small-geo-col">تاریخ شروع:</div>
          <div className="col-2 small-geo-col">{dsct.startDate}</div>
          <div className="col-2 small-geo-col">تاریخ پایان:</div>
          <div className="col-2 small-geo-col">{dsct.expireDate}</div>
          <div className="col-2 small-geo-col">وضعیت:</div>
          <div className="col-2 small-geo-col">
            {dsct.isActive != null && dsct.isActive == "1"
              ? "فعال است "
              : "فعال نیست"}
          </div>
          <div className="col-2 small-geo-col">وضعیت(نهایی):</div>
          <div className="col-2 small-geo-col">
            {dsct.finalized != null && dsct.finalized == "1"
              ? "نهایی است "
              : "نهایی نیست"}
          </div>
        </div>
        <div className="row" dir="ltr">
          <div className="col-2">
            <Button clicked={changeStateFortuneWheel} btnType="General">
              تغيير وضعيت
            </Button>
          </div>
          <div className="col-2">
            <Button clicked={finalizeFortuneWheel} btnType="General">
              نهایی کردن
            </Button>
          </div>
        </div>
      </div>
      <Modal
        content={modalContent}
        ref={child}
        closePermission={true}
        closeModal={(event) => afterCloseModal(event)}
      />
    </div>
  );
};
export default FortuneWheel;
