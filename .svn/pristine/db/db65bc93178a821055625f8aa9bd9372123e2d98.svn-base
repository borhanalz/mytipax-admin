import React from "react";
import FetchData from "../../shared/fetchData";
import { checkValidity, updateObject } from "../../shared/utility";
import Button from "../UI/Button/Button";
import ContentForm from "../UI/ContentForm/ContentForm";
import DatePicker from "../UI/DatePicker/DatePicker";
import Input from "../UI/Input/Input";
import Modal from "../UI/Modal/Modal";
import "./AnnouncementForm.css";

const AnnouncementForm = (props) => {
  const [announcement, setAnnouncement] = React.useState({
    title: {
      elementType: "input",
      elementConfig: {
        type: "text",
        placeholder: "موضوع",
      },
      validation: {
        required: true,
      },
      errorMessage: "فیلد اجباری",
      valid: true,
      value: "",
    },
    text: {
      elementType: "input",
      elementConfig: {
        type: "text",
        placeholder: "شرح",
      },
      validation: {},
      errorMessage: "فیلد اجباری",
      valid: true,
      value: "",
    },
  });
  const [loading, setLoading] = React.useState(false);
  const [edit, setEdit] = React.useState(false);
  const [isValid, setIsValid] = React.useState(true);
  const [rerender, setRerender] = React.useState(false);
  const [errorContent, setErrorContent] = React.useState("");
  const [announcementDate, setAnnouncementDate] = React.useState("");

  const childRef = React.useRef();
  React.useEffect(() => {
    setEdit(props.editAnnouncement);
    setLoading(false);
    if (props.editAnnouncement != null && props.editAnnouncement) {
      const bn = announcement;
      bn.text.value = props.announcement.text;
      bn.title.value = props.announcement.title;
      setAnnouncement(bn);
      setAnnouncementDate(props.announcement.announcementDateForInsert);
    }
  }, []);
  const inputChangedHandler = (event, controlName) => {
    const updatedControls = updateObject(announcement, {
      [controlName]: updateObject(announcement[controlName], {
        value: event.target.value,
        valid: true,
      }),
    });
    setAnnouncement(updatedControls);
  };

  const insertAnnouncement = (event) => {
    let valid = true;
    setIsValid(true);
    const dsct = announcement;
    for (let key in dsct) {
      if (!checkValidity(dsct[key].value, dsct[key].validation)) {
        valid = false;
        dsct[key].valid = false;
      } else {
        dsct[key].valid = true;
      }
    }
    if (!valid) {
      setAnnouncement(dsct);
      setIsValid(false);
      setRerender(!rerender);
    } else {
      setLoading(true);
      var info = {
        announcement: {
          id: edit ? props.announcement.id : "",
          title: announcement.title.value,
          text: announcement.text.value,
          announcementDate: announcementDate,
        },
      };
      var raw = JSON.stringify(info);
      var url = edit
        ? "management/api/v1/announcements/updateAnnouncement"
        : "management/api/v1/announcements/insertAnnouncement";
      FetchData(raw, url)
        .then((response) => response.json())
        .then((result) => {
          setLoading(false);
          if (result.status == 0) {
            props.announcementFormToggle(event, false);
          } else {
            childRef.current.openModal();
            setErrorContent(result.message);
          }
        })
        .catch((error) => setLoading(false));
    }
  };
  const afterCloseModal = (event) => {};

  const changeAnnouncementDate = (unix, formatted) => {
    setAnnouncementDate(formatted);
  };

  const formElementsArray = [];
  for (let key in announcement) {
    formElementsArray.push({
      id: key,
      config: announcement[key],
    });
  }
  let form = formElementsArray.map((formElement) => {
    let className = "6 mt-3";
    return (
      <Input
        key={formElement.id}
        elementType={formElement.config.elementType}
        elementConfig={formElement.config.elementConfig}
        value={formElement.config.value}
        invalid={!formElement.config.valid}
        shouldValidate={formElement.config.validation}
        placeholder={formElement.config.placeholder}
        errorMessage={formElement.config.errorMessage}
        col={className}
        changed={(event) => inputChangedHandler(event, formElement.id)}
      />
    );
  });
  return (
    <div className="row justify-content-center mt-3">
      <div className="discount-form">
        <ContentForm>
          <div className="row pl-4 pr-4">
            {form}
            <DatePicker
              className={
                !isValid && (announcementDate == null || announcementDate == "")
                  ? "invalid-date"
                  : ""
              }
              col="6 mt-2"
              search={true}
              value={announcementDate}
              placeHolder="تاريخ"
              change={changeAnnouncementDate}
            />
          </div>
          <div className="row pl-4 pr-4 mt-4">
            <div className="col-6 text-center">
              <Button
                btnType="General"
                clicked={(event) => props.announcementFormToggle(event, false)}
              >
                برگشت
              </Button>
            </div>
            <div className="col-6 text-center">
              <Button btnType="Success" clicked={insertAnnouncement}>
                ثبت
              </Button>
            </div>
          </div>
        </ContentForm>
      </div>
      <Modal
        content={errorContent}
        ref={childRef}
        closePermission={true}
        closeModal={(event) => afterCloseModal(event)}
      />
    </div>
  );
};

export default AnnouncementForm;
