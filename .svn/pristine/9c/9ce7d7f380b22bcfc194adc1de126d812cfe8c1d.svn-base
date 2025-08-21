import React, { useEffect, useRef } from "react";
import { updateObject, checkValidity } from "../../shared/utility";
import ContentForm from "../UI/ContentForm/ContentForm";
import Input from "../UI/Input/Input";
import Button from "../UI/Button/Button";
import LocalModal from "../UI/Modal/Modal";
import fetchData from "../../shared/fetchData";

const ParcelTypeForm = (props) => {
  const [envelopSupport, setEnvelopSupport] = React.useState(false);
  const [packageSupport, setPackageSupport] = React.useState(false);
  const [edit, setEdit] = React.useState(false);
  const [rerender, setRerender] = React.useState(false);
  const [parcelType, setParcelType] = React.useState({
    description: {
      elementType: "input",
      elementConfig: {
        type: "text",
        placeholder: "شرح نوع کالا",
      },
      validation: {
        required: true,
      },
      errorMessage: "فیلد اجباری",
      valid: true,
      value: "",
    },
    maxLength: {
      elementType: "input",
      elementConfig: {
        type: "text",
        placeholder: "حداکثر طول مرسوله",
        unit: "متر",
      },
      validation: {
        required: true,
      },
      errorMessage: "فیلد اجباری",
      valid: true,
      value: "",
    },
    maxWidth: {
      elementType: "input",
      elementConfig: {
        type: "text",
        placeholder: "حداکثر عرض مرسوله",
        unit: "متر",
      },
      validation: {
        required: true,
      },
      errorMessage: "فیلد اجباری",
      valid: true,
      value: "",
    },
    maxHeight: {
      elementType: "input",
      elementConfig: {
        type: "text",
        placeholder: "حداکثر ارتفاع مرسوله",
        unit: "متر",
      },
      validation: {
        required: true,
      },
      errorMessage: "فیلد اجباری",
      valid: true,
      value: "",
    },
    maxWeight: {
      elementType: "input",
      elementConfig: {
        type: "text",
        placeholder: "حداکثر وزن مرسوله",
        unit: "کيلوگرم",
      },
      validation: {
        required: true,
      },
      errorMessage: "فیلد اجباری",
      valid: true,
      value: "",
    },
    minValue: {
      elementType: "input",
      elementConfig: {
        type: "text",
        placeholder: "حداقل ارزش مرسوله",
        unit: "ريال",
      },
      validation: {
        required: true,
      },
      errorMessage: "فیلد اجباری",
      valid: true,
      value: "",
    },
    maxValue: {
      elementType: "input",
      elementConfig: {
        type: "text",
        placeholder: "حداکثر ارزش مرسوله",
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
  const childRef = useRef();
  useEffect(() => {
    setEdit(props.editParcel);
    console.log(props.parcelType);
    if (props.editParcel) {
      const prcl = parcelType;
      prcl.description.value = props.parcelType.description;
      prcl.maxLength.value = props.parcelType.maxLength;
      prcl.maxWidth.value = props.parcelType.maxWidth;
      prcl.maxHeight.value = props.parcelType.maxHeight;
      prcl.maxWeight.value = props.parcelType.maxWeight;
      prcl.minValue.value = props.parcelType.minValue
        .toString()
        .replace(/\B(?=(\d{3})+(?!\d))/g, ",");
      prcl.maxValue.value = props.parcelType.maxValue
        .toString()
        .replace(/\B(?=(\d{3})+(?!\d))/g, ",");
      setParcelType(prcl);
      if (
        props.parcelType.envelopSupport != null &&
        props.parcelType.envelopSupport != "" &&
        props.parcelType.envelopSupport == "1"
      ) {
        setEnvelopSupport(true);
      } else {
        setEnvelopSupport(false);
      }
      if (
        props.parcelType.packageSupport != null &&
        props.parcelType.packageSupport != "" &&
        props.parcelType.packageSupport == "1"
      ) {
        setPackageSupport(true);
      } else {
        setPackageSupport(false);
      }
    }
  }, []);
  const changeEnvelopSupport = (value) => {
    setEnvelopSupport(value);
  };
  const changePackageSupport = (value) => {
    setPackageSupport(value);
  };
  const formElementsArray = [];
  for (let key in parcelType) {
    formElementsArray.push({
      id: key,
      config: parcelType[key],
    });
  }
  const inputChangedHandler = (event, controlName) => {
    let isValue = false;
    if (controlName == "minValue" || controlName == "maxValue") {
      isValue = true;
    }
    let val = isValue
      ? event.target.value.toString().replace(/[^0-9]/g, "")
      : event.target.value;
    let value = isValue
      ? val.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",")
      : val;
    const updatedControls = updateObject(parcelType, {
      [controlName]: updateObject(parcelType[controlName], {
        value: value,
        valid: true,
      }),
    });
    setParcelType(updatedControls);
  };
  const afterCloseModal = (event) => {};
  const insertParcelType = (event) => {
    let valid = true;
    const pType = parcelType;
    for (let key in pType) {
      if (!checkValidity(pType[key].value, pType[key].validation)) {
        pType[key].valid = false;
        valid = false;
      }
    }
    if (!valid) {
      setParcelType(pType);
      setRerender(!rerender);
    }
    if (envelopSupport == false && packageSupport == false) {
      valid = false;
      childRef.current.openModal();
    }
    const info = {
      parcelType: {
        id: edit ? props.parcelType.id : "",
        description: parcelType.description.value,
        maxLength: parcelType.maxLength.value,
        maxWidth: parcelType.maxWidth.value,
        maxHeight: parcelType.maxHeight.value,
        maxWeight: parcelType.maxWeight.value,
        minValue: parcelType.minValue.value.toString().replace(/[^0-9]/g, ""),
        maxValue: parcelType.maxValue.value.toString().replace(/[^0-9]/g, ""),
        envelopSupport: envelopSupport ? "1" : "0",
        packageSupport: packageSupport ? "1" : "0",
      },
    };
    var raw = JSON.stringify(info);
    var url = edit
      ? "management/api/v1/parceltypes/updateParcelType"
      : "management/api/v1/parceltypes/insertParcelType";
    fetchData(raw, url)
      .then((response) => response.json())
      .then((result) => {
        if (result.status == 0) {
          props.parcelTypeFormToggle(event, false);
        } else {
        }
      })
      .catch((error) => console.log());
  };
  let form = formElementsArray.map((formElement) => {
    let className = "4 mt-3";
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
  const content = (
    <>
      <div className="row justify-content-center">
        لطفا مشخص کنید که بسته یا پاکت یا هر دو را پشتیبانی میکند
      </div>
    </>
  );
  return (
    <div className="row justify-content-center mt-5">
      <div className="col-8">
        <ContentForm>
          <div className="row p-5">
            {form}
            <div className="col-4 mt-3">
              <input
                type="checkbox"
                value={envelopSupport}
                checked={envelopSupport == true}
                onChange={() =>
                  changeEnvelopSupport(envelopSupport ? false : true)
                }
              ></input>
              &ensp;&ensp;&ensp;<lable>پاکت را پشتيباني ميکند؟</lable>
            </div>
            <div className="col-4 mt-3">
              <input
                type="checkbox"
                value={packageSupport}
                checked={packageSupport == true}
                onChange={() =>
                  changePackageSupport(packageSupport ? false : true)
                }
              ></input>
              &ensp;&ensp;&ensp;<lable> بسته را پشتيباني ميکند؟</lable>
            </div>
          </div>
          <div className="row justify-content-center mt-4">
            <div className="col-6 text-center">
              <Button
                btnType="General"
                clicked={(event) => {
                  props.parcelTypeFormToggle(event, false);
                }}
              >
                برگشت
              </Button>
            </div>
            <div className="col-6 text-center">
              <Button btnType="Success" clicked={insertParcelType}>
                ثبت
              </Button>
            </div>
          </div>
        </ContentForm>
      </div>
      <LocalModal
        content={content}
        ref={childRef}
        closeModal={(event) => afterCloseModal(event)}
      />
    </div>
  );
};
export default ParcelTypeForm;
