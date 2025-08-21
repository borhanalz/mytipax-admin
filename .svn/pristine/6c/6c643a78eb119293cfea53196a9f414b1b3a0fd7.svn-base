import React from "react";
import Input from "../UI/Input/Input";
import Modal from "../UI/Modal/Modal";
import Button from "../UI/Button/Button";
import ContentForm from "../UI/ContentForm/ContentForm";
import DatePicker from "../UI/DatePicker/DatePicker";
import { updateObject, checkValidity } from "../../shared/utility";
import FetchData from "../../shared/fetchData";
import "./CityGroupForm.css";
import CityForm from "./CityForm";
import { Collapse } from "@mui/material";

const CityGroupClass = (props) => {
  const [cityGroup, setCityGroup] = React.useState({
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
  const [showCityGroups, setShowCityGroups] = React.useState(false);

  React.useEffect(() => {
    setEdit(props.editCityGroup);
    if (props.editCityGroup != null && props.cityGroup) {
      const dsct = cityGroup;
      dsct.description.value = props.cityGroup.description;
      setCityGroup(dsct);
    }
  }, []);
  const inputChangedHandler = (event, controlName) => {
    const updatedControls = updateObject(cityGroup, {
      [controlName]: updateObject(cityGroup[controlName], {
        value: event.target.value,
        valid: true,
      }),
    });
    setCityGroup(updatedControls);
  };
  const showParcelFormToggle = (event, value) => {
    setShowCityGroups(value);
  };
  const goToParcelForm = (event) => {
    let valid = true;
    setIsValid(true);
    const dsct = cityGroup;
    for (let key in dsct) {
      if (dsct[key].value == "") {
        dsct[key].valid = false;
        valid = false;
      } else {
        dsct[key].valid = true;
      }
    }
    if (!valid) {
      setCityGroup(dsct);
      setIsValid(!isValid);
    } else {
      setShowCityGroups(true);
    }
  };

  const insertCityGroup = (event, cityGroups) => {
    let valid = true;
    setIsValid(true);
    const dsct = cityGroup;
    for (let key in dsct) {
      if (dsct[key].value == "") {
        valid = false;
        dsct[key].valid = false;
      } else {
        dsct[key].valid = true;
      }
    }
    if (!valid) {
      setCityGroup(dsct);
      setIsValid(false);
    } else {
      setLoading(true);
      var info = {
        cityGroup: {
          id: edit ? props.cityGroup.id : "",
          description: dsct.description.value,
          geoNames: cityGroups,
        },
      };
      var raw = JSON.stringify(info);
      var url = edit
        ? "management/api/v1/citygroups/updateCityGroup"
        : "management/api/v1/citygroups/insertCityGroup";
      FetchData(raw, url)
        .then((response) => response.json())
        .then((result) => {
          setLoading(false);
          if (result.status == 0) {
            props.cityGroupFormToggle(event, false);
          } else {
          }
        })
        .catch((error) => setLoading(false));
    }
  };
  const formElementsArray = [];
  for (let key in cityGroup) {
    formElementsArray.push({
      id: key,
      config: cityGroup[key],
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
          <Collapse in={!showCityGroups}>
            <div className="row justify-content-center pl-4 pr-4">{form}</div>
            <div className="row pl-4 pr-4 mt-5">
              <div className="col-6 text-center">
                <Button
                  btnType="General"
                  clicked={(event) => props.cityGroupFormToggle(event, false)}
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
          <Collapse in={showCityGroups}>
            <CityForm
              editCityGroup={props.editCityGroup}
              cityGroup={props.cityGroup}
              insertCityGroup={insertCityGroup}
              showParcelFormToggle={showParcelFormToggle}
            />
          </Collapse>
        </ContentForm>
      </div>
    </div>
  );
};

export default CityGroupClass;
