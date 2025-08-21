import React from "react";
import FetchData from "../../shared/fetchData";
import { checkValidity, updateObject } from "../../shared/utility";
import Button from "../UI/Button/Button";
import ContentForm from "../UI/ContentForm/ContentForm";
import DatePicker from "../UI/DatePicker/DatePicker";
import Input from "../UI/Input/Input";
import Modal from "../UI/Modal/Modal";
import "./CashBackForm.css";

const CashBackForm = (props) => {
  const [cashBack, setCashBack] = React.useState({
    description: {
      elementType: "input",
      elementConfig: {
        type: "text",
        placeholder: "شرح بازگشت پول (کش بک)",
      },
      validation: {
        required: true,
      },
      errorMessage: "فیلد اجباری",
      valid: true,
      value: "",
    },
    cashBackPercent: {
      elementType: "input",
      elementConfig: {
        type: "text",
        placeholder: "درصد بازگشت پول (کش بک)",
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
  const [rerender, setRerender] = React.useState(false);
  const [isValid, setIsValid] = React.useState(true);
  const [errorContent, setErrorContent] = React.useState("");
  const [fromDate, setFromDate] = React.useState("");
  const [toDate, setToDate] = React.useState("");

  const childRef = React.useRef();
  React.useEffect(() => {
    setEdit(props.editCashBack);
    setLoading(false);
    if (props.editCashBack != null && props.editCashBack) {
      const bn = cashBack;
      bn.cashBackPercent.value = props.cashBack.cashBackPercent;
      bn.description.value = props.cashBack.description;
      setCashBack(bn);
      setFromDate(props.cashBack.fromDate);
      setToDate(props.cashBack.toDate);
    }
  }, []);
  const inputChangedHandler = (event, controlName) => {
    const updatedControls = updateObject(cashBack, {
      [controlName]: updateObject(cashBack[controlName], {
        value: event.target.value,
        valid: true,
      }),
    });
    setCashBack(updatedControls);
  };

  const insertCashBack = (event) => {
    let valid = true;
    const dsct = cashBack;
    for (let key in dsct) {
      if (!checkValidity(dsct[key].value, dsct[key].validation)) {
        valid = false;
        dsct[key].valid = false;
      } else {
        dsct[key].valid = true;
      }
    }
    if (!valid) {
      setIsValid(false);
      setCashBack(dsct);
      setRerender(!rerender);
    } else {
      setLoading(true);
      var info = {
        cashBack: {
          id: edit ? props.cashBack.id : "",
          description: cashBack.description.value,
          cashBackPercent: cashBack.cashBackPercent.value,
          fromDate: fromDate,
          toDate: toDate,
        },
      };
      var raw = JSON.stringify(info);
      var url = edit
        ? "management/api/v1/cashbacks/updateCashBack"
        : "management/api/v1/cashbacks/insertCashBack";
      FetchData(raw, url)
        .then((response) => response.json())
        .then((result) => {
          setLoading(false);
          if (result.status == 0) {
            props.cashBackFormToggle(event, false);
          } else {
            childRef.current.openModal();
            setErrorContent(result.message);
          }
        })
        .catch((error) => setLoading(false));
    }
  };
  const afterCloseModal = (event) => {};

  const changeFromDate = (unix, formatted) => {
    setFromDate(formatted);
  };
  const changeToDate = (unix, formatted) => {
    setToDate(formatted);
  };

  const formElementsArray = [];
  for (let key in cashBack) {
    formElementsArray.push({
      id: key,
      config: cashBack[key],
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
                !isValid && (fromDate == null || fromDate == "")
                  ? "invalid-date"
                  : ""
              }
              col="6 mt-2"
              search={true}
              value={fromDate}
              placeHolder="تاريخ نمايش از"
              change={changeFromDate}
            />
            <DatePicker
              className={
                !isValid && (toDate == null || toDate == "")
                  ? "invalid-date"
                  : ""
              }
              col="6 mt-2"
              search={true}
              value={toDate}
              placeHolder="تاريخ نمايش تا"
              change={changeToDate}
            />
          </div>
          <div className="row pl-4 pr-4 mt-4">
            <div className="col-6 text-center">
              <Button
                btnType="General"
                clicked={(event) => props.cashBackFormToggle(event, false)}
              >
                برگشت
              </Button>
            </div>
            <div className="col-6 text-center">
              <Button btnType="Success" clicked={insertCashBack}>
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

export default CashBackForm;
