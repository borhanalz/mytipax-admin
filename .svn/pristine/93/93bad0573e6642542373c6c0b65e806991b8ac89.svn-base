import { Step, Stepper } from "@cimpress/react-components";
import React from "react";
import { useHistory } from "react-router-dom";
import "./Stepper.css";

const StepperDemo = (props) => {
  let history = useHistory();
  React.useEffect(() => {
    setActiveStep(props.step);
  }, [history.location.pathname, props.step]);

  const [activeStep, setActiveStep] = React.useState(props.step);
  const [verticalActiveStep, setVerticalActiveStep] = React.useState("1");

  const setStep = (index) => {
    if (index < activeStep) {
      setActiveStep(index);
      props.stepBack(index);
    }
  };

  const goToReceiver = (index) => {
    setActiveStep(index);
  };

  const setVerticalStep = (index) => {
    setVerticalActiveStep(index);
  };
  const checkmarkIcon = "✓";
  return (
    <div className="row justify-content-center mt-4 stepper-cntnr">
      <Stepper className="Stepper" activeStep={activeStep}>
        <Step
          id="first"
          className={[
            activeStep >= 0 ? "ParcelsPass" : "Parcels",
            activeStep > 0 ? "passLine" : "",
          ].join(" ")}
          onClick={setStep}
        >
          <div>جزئیات مرسوله</div>
        </Step>
        <Step
          className={[
            activeStep >= 1 ? "ServicesPass" : "Services",
            activeStep > 1 ? "passLine" : "",
          ].join(" ")}
          onClick={setStep}
        >
          <div>سرویس ها</div>
        </Step>
        <Step
          className={[
            activeStep >= 2 ? "SenderPass" : "Sender",
            activeStep > 2 ? "passLine" : "",
          ].join(" ")}
          onClick={setStep}
        >
          <div>اطلاعات مبدا</div>
        </Step>
        <Step
          className={[
            activeStep >= 3 ? "ReceiverPass" : "Receiver",
            activeStep > 3 ? "passLine" : "",
          ].join(" ")}
          onClick={setStep}
        >
          <div>اطلاعات مقصد</div>
        </Step>
        <Step
          className={[
            activeStep >= 4 ? "ConfirmPass" : "Confirm",
            activeStep > 4 ? "passLine" : "",
          ].join(" ")}
          onClick={setStep}
        >
          <div>تایید نهایی</div>
        </Step>
      </Stepper>
    </div>
  );
};
export default StepperDemo;
