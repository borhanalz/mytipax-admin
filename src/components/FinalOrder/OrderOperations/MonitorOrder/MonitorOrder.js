import React from "react";
import FetchData from "../../../../shared/fetchData";
import Input from "../../../UI/Input/Input";
import Select from "../../../UI/Select/Select";
import Button from "../../../UI/Button/Button";
import { updateObject, checkValidity } from "../../../../shared/utility";
import moment from "moment-jalaali";

const MonitorOrder = (props) => {
  const [monitorReasons, setMonitorReasons] = React.useState([]);
  const [monitorReason, setMonitorReason] = React.useState("");
  const [invalidSelect, setInvalidSelect] = React.useState(false);
  const [monitor, setMonitor] = React.useState({
    reason: {
      elementConfig: {
        type: "textarea",
        placeholder: "علت پایش",
      },
      value: "",
      valid: true,
      validation: {
        required: true,
      },
    },
  });

  React.useEffect(() => {
    var info = {};
    var raw = JSON.stringify(info);
    var url = "management/api/v1/orderstates/getMonitorReasons";
    FetchData(raw, url)
      .then((response) => response.json())
      .then((result) => {
        if (result.status == 0) {
          setMonitorReasons(result.monitorReasons);
        }
      })
      .catch((error) => console.log(error));
  }, []);

  const inputChangeHandler = (event, controlName) => {
    const updatedControls = updateObject(monitor, {
      [controlName]: updateObject(monitor[controlName], {
        valid: checkValidity(
          event.target.value,
          monitor[controlName].validation
        ),
        value: event.target.value,
        errorMessage:
          monitor[controlName].elementConfig.placeholder + " صحیح نیست",
      }),
    });
    setMonitor(updatedControls);
  };

  const monitorCourierSubmit = (event) => {
    let valid = true;
    if (monitorReason == null || monitorReason == "") {
      valid = false;
      setInvalidSelect(true);
    }
    if (valid) {
      var today = new Date();
      var time =
        today.getHours() + ":" + today.getMinutes() + ":" + today.getSeconds();
      var info = {
        orderNumber: props.orderNumber,
        monitorReason:
          monitorReason != null && monitorReason != ""
            ? monitorReason.value
            : "",
        description: monitor.reason.value,
        date: moment(new Date()).format("jYYYY/jMM/jDD"),
        time: time,
      };
      var raw = JSON.stringify(info);
      var url = "management/api/v1/orderstates/monitorOrder";
      FetchData(raw, url)
        .then((response) => response.json())
        .then((result) => {
          if (result.status == 0) {
            props.closeAllModal(event, "monitor");
          }
        })
        .catch((error) => console.log(error));
    }
  };

  const monitorReasonChange = (selectedOption) => {
    setMonitorReason(selectedOption);
  };

  const formElementsArray = [];
  for (let key in monitor) {
    formElementsArray.push({
      id: key,
      config: monitor[key],
    });
  }
  let reasons = [];
  if (monitorReasons != null && monitorReasons.length != 0) {
    let reasonList = [...monitorReasons];
    reasonList.map((b) => {
      reasons.push({
        value: b.id,
        label: b.description,
      });
    });
  }
  return (
    <div className="mt-2">
      <div className="row justify-content-center">
        <Select
          name="form-field-name"
          value={monitorReason}
          inModal={true}
          placeholder="علت پایش"
          options={reasons}
          onChange={monitorReasonChange}
          col="12"
          className={
            invalidSelect && (monitorReason == null || monitorReason == "")
              ? "invalid-select"
              : ""
          }
        />
        {formElementsArray.map((formElement) => {
          return (
            <Input
              key={formElement.id}
              elementType={formElement.config.elementType}
              elementConfig={formElement.config.elementConfig}
              value={formElement.config.value}
              invalid={!formElement.config.valid}
              shouldValidate={formElement.config.validation}
              placeholder={formElement.config.placeholder}
              className="Input"
              errorMessage={formElement.config.errorMessage}
              col="12"
              changed={(event) => inputChangeHandler(event, formElement.id)}
            />
          );
        })}
      </div>
      <div className="row justify-content-center mt-3">
        <Button btnType="Success" clicked={monitorCourierSubmit}>
          ثبت
        </Button>
      </div>
    </div>
  );
};

export default MonitorOrder;
