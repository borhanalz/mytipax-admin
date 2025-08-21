import React from "react";
import FetchData from "../../shared/fetchData";
import { checkValidity, updateObject } from "../../shared/utility";
import Button from "../UI/Button/Button";
import ContentForm from "../UI/ContentForm/ContentForm";
import DatePicker from "../UI/DatePicker/DatePicker";
import Input from "../UI/Input/Input";
import Modal from "../UI/Modal/Modal";
import "./FortuneWheelForm.css";
import FortuneWheelItemForm from "./FortuneWheelItemForm";

const FortuneWheelForm = (props) => {
  const [fortuneWheel, setFortuneWheel] = React.useState({
    title: {
      elementType: "input",
      elementConfig: {
        type: "text",
        placeholder: "شرح چرخ گردون",
      },
      validation: {
        required: true,
      },
      errorMessage: "فیلد اجباری",
      valid: true,
      value: "",
    },
  });
  const [loading, setLoading] = React.useState(false);
  const [edit, setEdit] = React.useState(false);
  const [isValid, setIsValid] = React.useState(true);
  const [rerender, setRerender] = React.useState(false);
  const [modalContent, setModalContent] = React.useState("");
  const [startDate, setStartDate] = React.useState("");
  const [expireDate, setExpireDate] = React.useState("");
  const [fortuneWheelItems, setFortuneWheelItems] = React.useState([]);

  const childRef = React.useRef();
  React.useEffect(() => {
    setEdit(props.editFortuneWheel);

    setLoading(false);
    if (props.editFortuneWheel != null && props.editFortuneWheel) {
      const bn = fortuneWheel;
      bn.title.value = props.fortuneWheel.title;
      setFortuneWheel(bn);
      setStartDate(props.fortuneWheel.startDate);
      setExpireDate(props.fortuneWheel.expireDate);
      setFortuneWheelItems(props.fortuneWheel.items);
    }
  }, []);
  const inputChangedHandler = (event, controlName) => {
    const updatedControls = updateObject(fortuneWheel, {
      [controlName]: updateObject(fortuneWheel[controlName], {
        value: event.target.value,
        valid: true,
      }),
    });
    setFortuneWheel(updatedControls);
  };

  const insertFortuneWheel = (event) => {
    let valid = true;
    setIsValid(true);
    if (fortuneWheelItems == null || fortuneWheelItems.length == 0) {
      setIsValid(false);
      valid = false;
      setModalContent("لطفا آیتم های چرخانه را مشخص کنید!");
      childRef.current.openModal();
    }
    const dsct = fortuneWheel;
    for (let key in dsct) {
      if (!checkValidity(dsct[key].value, dsct[key].validation)) {
        valid = false;
        dsct[key].valid = false;
      } else {
        dsct[key].valid = true;
      }
    }
    if (!valid) {
      setFortuneWheel(dsct);
      setIsValid(false);
      setRerender(!rerender);
    } else {
      setLoading(true);
      var info = {
        fortuneWheel: {
          id: edit ? props.fortuneWheel.id : "",
          title: fortuneWheel.title.value,
          startDate: startDate,
          expireDate: expireDate,
          items: fortuneWheelItems,
        },
      };
      var raw = JSON.stringify(info);
      var url = edit
        ? "management/api/v1/fortunewheels/updateFortuneWheel"
        : "management/api/v1/fortunewheels/insertFortuneWheel";
      FetchData(raw, url)
        .then((response) => response.json())
        .then((result) => {
          setLoading(false);
          if (result.status == 0) {
            props.fortuneWheelFormToggle(event, false);
          } else {
            childRef.current.openModal();
            setModalContent(result.message);
          }
        })
        .catch((error) => setLoading(false));
    }
  };
  const afterCloseModal = (event) => {};
  const changeStartDate = (unix, formatted) => {
    setStartDate(formatted);
  };
  const changeExpireDate = (unix, formatted) => {
    setExpireDate(formatted);
  };

  const formElementsArray = [];
  for (let key in fortuneWheel) {
    formElementsArray.push({
      id: key,
      config: fortuneWheel[key],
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
  const deleteItem = (itemIndex) => {
    const newItems = fortuneWheelItems.filter((i) => i.index !== itemIndex);
    setFortuneWheelItems(newItems);
    childRef.current.closeModal();
  };
  const items = [];
  let itemIndex = 1;
  fortuneWheelItems?.map((i) => {
    i.index = itemIndex;
    itemIndex++;
    items.push(i);
  });
  return (
    <div className="row justify-content-center mt-3">
      <div className="discount-form">
        <ContentForm>
          <div className="row pl-4 pr-4">
            {form}
            <DatePicker
              className={
                !isValid && (startDate == null || startDate == "")
                  ? "invalid-date"
                  : ""
              }
              col="6 mt-2"
              search={true}
              value={startDate}
              placeHolder="تاريخ نمايش از"
              change={changeStartDate}
            />
            <DatePicker
              className={
                !isValid && (expireDate == null || expireDate == "")
                  ? "invalid-date"
                  : ""
              }
              col="6 mt-2"
              search={true}
              value={expireDate}
              placeHolder="تاريخ نمايش تا"
              change={changeExpireDate}
            />
          </div>
          <div className="row justify-content-center mt-3">
            <div className="col-10 text-left p-0">
              <Button
                btnType="Success"
                clicked={() => {
                  setModalContent(
                    <FortuneWheelItemForm
                      editFortuneWheelItem={false}
                      addItem={(item) => {
                        const itms = fortuneWheelItems;
                        itms.push(item);
                        setFortuneWheelItems(itms);
                        setRerender(!rerender);
                        childRef.current.closeModal();
                      }}
                    />
                  );
                  childRef.current.openModal();
                }}
              >
                افزودن
              </Button>
            </div>
          </div>
          <div className="row justify-content-center">
            <div className="col-10">
              <div
                className="row pl-4 pr-4 mt-2"
                style={{
                  backgroundColor: "#007752",
                  color: "white",
                  borderRadius: "5px",
                  padding: "5px",
                }}
              >
                <div className="col-3">شرح</div>
                <div className="col-3">رنگ</div>
                <div className="col-3">کد تخفیف</div>
                <div className="col-3 text-center">عملیات</div>
              </div>
              {items?.map((f) => {
                return (
                  <div
                    className="row pl-4 pr-4 mt-2"
                    style={{
                      border: "1px solid gray",
                      borderRadius: "5px",
                      padding: "5px",
                    }}
                  >
                    <div className="col-3">{f.title}</div>
                    <div className="col-3">{f.color}</div>
                    <div className="col-3">{f.discountCode}</div>
                    <div className="col-3">
                      <div className="row" style={{ color: "#007752" }}>
                        <div
                          className="col-6"
                          style={{ cursor: "pointer" }}
                          onClick={() => {
                            setModalContent(
                              <FortuneWheelItemForm
                                editFortuneWheelItem={true}
                                addItem={(item) => {
                                  let index = 1;
                                  fortuneWheelItems.map((it) => {
                                    if (it.index > index) {
                                      index = it.index + 1;
                                    }
                                  });
                                  item.index = index;
                                  const itms = fortuneWheelItems;
                                  itms.push(item);
                                  setFortuneWheelItems(itms);
                                  setRerender(!rerender);
                                  childRef.current.closeModal();
                                }}
                                fortuneWheelItem={
                                  fortuneWheelItems.filter(
                                    (i) => i.index === f.index
                                  )[0]
                                }
                                editItem={(item) => {
                                  const itms = fortuneWheelItems.filter(
                                    (i) => i.index !== item.index
                                  );
                                  let itm = fortuneWheelItems.filter(
                                    (i) => i.index === item.index
                                  );
                                  itm = itm[0];
                                  itm.title = item.title;
                                  itm.discountCode = item.discountCode;
                                  itm.color = item.color;
                                  itms.push(itm);
                                  setFortuneWheelItems(itms);
                                  setRerender(!rerender);
                                  childRef.current.closeModal();
                                }}
                              />
                            );
                            childRef.current.openModal();
                          }}
                        >
                          ویرایش
                        </div>
                        <div
                          className="col-6"
                          style={{ cursor: "pointer" }}
                          onClick={() => {
                            setModalContent(
                              <>
                                <div className="row justify-content-center w-100 ml-0 mr-0">
                                  آیا از حذف مطمئن هستید؟
                                </div>
                                <div className="row justify-content-center w-100 ml-0 mr-0 mt-4">
                                  <div className="col-6 text-center">
                                    <Button
                                      btnType="Success"
                                      clicked={() => deleteItem(f.index)}
                                    >
                                      بله
                                    </Button>
                                  </div>
                                  <div className="col-6 text-center">
                                    <Button
                                      btnType="General"
                                      clicked={() =>
                                        childRef.current.closeModal()
                                      }
                                    >
                                      خیر
                                    </Button>
                                  </div>
                                </div>
                              </>
                            );
                            childRef.current.openModal();
                          }}
                        >
                          حذف
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
          <div className="row pl-4 pr-4 mt-4">
            <div className="col-6 text-center">
              <Button
                btnType="General"
                clicked={(event) => props.fortuneWheelFormToggle(event, false)}
              >
                برگشت
              </Button>
            </div>
            <div className="col-6 text-center">
              <Button btnType="Success" clicked={insertFortuneWheel}>
                ثبت
              </Button>
            </div>
          </div>
        </ContentForm>
      </div>
      <Modal
        content={modalContent}
        ref={childRef}
        closePermission={true}
        closeModal={(event) => afterCloseModal(event)}
      />
    </div>
  );
};

export default FortuneWheelForm;
