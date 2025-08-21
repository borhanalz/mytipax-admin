import { useEffect, useState } from "react";
import { Row } from "reactstrap";
import Button from "../../../components/UI/Button/Button";
import Input from "../../../components/UI/Input/Input";
import Select from "../../../components/UI/Select/Select";
import fetchData from "../../../shared/fetchData";
import { toast } from "react-toastify";
import { checkValidity, updateObject } from "../../../shared/utility";

const DecreaseCredit = (props) => {
  const [decreaseReason, setDecreaseReason] = useState("");
  const [decreaseValid, setDecreaseValid] = useState(true);
  const [decreaseReasons, setDecreaseReasons] = useState([]);
  const [decrease, setDecrease] = useState({
    amount: {
      elementType: "input",
      elementConfig: {
        type: "text",
        placeholder: "مبلغ کاهش اعتبار",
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
    var url = "management/api/v1/accounts/getDecreaseReasons";
    fetchData(raw, url)
      .then((response) => response.json())
      .then((result) => {
        if (result.status == "0") {
          setDecreaseReasons(result.creditChangeTypes);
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
    const updatedControls = updateObject(decrease, {
      [controlName]: updateObject(decrease[controlName], {
        value: value,
        valid: checkValidity(
          event.target.value,
          decrease[controlName].validation
        ),
      }),
    });
    setDecrease(updatedControls);
  };
  const changeDecreaseReason = (selectedOption) => {
    setDecreaseReason(selectedOption);
  };
  const decreaseSubmit = (event) => {
    let rs = { ...decrease };
    let hasError = false;
    for (let key in rs) {
      let element = { ...rs[key] };
      if (!checkValidity(rs[key].value, rs[key].validation)) {
        hasError = true;
        element.valid = false;
        rs[key] = element;
      }
    }
    if (decreaseReason == "") {
      hasError = true;
      setDecreaseValid(false);
    }
    if (hasError) {
      setDecrease(rs);
    } else {
      var info = {
        accountId: props.accountId,
        changeTypeId: decreaseReason.value,
        comment: decrease.comment.value,
        value: decrease.amount.value.toString().replace(/[^0-9]/g, ""),
      };
      var raw = JSON.stringify(info);
      var url = "management/api/v1/accounts/decreaseAccountBalanace";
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

  let decreaseReasonList = [];
  if (decreaseReasons != null && decreaseReasons.length != 0) {
    decreaseReasons.map((b) => {
      decreaseReasonList.push({
        value: b.id,
        label: b.description,
      });
    });
  }
  const formElementsArray = [];
  for (let key in decrease) {
    formElementsArray.push({
      id: key,
      config: decrease[key],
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
      <div className="row justify-content-center">اطلاعات کاهش موجودی</div>
      <div className="row justify-content-center">
        <Row xs={2}>
          <Select
            name="form-field-name"
            value={decreaseReason}
            inModal={true}
            placeholder="علت کاهش اعتبار"
            options={decreaseReasonList}
            onChange={changeDecreaseReason}
            className={decreaseValid ? "" : "invalid-select"}
            col="6 mt-3"
          />
          {form}
        </Row>
        <div className="row justify-content-center">
          <Button btnType="Success" clicked={decreaseSubmit}>
            ثبت
          </Button>
        </div>
      </div>
    </div>
  );
};

export default DecreaseCredit;
