import { useState } from "react";
import fetchData from "../../../shared/fetchData";
import Button from "../../UI/Button/Button";
import Input from "../../UI/Input/Input";
import { updateObject } from "../../../shared/utility";

const ConfirmReturnCash = (props) => {
  const [loading, setLoading] = useState(false);
  const [rerender, setRerender] = useState(false);
  const [settlementType, setSettlementType] = useState("TOTAL");
  const [settledAmount, setSettledAmount] = useState({
    settledAmount: {
      elementType: "input",
      elementConfig: {
        type: "text",
        placeholder: "مبلغ",
        unit: "ریال",
      },
      validation: {
        required: true,
      },
      errorMessage: "فیلد اجباری",
      valid: true,
      value: "",
    },
  });
  const confirmReturnCashSubmit = () => {
    const cr = settledAmount;
    let valid = true;
    if (settlementType === "PARTIAL") {
      for (let key in cr) {
        if (cr[key].value == "" || cr[key].value == null) {
          valid = false;
          cr[key].valid = false;
        }
      }
    }
    if (valid) {
      var raw = JSON.stringify({
        returnCash: {
          id: props.id,
          settlementType: settlementType,
          settledAmount:
            settlementType === "PARTIAL"
              ? settledAmount.settledAmount.value
                  ?.toString()
                  .replace(/[^0-9]/g, "")
              : "",
        },
      });
      var url = "management/api/v1/returncashs/confirmReturnCash";
      fetchData(raw, url)
        .then((response) => response.json())
        .then((result) => {
          setLoading(false);
          if (result.status == "0") {
            props.closeAndReload();
          }
        })
        .catch((error) => setLoading(false));
    } else {
      setSettledAmount(cr);
      setRerender(!rerender);
    }
  };
  const inputChangedHandler = (event, controlName) => {
    const updatedControls = updateObject(settledAmount, {
      [controlName]: updateObject(settledAmount[controlName], {
        value: event.target.value
          .toString()
          .replace(/[^0-9]/g, "")
          .toString()
          .replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      }),
    });
    setSettledAmount(updatedControls);
  };

  const formElementsArray = [];
  for (let key in settledAmount) {
    formElementsArray.push({
      id: key,
      config: settledAmount[key],
    });
  }
  let form = formElementsArray.map((formElement) => {
    let className = "10 small-col-100";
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
    <div>
      <div className="row w-100 ml-0 mr-0">
        <label className="container">
          تسویه کل مبلغ
          <input
            checked={settlementType === "TOTAL"}
            type="radio"
            value="TOTAL"
            id="flexCheckDefault"
            onChange={(event) => {
              const amnt = settledAmount;
              amnt.settledAmount.value = "";
              amnt.settledAmount.valid = true;
              setSettledAmount(amnt);
              setSettlementType("TOTAL");
            }}
          />
          <span className="checkmark"></span>
        </label>
        &ensp;&ensp;&ensp;
      </div>
      <div className="row w-100 ml-0 mr-0">
        <label className="container">
          مشمول پرداخت نمیباشد
          <input
            checked={settlementType === "REJECT"}
            type="radio"
            value="REJECT"
            id="flexCheckDefault"
            onChange={(event) => {
              setSettlementType("REJECT");
              const amnt = settledAmount;
              amnt.settledAmount.value = "";
              amnt.settledAmount.valid = true;
              setSettledAmount(amnt);
            }}
          />
          <span className="checkmark"></span>
        </label>
        &ensp;&ensp;&ensp;
      </div>
      <div className="row w-100 ml-0 mr-0">
        <label className="container">
          تسویه بخشی از مبلغ
          <input
            checked={settlementType === "PARTIAL"}
            type="radio"
            value="PARTIAL"
            id="flexCheckDefault"
            onChange={(event) => setSettlementType("PARTIAL")}
          />
          <span className="checkmark"></span>
        </label>
        &ensp;&ensp;&ensp;
      </div>
      {settlementType == "PARTIAL" ? form : ""}
      <div className="row justify-content-center mt-5">
        <div className="col-6">
          <Button
            btnType="General"
            clicked={() => {
              props.closeModal();
            }}
          >
            خیر
          </Button>
        </div>
        <div className="col-6">
          <Button btnType="Success" clicked={confirmReturnCashSubmit}>
            بله
          </Button>
        </div>
      </div>
    </div>
  );
};

export default ConfirmReturnCash;
