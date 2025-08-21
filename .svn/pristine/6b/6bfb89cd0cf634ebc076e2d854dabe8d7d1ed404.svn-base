import { updateObject, checkValidity } from "../../../shared/utility";
import Input from "../../UI/Input/Input";
import Button from "../../UI/Button/Button";
import { useState } from "react";
import fetchData from "../../../shared/fetchData";

const TicketResponse = (props) => {
  const [ticketResponse, setTicketResponse] = useState({
    description: {
      elementType: "input",
      elementConfig: {
        type: "textarea",
        placeholder: "لطفا متن خود را وارد کنید",
      },
      validation: {
        required: true,
      },
      errorMessage: "فیلد اجباری",
      valid: true,
      value: "",
    },
  });
  const [loading, setLoading] = useState(false);
  const [rerender, setRerender] = useState(false);

  const inputChangedHandler = (event, controlName) => {
    const updatedControls = updateObject(ticketResponse, {
      [controlName]: updateObject(ticketResponse[controlName], {
        value: event.target.value,
        valid: true,
      }),
    });
    setTicketResponse(updatedControls);
  };

  const insertTicketResponse = () => {
    let valid = true;
    const dsct = ticketResponse;
    for (let key in dsct) {
      if (!checkValidity(dsct[key].value, dsct[key].validation)) {
        valid = false;
        dsct[key].valid = false;
      } else {
        dsct[key].valid = true;
      }
    }
    if (!valid) {
      setTicketResponse(dsct);
      setRerender(!rerender);
    } else {
      setLoading(true);
      var info = {
        ticketResponse: {
          ticketId: props.ticketId,
          description: ticketResponse.description.value,
        },
      };
      var raw = JSON.stringify(info);
      var url = "management/api/v1/tickets/insertTicketResponse";
      fetchData(raw, url)
        .then((response) => response.json())
        .then((result) => {
          setLoading(false);
          if (result.status == 0) {
            props.reloadGrid();
          } else {
            props.closeModal();
          }
        })
        .catch((error) => setLoading(false));
    }
  };
  const formElementsArray = [];
  for (let key in ticketResponse) {
    formElementsArray.push({
      id: key,
      config: ticketResponse[key],
    });
  }
  let form = formElementsArray.map((formElement) => {
    let className = "12 mt-3";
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
      <div className="row justify-content-center w-100 ml-0 mr-0 pl-4 pr-4">
        {form}
      </div>
      <div className="row justify-content-center w-100 ml-0 mr-0 pl-4 pr-4 mt-4">
        <div className="col-6 text-center">
          <Button
            btnType="General"
            clicked={(event) => props.ticketResponseFormToggle(event, false)}
          >
            برگشت
          </Button>
        </div>
        <div className="col-6 text-center">
          <Button btnType="Success" clicked={insertTicketResponse}>
            ثبت
          </Button>
        </div>
      </div>
    </div>
  );
};

export default TicketResponse;
