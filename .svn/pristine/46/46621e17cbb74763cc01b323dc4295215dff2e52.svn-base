import React from "react";
import Button from "../UI/Button/Button";
import Modal from "../UI/Modal/Modal";
import "./CityGroup.css";
import FetchData from "../../shared/fetchData";

const CityGroupForm = (props) => {
  const child = React.useRef();
  const finalizeCityGroup = (event) => {
    child.current.openModal();
  };
  const finalizeCityGroupCancel = (event) => {
    child.current.closeModal();
  };
  const changeCityGroupState = (event) => {
    var info = {
      cityGroup: {
        id: props.cityGroup.id,
      },
    };
    var raw = JSON.stringify(info);
    var url = "management/api/v1/citygroups/changeCityGroupState";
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
  const dsct = props.cityGroup;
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
          <Button btnType="General" clicked={finalizeCityGroupCancel}>
            خیر
          </Button>
        </div>
        <div className="col-6 text-center">
          <Button btnType="Success" clicked={changeCityGroupState}>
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
          <div className="row pl-4" dir="ltr" style={{ height: "0px" }}>
            <Button
              btnType="Edit"
              clicked={(event) => props.editCityGroup(event, dsct.id)}
            >
              ویرایش
            </Button>
            <Button
              btnType="View"
              clicked={(event) => props.showCityGroup(event, dsct.id)}
            >
              مشاهده
            </Button>
          </div>
        ) : (
          ""
        )}

        <div className="row">
          <div className="col-2 small-geo-col">شرح:</div>
          <div className="col-2 small-geo-col">{dsct.description}</div>
          <div className="col-2 small-geo-col">وضعیت:</div>
          <div className="col-2 small-geo-col">
            {dsct.isActive != null && dsct.isActive == "1"
              ? "فعال است "
              : "فعال نیست"}
          </div>
          <div className="row w-100" dir="ltr">
            <div className="col-2">
              <Button clicked={finalizeCityGroup} btnType="General">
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
    </div>
  );
};
export default CityGroupForm;
