import React from "react";
import Button from "../UI/Button/Button";
import Modal from "../UI/Modal/Modal";
import "./Banner.css";
import FetchData from "../../shared/fetchData";

const Banner = (props) => {
  const child = React.useRef();
  const finalizeBanner = (event) => {
    child.current.openModal();
  };
  const finalizeBannerCancel = (event) => {
    child.current.closeModal();
  };
  const finalizeBannerSubmit = (event) => {
    var info = {
      banner: {
        id: props.banner.id,
      },
    };
    var raw = JSON.stringify(info);
    var url = "management/api/v1/banners/changeBannerState";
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
  const dsct = props.banner;
  const dsctClass =
    dsct.isActive == "1" ? "active-discount pb-1" : "deactive-discount pb-1";
  const permission = sessionStorage.getItem("permission");
  const finalizeForm = (
    <div>
      <div className="row justify-content-center">
        آیا از تغيير وضعيت مطمئن هستید؟
      </div>
      <div className="row justify-content-center mt-4">
        <div className="col-6 text-center">
          <Button btnType="General" clicked={finalizeBannerCancel}>
            خیر
          </Button>
        </div>
        <div className="col-6 text-center">
          <Button btnType="Success" clicked={finalizeBannerSubmit}>
            بله
          </Button>
        </div>
      </div>
    </div>
  );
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
              clicked={(event) => props.editBanner(event, dsct.id)}
            >
              ویرایش
            </Button>
          </div>
        ) : (
          ""
        )}
        <div className="row">
          <div className="col-2 small-geo-col">شرح بنر :</div>
          <div className="col-2 small-geo-col">{dsct.description}</div>
          <div className="col-2 small-geo-col">کد تخفيف:</div>
          <div className="col-2 small-geo-col">{dsct.discountCode}</div>
          <div className="col-2 small-geo-col">شهر مبدا:</div>
          <div className="col-2 small-geo-col">
            {dsct.originCityDescription}
          </div>
          <div className="col-2 small-geo-col">شهر مقصد:</div>
          <div className="col-2 small-geo-col">
            {dsct.destinationCityDescription}
          </div>
          <div className="col-2 small-geo-col">از تاريخ:</div>
          <div className="col-2 small-geo-col">{dsct.fromDate}</div>
          <div className="col-2 small-geo-col">تا تاريخ:</div>
          <div className="col-2 small-geo-col">{dsct.toDate}</div>
          <div className="col-2 small-geo-col">وضعیت:</div>
          <div className="col-2 small-geo-col">
            {dsct.isActive != null && dsct.isActive == "1"
              ? "فعال است "
              : "فعال نیست"}
          </div>
        </div>
        <div className="row" dir="ltr">
          <div className="col-2">
            <Button clicked={finalizeBanner} btnType="General">
              تغيير وضعيت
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
export default Banner;
