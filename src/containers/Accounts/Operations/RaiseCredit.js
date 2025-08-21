import { useEffect, useState } from "react";
import { Row } from "reactstrap";
import Button from "../../../components/UI/Button/Button";
import Input from "../../../components/UI/Input/Input";
import Select from "../../../components/UI/Select/Select";
import fetchData from "../../../shared/fetchData";
import { toast } from "react-toastify";
import { checkValidity, updateObject } from "../../../shared/utility";

const RaiseCredit = (props) => {
  const [raiseReason, setRaiseReason] = useState("");
  const [raiseValid, setRaiseValid] = useState(true);
  const [raiseReasons, setRaiseReasons] = useState([]);
  const [raise, setRaise] = useState({
    amount: {
      elementType: "input",
      elementConfig: {
        type: "text",
        placeholder: "مبلغ افزایش اعتبار",
        unit: "ریال",
      },
      validation: {
        required: true,
      },
      errorMessage: "فیلد اجباری",
      valid: true,
      value: "",
    },
    comment: {
      elementType: "input",
      elementConfig: {
        type: "textarea",
        placeholder: "توضیحات",
      },
      validation: {},
      errorMessage: "",
      valid: true,
      value: "",
    },
  });

  useEffect(() => {
    var info = {};
    var raw = JSON.stringify(info);
    var url = "management/api/v1/accounts/getIncreaseReasons";
    fetchData(raw, url)
      .then((response) => response.json())
      .then((result) => {
        if (result.status == "0") {
          setRaiseReasons(result.creditChangeTypes);
        }
      })
      .catch((error) => console.log(error));
  }, []);
  const inputChangedHandler = (event, controlName) => {
    let val =
      controlName == "amount"
        ? event.target.value.toString().replace(/[^0-9]/g, "")
        : event.target.value;
    let value =
      controlName == "amount"
        ? val.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",")
        : val;
    const updatedControls = updateObject(raise, {
      [controlName]: updateObject(raise[controlName], {
        value: value,
        valid: checkValidity(event.target.value, raise[controlName].validation),
      }),
    });
    setRaise(updatedControls);
  };
  const changeRaiseReason = (selectedOption) => {
    setRaiseReason(selectedOption);
  };
  const raiseSubmit = (event) => {
    let rs = { ...raise };
    let hasError = false;
    for (let key in rs) {
      let element = { ...rs[key] };
      if (!checkValidity(rs[key].value, rs[key].validation)) {
        hasError = true;
        element.valid = false;
        rs[key] = element;
      }
    }
    if (raiseReason == "") {
      hasError = true;
      setRaiseValid(false);
    }
    if (hasError) {
      setRaise(rs);
    } else {
      var info = {
        accountId: props.accountId,
        changeTypeId: raiseReason.value,
        comment: raise.comment.value,
        value: raise.amount.value.toString().replace(/[^0-9]/g, ""),
      };
      var raw = JSON.stringify(info);
      var url = "management/api/v1/accounts/increaseAccountBalanace";
      fetchData(raw, url)
        .then((response) => response.json())
        .then((result) => {
          if (result.status == "0") {
            props.reloadGrid();
          } else {
            toast.error(result.persianMessage);
          }
        })
        .catch((error) => console.log(error));
    }
  };

  let raiseReasonList = [];
  if (raiseReasons != null && raiseReasons.length != 0) {
    raiseReasons.map((b) => {
      raiseReasonList.push({
        value: b.id,
        label: b.description,
      });
    });
  }
  const formElementsArray = [];
  for (let key in raise) {
    formElementsArray.push({
      id: key,
      config: raise[key],
    });
  }
  let form = formElementsArray.map((formElement) => {
    let className = "6 mt-3";
    if (formElement.id == "comment") {
      className = "12 mt-3";
    }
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
    <div className="AccountModal">
      <div className="row justify-content-center">اطلاعات افزایش موجودی</div>
      <div className="row justify-content-center">
        <Row xs={2}>
          <Select
            name="form-field-name"
            value={raiseReason}
            inModal={true}
            placeholder="علت افزایش اعتبار"
            options={raiseReasonList}
            onChange={changeRaiseReason}
            className={raiseValid ? "" : "invalid-select"}
            col="6 mt-3"
          />
          {form}
        </Row>
        <div className="row justify-content-center">
          <Button btnType="Success" clicked={raiseSubmit}>
            ثبت
          </Button>
        </div>
      </div>
    </div>
  );
};

export default RaiseCredit;
