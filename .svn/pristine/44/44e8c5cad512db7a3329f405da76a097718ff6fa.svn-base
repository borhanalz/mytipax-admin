import React from "react";
import Button from "../UI/Button/Button";
import Modal from "../UI/Modal/Modal";
import "./Announcement.css";
import FetchData from "../../shared/fetchData";

const Announcement = (props) => {
  const child = React.useRef();
  const finalizeAnnouncement = (event) => {
    child.current.openModal();
  };
  const finalizeAnnouncementCancel = (event) => {
    child.current.closeModal();
  };
  const finalizeAnnouncementSubmit = (event) => {
    var info = {
      announcement: {
        id: props.announcement.id,
      },
    };
    var raw = JSON.stringify(info);
    var url = "management/api/v1/announcements/changeAnnouncementState";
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
  const dsct = props.announcement;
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
          <Button btnType="General" clicked={finalizeAnnouncementCancel}>
            خیر
          </Button>
        </div>
        <div className="col-6 text-center">
          <Button btnType="Success" clicked={finalizeAnnouncementSubmit}>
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
              clicked={(event) => props.editAnnouncement(event, dsct.id)}
            >
              ویرایش
            </Button>
          </div>
        ) : (
          ""
        )}
        <div className="row">
          <div className="col-2 small-geo-col">موضوع اعلان :</div>
          <div className="col-2 small-geo-col">{dsct.title}</div>
          <div className="col-2 small-geo-col">شرح اعلان:</div>
          <div className="col-6 small-geo-col">{dsct.text}</div>
          <div className="col-2 small-geo-col">تاریخ:</div>
          <div className="col-6 small-geo-col">{dsct.announcementDate}</div>
          <div className="col-2 small-geo-col">وضعیت:</div>
          <div className="col-2 small-geo-col">
            {dsct.isActive != null && dsct.isActive == "1"
              ? "فعال است "
              : "فعال نیست"}
          </div>
        </div>
        <div className="row" dir="ltr">
          <div className="col-2">
            <Button clicked={finalizeAnnouncement} btnType="General">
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
export default Announcement;
