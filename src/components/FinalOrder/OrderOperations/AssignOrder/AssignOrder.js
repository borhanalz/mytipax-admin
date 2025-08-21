import React from "react";
import FetchData from "../../../../shared/fetchData";
import Input from "../../../UI/Input/Input";
import Button from "../../../UI/Button/Button";
import { updateObject, checkValidity } from "../../../../shared/utility";
import { toast } from "react-toastify";

const AssignOrder = (props) => {
  const [courier, setCourier] = React.useState({
    courierId: {
      elementConfig: {
        type: "text",
        placeholder: "شناسه تیپاکسیار",
      },
      value: "",
      valid: true,
      validation: {
        justNumber: true,
        required: true,
      },
    },
    courierName: {
      elementConfig: {
        type: "text",
        placeholder: "نام تیپاکسیار",
      },
      value: "",
      valid: true,
      validation: {
        required: true,
      },
    },
    courierLastName: {
      elementConfig: {
        type: "text",
        placeholder: "نام خانوادگی تیپاکسیار",
      },
      value: "",
      valid: true,
      validation: {
        required: true,
      },
    },
  });

  const inputChangeHandler = (event, controlName) => {
    const updatedControls = updateObject(courier, {
      [controlName]: updateObject(courier[controlName], {
        valid: checkValidity(
          event.target.value,
          courier[controlName].validation
        ),
        value: event.target.value,
        errorMessage:
          courier[controlName].elementConfig.placeholder + " صحیح نیست",
      }),
    });
    setCourier(updatedControls);
  };

  const assignCourierSubmit = (event) => {
    var info = {
      orderNumber: props.orderNumber,
      courierId: courier.courierId.value,
      courierName: courier.courierName.value,
      courierLastname: courier.courierLastName.value,
    };
    var raw = JSON.stringify(info);
    var url = "management/api/v1/orderstates/assignCourier";
    FetchData(raw, url)
      .then((response) => response.json())
      .then((result) => {
        if (result.status == 0) {
          props.closeAllModal(event, "assign");
        } else {
          toast.error(result.persianMessage);
        }
      })
      .catch((error) => console.log(error));
  };

  const formElementsArray = [];
  for (let key in courier) {
    formElementsArray.push({
      id: key,
      config: courier[key],
    });
  }
  return (
    <div className="mt-2">
      <div className="row justify-content-center">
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
              col="4"
              changed={(event) => inputChangeHandler(event, formElement.id)}
            />
          );
        })}
      </div>
      <div className="row justify-content-center">
        <Button btnType="Success" clicked={assignCourierSubmit}>
          ثبت
        </Button>
      </div>
    </div>
  );
};

export default AssignOrder;
