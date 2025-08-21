import React, { useState, useEffect, useRef } from "react";
import FetchData from "../../../shared/fetchData";
import "./Laws.css";
import Button from "../../../components/UI/Button/Button";
import Modal from "../../../components/UI/Modal/Modal";

const Laws = (props) => {
  const [text, setText] = useState("");
  const [changedText, setChangedText] = useState("");
  const childRef = useRef();

  useEffect(() => {
    var info = {};
    var raw = JSON.stringify(info);
    var url = "management/api/v1/contents/getCourierRule";
    FetchData(raw, url)
      .then((response) => response.json())
      .then((result) => {
        setText(result.text);
        setChangedText(result.text);
      })
      .catch((error) => console.log(error));
  }, []);

  const editContent = (event) => {
    childRef.current.openModal();
  };
  const editContentSubmit = (event) => {
    var info = {
      description: changedText,
    };
    var raw = JSON.stringify(info);
    var url = "management/api/v1/contents/updateCourierRule";
    FetchData(raw, url)
      .then((response) => response.json())
      .then((result) => {
        setText(changedText);
        childRef.current.closeModal();
      })
      .catch((error) => console.log(error));
  };
  const afterCloseModal = (event) => {};
  const changeText = (event) => {
    setChangedText(event.target.value);
  };

  const modalContent = (
    <div className="LawModal">
      <div className="row justify-content-center">
        <textarea
          className="Textarea"
          value={changedText}
          onChange={changeText}
        ></textarea>
      </div>
      <div className="row justify-content-center mt-4">
        <Button btnType="Success" clicked={editContentSubmit}>
          ثبت
        </Button>
      </div>
    </div>
  );
  const permission = sessionStorage.getItem("permission");

  return (
    <div className="LawCntnr">
      <div className="row justify-content-center">{text}</div>
      {!!permission && permission.includes("CONTENT_WRITE") ? (
        <div className="row justify-content-center">
          <Button btnType="General" clicked={editContent}>
            ویرایش
          </Button>
        </div>
      ) : (
        ""
      )}
      <Modal
        content={modalContent}
        ref={childRef}
        closePermission={true}
        closeModal={(event) => afterCloseModal(event)}
      />
    </div>
  );
};

export default Laws;
