import { Collapse } from "@mui/material";
import React from "react";
import FetchData from "../../shared/fetchData";
import { updateObject } from "../../shared/utility";
import Button from "../UI/Button/Button";
import ContentForm from "../UI/ContentForm/ContentForm";
import Input from "../UI/Input/Input";
import ParcelTypeForm from "./ParcelTypeForm";
import "./ParcelTypeGroupForm.css";

const ParcelTypeGroupForm = (props) => {
  const [parcelTypeGroup, setParcelTypeGroup] = React.useState({
    description: {
      elementType: "input",
      elementConfig: {
        type: "text",
        placeholder: "شرح گروه بندي",
      },
      validation: {
        isRequired: true,
      },
      errorMessage: "فیلد اجباری",
      valid: true,
      value: "",
    },
  });
  const [loading, setLoading] = React.useState(false);
  const [edit, setEdit] = React.useState(false);
  const [isValid, setIsValid] = React.useState(false);
  const [showParcelTypes, setShowParcelTypes] = React.useState(false);

  React.useEffect(() => {
    setEdit(props.editParcelTypeGroup);
    if (props.editParcelTypeGroup != null && props.parcelTypeGroup) {
      const dsct = parcelTypeGroup;
      dsct.description.value = props.parcelTypeGroup.description;
      setParcelTypeGroup(dsct);
    }
  }, []);
  const inputChangedHandler = (event, controlName) => {
    const updatedControls = updateObject(parcelTypeGroup, {
      [controlName]: updateObject(parcelTypeGroup[controlName], {
        value: event.target.value,
        valid: true,
      }),
    });
    setParcelTypeGroup(updatedControls);
  };
  const showParcelFormToggle = (event, value) => {
    setShowParcelTypes(value);
  };
  const goToParcelForm = (event) => {
    let valid = true;
    setIsValid(true);
    const dsct = parcelTypeGroup;
    for (let key in dsct) {
      if (dsct[key].value == "") {
        dsct[key].valid = false;
        valid = false;
      } else {
        dsct[key].valid = true;
      }
    }
    if (!valid) {
      setParcelTypeGroup(dsct);
      setIsValid(!isValid);
    } else {
      setShowParcelTypes(true);
    }
  };

  const insertParcelTypeGroup = (event, parcelTypes) => {
    let valid = true;
    setIsValid(true);
    const dsct = parcelTypeGroup;
    for (let key in dsct) {
      if (dsct[key].value == "") {
        valid = false;
        dsct[key].valid = false;
      } else {
        dsct[key].valid = true;
      }
    }
    if (!valid) {
      setParcelTypeGroup(dsct);
      setIsValid(false);
    } else {
      setLoading(true);
      var info = {
        parcelTypeGroup: {
          id: edit ? props.parcelTypeGroup.id : "",
          description: dsct.description.value,
          parcelTypes: parcelTypes,
        },
      };
      var raw = JSON.stringify(info);
      var url = edit
        ? "management/api/v1/parceltypegroups/updateParcelTypeGroup"
        : "management/api/v1/parceltypegroups/insertParcelTypeGroup";
      FetchData(raw, url)
        .then((response) => response.json())
        .then((result) => {
          setLoading(false);
          if (result.status == 0) {
            props.parcelTypeGroupFormToggle(event, false);
          } else {
          }
        })
        .catch((error) => setLoading(false));
    }
  };
  const formElementsArray = [];
  for (let key in parcelTypeGroup) {
    formElementsArray.push({
      id: key,
      config: parcelTypeGroup[key],
    });
  }
  let form = formElementsArray.map((formElement) => {
    let className = "6 mt-5";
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
          <Collapse in={!showParcelTypes}>
            <div className="row justify-content-center pl-4 pr-4">{form}</div>
            <div className="row pl-4 pr-4 mt-5">
              <div className="col-6 text-center">
                <Button
                  btnType="General"
                  clicked={(event) =>
                    props.parcelTypeGroupFormToggle(event, false)
                  }
                >
                  برگشت
                </Button>
              </div>
              <div className="col-6 text-center">
                <Button btnType="Success" clicked={goToParcelForm}>
                  ثبت
                </Button>
              </div>
            </div>
          </Collapse>
          <Collapse in={showParcelTypes}>
            <ParcelTypeForm
              editParcelTypeGroup={props.editParcelTypeGroup}
              parcelTypeGroup={props.parcelTypeGroup}
              insertParcelTypeGroup={insertParcelTypeGroup}
              showParcelFormToggle={showParcelFormToggle}
            />
          </Collapse>
        </ContentForm>
      </div>
    </div>
  );
};

export default ParcelTypeGroupForm;
