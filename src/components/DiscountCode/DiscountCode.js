import React from "react";
import Button from "../UI/Button/Button";
import Modal from "../UI/Modal/Modal";
import "./DiscountCode.css";
import FetchData from "../../shared/fetchData";

const DiscountCode = (props) => {
  const child = React.useRef();
  const finalizeDiscountCode = (event) => {
    child.current.openModal();
  };
  const finalizeDiscountCodeCancel = (event) => {
    child.current.closeModal();
  };
  const finalizeDiscountCodeSubmit = (event) => {
    var info = {
      discountCode: {
        id: props.discountCode.id,
      },
    };
    var raw = JSON.stringify(info);
    var url = "management/api/v1/discountcodes/finalizeDiscountCode";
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
  const dsct = props.discountCode;
  const dsctClass =
    dsct.isActive == "1" ? "active-discount pb-1" : "deactive-discount pb-1";
  const permission = sessionStorage.getItem("permission");
  const finalizeForm = (
    <div>
      <div className="row justify-content-center">
        آیا از نهایی کردن مطمئن هستید؟
      </div>
      <div className="row justify-content-center mt-4">
        <div className="col-6 text-center">
          <Button btnType="General" clicked={finalizeDiscountCodeCancel}>
            خیر
          </Button>
        </div>
        <div className="col-6 text-center">
          <Button btnType="Success" clicked={finalizeDiscountCodeSubmit}>
            بله
          </Button>
        </div>
      </div>
    </div>
  );
  return (
    <div className="row justify-content-center mt-2">
      <div className={dsctClass}>
        {!!permission && permission.includes("DISCOUNT_WRITE") ? (
          <div className="row pl-4" dir="ltr">
            <div
              className={
                dsct.isFinal != null && dsct.isFinal == "1" ? "disable-div" : ""
              }
            >
              <Button
                btnType="Edit"
                clicked={(event) => props.editDiscountCode(event, dsct.id)}
              >
                ویرایش
              </Button>
            </div>
            <Button
              btnType="View"
              clicked={(event) => props.viewDiscountCode(event, dsct.id)}
            >
              مشاهده
            </Button>
          </div>
        ) : (
          ""
        )}
        <div className="row">
          <div className="col-2 small-geo-col">شرح کد تخفیف:</div>
          <div className="col-2 small-geo-col">{dsct.description}</div>
          <div className="col-2 small-geo-col">کد تخفیف:</div>
          <div className="col-2 small-geo-col">{dsct.discountCode}</div>
          <div className="col-2 small-geo-col">تعداد دفعات استفاده مجاز:</div>
          <div className="col-2 small-geo-col">{dsct.permissionUseCount}</div>
          <div className="col-2 small-geo-col">
            {dsct.isPercent != null && dsct.isPercent == "0"
              ? "مقدار ثابت:"
              : "درصد:"}
          </div>
          {dsct.isPercent != null && dsct.isPercent == "0" ? (
            <div className="col-2 small-geo-col">
              {dsct.constantValue != null && dsct.constantValue != ""
                ? dsct.constantValue
                    .toString()
                    .replace(/\B(?=(\d{3})+(?!\d))/g, ",")
                : ""}
            </div>
          ) : (
            <div className="col-2 small-geo-col">
              {dsct.percentageValue != null && dsct.percentageValue != ""
                ? dsct.percentageValue
                    .toString()
                    .replace(/\B(?=(\d{3})+(?!\d))/g, ",")
                : ""}
            </div>
          )}
          <div className="col-2 small-geo-col">
            {dsct.isPercent != null && dsct.isPercent == "0"
              ? "مقدار ثابت مشوق:"
              : "درصد مشوق:"}
          </div>
          {dsct.isPercent != null && dsct.isPercent == "0" ? (
            <div className="col-2 small-geo-col">
              {dsct.encouragementConstantValue != null &&
              dsct.encouragementConstantValue != ""
                ? dsct.encouragementConstantValue
                    .toString()
                    .replace(/\B(?=(\d{3})+(?!\d))/g, ",")
                : ""}
            </div>
          ) : (
            <div className="col-2 small-geo-col">
              {dsct.encouragementPercentage != null &&
              dsct.encouragementPercentage != ""
                ? dsct.encouragementPercentage
                    .toString()
                    .replace(/\B(?=(\d{3})+(?!\d))/g, ",")
                : ""}
            </div>
          )}
          <div className="col-2 small-geo-col">
            {dsct.isPercent != null && dsct.isPercent == "0"
              ? "سقف مقدار ثابت:"
              : "سقف درصد:"}
          </div>
          {dsct.isPercent != null && dsct.isPercent == "0" ? (
            <div className="col-2 small-geo-col">
              {dsct.ceilConstantValue != null && dsct.ceilConstantValue != ""
                ? dsct.ceilConstantValue
                    .toString()
                    .replace(/\B(?=(\d{3})+(?!\d))/g, ",")
                : ""}
            </div>
          ) : (
            <div className="col-2 small-geo-col">
              {dsct.ceilPercentageValue != null &&
              dsct.ceilPercentageValue != ""
                ? dsct.ceilPercentageValue
                    .toString()
                    .replace(/\B(?=(\d{3})+(?!\d))/g, ",")
                : ""}
            </div>
          )}
          <div className="col-2 small-geo-col">وضعیت:</div>
          <div className="col-2 small-geo-col">
            {dsct.isFinal != null && dsct.isFinal == "1"
              ? "نهایی است "
              : "نهایی نیست"}
          </div>
        </div>
        <div className="row" dir="ltr">
          <div className="col-2">
            <Button clicked={finalizeDiscountCode} btnType="General">
              نهایی کردن
            </Button>
          </div>
        </div>
      </div>
      <Modal
        content={finalizeForm}
        ref={child}
        closePermission={true}
        closeModal={(event) => afterCloseModal(event)}
      />
    </div>
  );
};
export default DiscountCode;
