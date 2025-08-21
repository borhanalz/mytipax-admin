import React from "react";
import Input from "../UI/Input/Input";
import Modal from "../UI/Modal/Modal";
import Button from "../UI/Button/Button";
import Select from "../UI/Select/Select";
import ContentForm from "../UI/ContentForm/ContentForm";
import DatePicker from "../UI/DatePicker/DatePicker";
import { updateObject, checkValidity } from "../../shared/utility";
import FetchData from "../../shared/fetchData";
import "./DiscountCodeForm.css";

const DiscountCodeForm = (props) => {
  const [privateCellNumber, setPrivateCellNumber] = React.useState({
    privateCellNumber: {
      elementType: "input",
      elementConfig: {
        type: "text",
        placeholder: "تلفن همراه مشتری",
      },
      validation: {
        isRequired: true,
      },
      errorMessage: "فیلد اجباری",
      valid: true,
      value: "",
    },
  });
  const [discountCode, setDiscountCode] = React.useState({
    discountCode: {
      elementType: "input",
      elementConfig: {
        type: "text",
        placeholder: "کد تخفیف",
      },
      validation: {
        isRequired: true,
      },
      errorMessage: "فیلد اجباری",
      valid: true,
      value: "",
    },
    description: {
      elementType: "input",
      elementConfig: {
        type: "text",
        placeholder: "شرح کد تخفیف",
      },
      validation: {
        isRequired: true,
      },
      errorMessage: "فیلد اجباری",
      valid: true,
      value: "",
    },
    maxUseCount: {
      elementType: "input",
      elementConfig: {
        type: "text",
        placeholder: "حداکثر تعداد استفاده از کد در کل",
      },
      validation: {},
      valid: true,
      value: "",
    },
    permissionUseCount: {
      elementType: "input",
      elementConfig: {
        type: "text",
        placeholder: "تعداد دفعات استفاده مجاز",
      },
      validation: {
        isRequired: true,
      },
      errorMessage: "فیلد اجباری",
      valid: true,
      value: "",
    },
    encouragementConstantValue: {
      elementType: "input",
      elementConfig: {
        type: "text",
        placeholder: "مقدار ثابت مشوق",
        unit: "ریال",
      },
      validation: {
        isRequired: true,
      },
      errorMessage: "فیلد اجباری",
      valid: true,
      value: "",
    },
    constantValue: {
      elementType: "input",
      elementConfig: {
        type: "text",
        placeholder: "مقدار ثابت",
        unit: "ریال",
      },
      validation: {
        isRequired: true,
      },
      errorMessage: "فیلد اجباری",
      valid: true,
      value: "",
    },
    ceilConstantValue: {
      elementType: "input",
      elementConfig: {
        type: "text",
        placeholder: "سقف مقدار ثابت",
        unit: "ریال",
      },
      validation: {
        isRequired: true,
      },
      errorMessage: "فیلد اجباری",
      valid: true,
      value: "",
    },
    percentageValue: {
      elementType: "input",
      elementConfig: {
        type: "text",
        placeholder: "درصد",
        unit: "درصد",
      },
      validation: {
        isRequired: true,
      },
      errorMessage: "فیلد اجباری",
      valid: true,
      value: "",
    },
    encouragementPercentage: {
      elementType: "input",
      elementConfig: {
        type: "text",
        placeholder: "درصد مشوق",
        unit: "درصد",
      },
      validation: {
        isRequired: true,
      },
      errorMessage: "فیلد اجباری",
      valid: true,
      value: "",
    },
    ceilPercentageValue: {
      elementType: "input",
      elementConfig: {
        type: "text",
        placeholder: "سقف درصد",
        unit: "درصد",
      },
      validation: {
        isRequired: true,
      },
      errorMessage: "فیلد اجباری",
      valid: true,
      value: "",
    },
    minOrderPrice: {
      elementType: "input",
      elementConfig: {
        type: "text",
        placeholder: "حداقل مبلغ سفارش برای تخفیف",
        unit: "ریال",
      },
      validation: {},
      valid: true,
      value: "",
    },
    maxDayFromLastOrder: {
      elementType: "input",
      elementConfig: {
        type: "text",
        placeholder: "فاصله زمانی از سفارش قبلی",
        unit: "روز",
      },
      validation: {},
      valid: true,
      value: "",
    },
    minOrderCount: {
      elementType: "input",
      elementConfig: {
        type: "text",
        placeholder: "حداقل تعداد سفارش ثبت شده",
      },
      validation: {},
      valid: true,
      value: "",
    },
    maxOrderCount: {
      elementType: "input",
      elementConfig: {
        type: "text",
        placeholder: "حداکثر تعداد سفارش ثبت شده",
      },
      validation: {},
      valid: true,
      value: "",
    },
    minOrderWeight: {
      elementType: "input",
      elementConfig: {
        type: "text",
        placeholder: "حداقل وزن مرسوله",
      },
      validation: {},
      valid: true,
      value: "",
    },
    maxOrderWeight: {
      elementType: "input",
      elementConfig: {
        type: "text",
        placeholder: "حداکثر وزن مرسوله",
      },
      validation: {},
      valid: true,
      value: "",
    },
  });
  const [loading, setLoading] = React.useState(false);
  const [isFirstOrder, setIsFirstOrder] = React.useState(false);
  const [edit, setEdit] = React.useState(false);
  const [isPercent, setIsPercent] = React.useState(false);
  const [isFailedLastOrder, setIsFailedLastOrder] = React.useState(false);
  const [isLockerOrder, setIsLockerOrder] = React.useState(false);
  const [isPublic, setIsPublic] = React.useState(false);
  const [beShown, setBeShown] = React.useState(false);
  const [isValid, setIsValid] = React.useState(true);
  const [startDate, setStartDate] = React.useState("");
  const [expireDate, setExpireDate] = React.useState("");
  const [errorContent, setErrorContent] = React.useState("");
  const [parcelTypeGroups, setParcelTypeGroups] = React.useState([]);
  const [parcelTypeGroup, setParcelTypeGroup] = React.useState("");
  const [originGroups, setOriginGroups] = React.useState([]);
  const [originGroup, setOriginGroup] = React.useState("");
  const [destinationGroups, setDestinationGroups] = React.useState([]);
  const [destinationGroup, setDestinationGroup] = React.useState("");
  const [view, setView] = React.useState(false);
  const childRef = React.useRef();
  React.useEffect(() => {
    setEdit(props.editDiscount);
    setView(props.viewDiscount);

    var raw = JSON.stringify({ pl: "100000", pn: "1" });
    var url = "management/api/v1/discountcodes/getActiveParcelTypeGroups";
    FetchData(raw, url)
      .then((response) => response.json())
      .then((result) => {
        if (result.status == 0) {
          setParcelTypeGroups(result.parcelTypeGroups);
        }
        var raw = JSON.stringify({ pl: "100000", pn: "1" });
        var url = "management/api/v1/discountcodes/getActiveCityGroups";
        FetchData(raw, url)
          .then((response) => response.json())
          .then((cityResult) => {
            if (cityResult.status == 0) {
              setOriginGroups(cityResult.cityGroups);
              setDestinationGroups(cityResult.cityGroups);
            }

            if (props.editDiscount != null && props.editDiscount) {
              const org = cityResult.cityGroups.filter(
                (o) => o.id === props.discountCode.cityGroupOriginId
              );
              if (org != null && org.length != 0) {
                setOriginGroup({
                  value: org[0].id,
                  label: org[0].description,
                });
              }
              const dest = cityResult.cityGroups.filter(
                (o) => o.id === props.discountCode.cityGroupDestinationId
              );
              if (dest != null && dest.length != 0) {
                setDestinationGroup({
                  value: dest[0].id,
                  label: dest[0].description,
                });
              }
              const prcl = result.parcelTypeGroups.filter(
                (o) => o.id === props.discountCode.parcelTypeGroupId
              );
              if (prcl != null && prcl.length != 0) {
                setParcelTypeGroup({
                  value: prcl[0].id,
                  label: prcl[0].description,
                });
              }
              const dsct = discountCode;
              dsct.discountCode.value = props.discountCode.discountCode;
              dsct.description.value = props.discountCode.description;
              dsct.permissionUseCount.value =
                props.discountCode.permissionUseCount;
              dsct.encouragementConstantValue.value =
                props.discountCode.encouragementConstantValue != null &&
                props.discountCode.encouragementConstantValue != ""
                  ? props.discountCode.encouragementConstantValue
                      .toString()
                      .replace(/\B(?=(\d{3})+(?!\d))/g, ",")
                  : "";
              dsct.constantValue.value =
                props.discountCode.constantValue != null &&
                props.discountCode.constantValue != ""
                  ? props.discountCode.constantValue
                      .toString()
                      .replace(/\B(?=(\d{3})+(?!\d))/g, ",")
                  : "";
              dsct.ceilConstantValue.value =
                props.discountCode.ceilConstantValue != null &&
                props.discountCode.ceilConstantValue != ""
                  ? props.discountCode.ceilConstantValue
                      .toString()
                      .replace(/\B(?=(\d{3})+(?!\d))/g, ",")
                  : "";
              dsct.percentageValue.value =
                props.discountCode.percentageValue != null &&
                props.discountCode.percentageValue != ""
                  ? props.discountCode.percentageValue
                      .toString()
                      .replace(/\B(?=(\d{3})+(?!\d))/g, ",")
                  : "";
              dsct.encouragementPercentage.value =
                props.discountCode.encouragementPercentage != null &&
                props.discountCode.encouragementPercentage != ""
                  ? props.discountCode.encouragementPercentage
                      .toString()
                      .replace(/\B(?=(\d{3})+(?!\d))/g, ",")
                  : "";
              dsct.ceilPercentageValue.value =
                props.discountCode.ceilPercentageValue != null &&
                props.discountCode.ceilPercentageValue != ""
                  ? props.discountCode.ceilPercentageValue
                      .toString()
                      .replace(/\B(?=(\d{3})+(?!\d))/g, ",")
                  : "";
              dsct.minOrderPrice.value =
                props.discountCode.minOrderPrice != null &&
                props.discountCode.minOrderPrice != ""
                  ? props.discountCode.minOrderPrice
                      .toString()
                      .replace(/\B(?=(\d{3})+(?!\d))/g, ",")
                  : "";
              dsct.maxUseCount.value = props.discountCode.maxUseCount;
              dsct.minOrderCount.value = props.discountCode.minOrderCount;
              dsct.maxOrderCount.value = props.discountCode.maxOrderCount;
              dsct.minOrderWeight.value = props.discountCode.minOrderWeight;
              dsct.maxOrderWeight.value = props.discountCode.maxOrderWeight;
              dsct.maxDayFromLastOrder.value =
                props.discountCode.maxDayFromLastOrder;
              setDiscountCode(dsct);
              setStartDate(props.discountCode.startDate);
              setExpireDate(props.discountCode.expireDate);
              setIsPercent(props.discountCode.isPercent == "1" ? true : false);
              if (
                props.discountCode.isFirstOrder != null &&
                props.discountCode.isFirstOrder == "1"
              ) {
                setIsFirstOrder(true);
              }
              if (
                props.discountCode.isPublic != null &&
                props.discountCode.isPublic == "1"
              ) {
                setIsPublic(true);
              }
              if (
                props.discountCode.beShown != null &&
                props.discountCode.beShown == "1"
              ) {
                setBeShown(true);
              }
              if (
                props.discountCode.privateCellNumber != null &&
                props.discountCode.privateCellNumber != ""
              ) {
                const pv = privateCellNumber;
                pv.privateCellNumber.value =
                  props.discountCode.privateCellNumber;
              }
              if (
                props.discountCode.isFailedLastOrder != null &&
                props.discountCode.isFailedLastOrder == "1"
              ) {
                setIsFailedLastOrder(true);
              }
              if (
                props.discountCode.isLockerOrder != null &&
                props.discountCode.isLockerOrder == "1"
              ) {
                setIsLockerOrder(true);
              }
            }
          })
          .catch((error) => setLoading(false));
      })
      .catch((error) => setLoading(false));
  }, []);
  const inputChangedHandler = (event, controlName) => {
    let isValue = false;
    if (
      controlName == "constantValue" ||
      controlName == "encouragementConstantValue" ||
      controlName == "ceilConstantValue" ||
      controlName == "percentageValue" ||
      controlName == "encouragementPercentage" ||
      controlName == "ceilPercentageValue" ||
      controlName == "minOrderPrice"
    ) {
      isValue = true;
    }
    let val = isValue
      ? event.target.value.toString().replace(/[^0-9]/g, "")
      : event.target.value;
    let value = isValue
      ? val.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",")
      : val;
    const updatedControls = updateObject(discountCode, {
      [controlName]: updateObject(discountCode[controlName], {
        value: value,
        valid: true,
      }),
    });
    setDiscountCode(updatedControls);
  };
  const inputChangedHandler1 = (event, controlName) => {
    const updatedControls = updateObject(privateCellNumber, {
      [controlName]: updateObject(privateCellNumber[controlName], {
        value: event.target.value,
        valid: true,
      }),
    });
    setPrivateCellNumber(updatedControls);
  };
  const isPercentChange = (event, value) => {
    setIsPercent(value);
    setIsValid(true);
    const dsct = discountCode;
    for (let key in dsct) {
      dsct[key].valid = true;
    }
    setDiscountCode(dsct);
  };
  const changeStartDate = (unix, formatted) => {
    setStartDate(formatted);
  };
  const changeExpireDate = (unix, formatted) => {
    setExpireDate(formatted);
  };
  const changeIsFirstOrder = (value) => {
    setIsFirstOrder(value);
  };
  const changeIsPublic = (value) => {
    setIsPublic(value);
  };
  const changeBeShown = (value) => {
    setBeShown(value);
  };
  const changeIsFailedLastOrder = (value) => {
    setIsFailedLastOrder(value);
  };
  const changeIsLockerOrder = (value) => {
    setIsLockerOrder(value);
  };
  const insertDiscountCode = (event) => {
    let valid = true;
    setIsValid(true);
    if (
      startDate == null ||
      startDate == "" ||
      expireDate == null ||
      expireDate == ""
    ) {
      valid = false;
      setIsValid(false);
    }
    const cell = privateCellNumber;
    if (isPublic) {
    } else {
      for (let key in cell) {
        if (cell[key].value == "") {
          valid = false;
          cell[key].valid = false;
        } else {
          cell[key].valid = true;
        }
      }
    }
    const dsct = discountCode;
    for (let key in dsct) {
      if (dsct[key].value == "") {
        if (
          key == "description" ||
          key == "discountCode" ||
          key == "permissionUseCount" ||
          (!isPercent &&
            (key == "constantValue" ||
              key == "encouragementConstantValue" ||
              key == "ceilConstantValue")) ||
          (isPercent &&
            (key == "percentageValue" ||
              key == "encouragementPercentage" ||
              key == "ceilPercentageValue" ||
              key == "ceilConstantValue"))
        ) {
          valid = false;
          dsct[key].valid = false;
        } else {
          dsct[key].valid = true;
        }
      }
    }
    if (!valid) {
      setPrivateCellNumber(cell);
      setDiscountCode(dsct);
      setIsValid(false);
    } else {
      setLoading(true);
      var info = {
        discountCode: {
          id: edit ? props.discountCode.id : "",
          discountCode: discountCode.discountCode.value,
          description: discountCode.description.value,
          permissionUseCount: discountCode.permissionUseCount.value,
          maxUseCount: discountCode.maxUseCount.value,
          minOrderWeight: discountCode.minOrderWeight.value,
          maxOrderWeight: discountCode.maxOrderWeight.value,
          minOrderCount: discountCode.minOrderCount.value,
          maxOrderCount: discountCode.maxOrderCount.value,
          maxDayFromLastOrder: discountCode.maxDayFromLastOrder.value,
          encouragementConstantValue:
            !isPercent &&
            discountCode.encouragementConstantValue.value != null &&
            discountCode.encouragementConstantValue.value != ""
              ? discountCode.encouragementConstantValue.value
                  .toString()
                  .replace(/[^0-9]/g, "")
              : "",
          constantValue:
            !isPercent &&
            discountCode.constantValue.value != null &&
            discountCode.constantValue.value != ""
              ? discountCode.constantValue.value
                  .toString()
                  .replace(/[^0-9]/g, "")
              : "",
          ceilConstantValue:
            discountCode.ceilConstantValue.value != null &&
            discountCode.ceilConstantValue.value != ""
              ? discountCode.ceilConstantValue.value
                  .toString()
                  .replace(/[^0-9]/g, "")
              : "",
          percentageValue:
            isPercent &&
            discountCode.percentageValue.value != null &&
            discountCode.percentageValue.value != ""
              ? discountCode.percentageValue.value
                  .toString()
                  .replace(/[^0-9]/g, "")
              : "",
          encouragementPercentage:
            isPercent &&
            discountCode.encouragementPercentage.value != null &&
            discountCode.encouragementPercentage.value != ""
              ? discountCode.encouragementPercentage.value
                  .toString()
                  .replace(/[^0-9]/g, "")
              : "",
          ceilPercentageValue:
            isPercent &&
            discountCode.ceilPercentageValue.value != null &&
            discountCode.ceilPercentageValue.value != ""
              ? discountCode.ceilPercentageValue.value
                  .toString()
                  .replace(/[^0-9]/g, "")
              : "",
          minOrderPrice:
            discountCode.minOrderPrice.value != null &&
            discountCode.minOrderPrice.value != ""
              ? discountCode.minOrderPrice.value
                  .toString()
                  .replace(/[^0-9]/g, "")
              : "",
          isPercent: isPercent ? "1" : "0",
          cityGroupOriginId: originGroup != null ? originGroup.value : "",
          cityGroupDestinationId:
            destinationGroup != null ? destinationGroup.value : "",
          parcelTypeGroupId:
            parcelTypeGroup != null ? parcelTypeGroup.value : "",
          startDate: startDate,
          expireDate: expireDate,
          isFirstOrder: isFirstOrder ? "1" : "0",
          privateCellNumber: isPublic
            ? ""
            : privateCellNumber.privateCellNumber.value,
          beShown: beShown ? "1" : "0",
          isPublic: isPublic ? "1" : "0",
          isFailedLastOrder: isFailedLastOrder ? "1" : "0",
          isLockerOrder: isLockerOrder ? "1" : "0",
        },
      };
      var raw = JSON.stringify(info);
      var url = edit
        ? "management/api/v1/discountcodes/updateDiscountCode"
        : "management/api/v1/discountcodes/insertDiscountCode";
      FetchData(raw, url)
        .then((response) => response.json())
        .then((result) => {
          setLoading(false);
          if (result.status == 0) {
            props.discountCodeFormToggle(event, false);
          } else {
            childRef.current.openModal();
            setErrorContent(result.message);
          }
        })
        .catch((error) => setLoading(false));
    }
  };
  const afterCloseModal = (event) => {};
  const originGroupChange = (value) => {
    setOriginGroup(value);
  };
  const destinationGroupChange = (value) => {
    setDestinationGroup(value);
  };
  const parcelTypeGroupChange = (value) => {
    setParcelTypeGroup(value);
  };

  const formElementsArray = [];
  for (let key in discountCode) {
    formElementsArray.push({
      id: key,
      config: discountCode[key],
    });
  }
  let form = formElementsArray.map((formElement) => {
    let className = "4 mt-3";
    if (formElement.id == "comment") {
      className = "12 mt-3";
    }
    formElement.config.elementConfig.readOnly =
      (isPercent &&
        (formElement.id == "constantValue" ||
          formElement.id == "encouragementConstantValue")) ||
      (!isPercent &&
        (formElement.id == "percentageValue" ||
          formElement.id == "encouragementPercentage" ||
          formElement.id == "ceilPercentageValue"));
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

  const formElementsArray1 = [];
  for (let key in privateCellNumber) {
    formElementsArray1.push({
      id: key,
      config: privateCellNumber[key],
    });
  }
  let form1 = formElementsArray1.map((formElement) => {
    let className = "4 mt-5";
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
        changed={(event) => inputChangedHandler1(event, formElement.id)}
      />
    );
  });

  let origins = [];
  if (originGroups != null && originGroups != undefined) {
    originGroups.map((origin) => {
      origins.push({
        value: origin.id,
        label: origin.description,
      });
    });
  }
  let destinations = [];
  if (destinationGroups != null && destinationGroups != undefined) {
    destinationGroups.map((destination) => {
      destinations.push({
        value: destination.id,
        label: destination.description,
      });
    });
  }
  let parcelTypes = [];
  if (parcelTypeGroups != null && parcelTypeGroups != undefined) {
    parcelTypeGroups.map((parcelType) => {
      parcelTypes.push({
        value: parcelType.id,
        label: parcelType.description,
      });
    });
  }
  return (
    <div className="row justify-content-center mt-3">
      <div className={["dc-form", view ? "disable-form" : ""].join(" ")}>
        <ContentForm>
          <div className="row pl-4 pr-4">
            <div className="col-4 mt-3">نوع محاسبه تخفیف:</div>
            <div className="col-4 mt-3">
              <label className="container role-text">
                درصد
                <input
                  type="checkbox"
                  onChange={(event) => isPercentChange(event, true)}
                  checked={isPercent}
                  value="ENVELOPE"
                  id="flexCheckDefault"
                />
                <span className="checkmark"></span>
              </label>
            </div>
            <div className="col-4 mt-3">
              <label className="container role-text">
                مقدار
                <input
                  type="checkbox"
                  onChange={(event) => isPercentChange(event, false)}
                  checked={!isPercent}
                  value="ENVELOPE"
                  id="flexCheckDefault"
                />
                <span className="checkmark"></span>
              </label>
            </div>
          </div>
          <div className="row pl-4 pr-4">
            {form}
            <DatePicker
              className={
                !isValid && (startDate == null || startDate == "")
                  ? "invalid-date"
                  : ""
              }
              col="4 mt-3"
              search={true}
              value={startDate}
              placeHolder="تاریخ شروع"
              change={changeStartDate}
            />
            <DatePicker
              className={
                !isValid && (expireDate == null || expireDate == "")
                  ? "invalid-date"
                  : ""
              }
              col="4 mt-3"
              search={true}
              value={expireDate}
              placeHolder="تاریخ اعتبار"
              change={changeExpireDate}
            />
            <Select
              name="form-field-name"
              value={parcelTypeGroup}
              placeholder="گروه نوع کالا"
              options={parcelTypes}
              onChange={parcelTypeGroupChange}
              col="4 mt-3"
            />
            <Select
              name="form-field-name"
              value={originGroup}
              placeholder="گروه شهر مبدا"
              options={origins}
              onChange={originGroupChange}
              col="4 mt-3"
            />
            <Select
              name="form-field-name"
              value={destinationGroup}
              placeholder="گروه شهر مقصد"
              options={destinations}
              onChange={destinationGroupChange}
              col="4 mt-3"
            />
            <div className="col-4 mt-3">
              <input
                type="checkbox"
                value={isFirstOrder}
                checked={isFirstOrder}
                onChange={() => changeIsFirstOrder(isFirstOrder ? false : true)}
              ></input>
              &ensp;&ensp;&ensp;<lable>براي اولين سفارش؟</lable>
            </div>
            <div className="col-4 mt-3">
              <input
                type="checkbox"
                value={isFailedLastOrder}
                checked={isFailedLastOrder}
                onChange={() =>
                  changeIsFailedLastOrder(isFailedLastOrder ? false : true)
                }
              ></input>
              &ensp;&ensp;&ensp;
              <lable>اگر آخرین سفارش جمع آوری نشده باشد؟</lable>
            </div>
            <div className="col-4 mt-3">
              <input
                type="checkbox"
                value={isLockerOrder}
                checked={isLockerOrder}
                onChange={() =>
                  changeIsLockerOrder(isLockerOrder ? false : true)
                }
              ></input>
              &ensp;&ensp;&ensp;<lable>قابل استفاده برای سفارش لاکر؟</lable>
            </div>
            <div className="col-4 mt-5">
              <input
                type="checkbox"
                value={isPublic}
                checked={isPublic}
                onChange={() => changeIsPublic(isPublic ? false : true)}
              ></input>
              &ensp;&ensp;&ensp;<lable>کد تخفیف عمومی است؟</lable>
            </div>
            {isPublic ? "" : form1}
            <div className="col-4 mt-5">
              <input
                type="checkbox"
                value={beShown}
                checked={beShown}
                onChange={() => changeBeShown(beShown ? false : true)}
              ></input>
              &ensp;&ensp;&ensp;<lable>نمایش داده شود؟</lable>
            </div>
          </div>
          <div className="row pl-4 pr-4 mt-4">
            {!view ? (
              <div className="col-6 text-center">
                <Button
                  btnType="General"
                  clicked={(event) =>
                    props.discountCodeFormToggle(event, false)
                  }
                >
                  برگشت
                </Button>
              </div>
            ) : (
              <div className="col-12 text-center enable-button">
                <Button
                  btnType="General"
                  clicked={(event) =>
                    props.discountCodeFormToggle(event, false)
                  }
                >
                  برگشت
                </Button>
              </div>
            )}
            {!view ? (
              <div className="col-6 text-center">
                <Button btnType="Success" clicked={insertDiscountCode}>
                  ثبت
                </Button>
              </div>
            ) : (
              ""
            )}
          </div>
        </ContentForm>
      </div>
      <Modal
        content={errorContent}
        ref={childRef}
        closePermission={true}
        closeModal={(event) => afterCloseModal(event)}
      />
    </div>
  );
};

export default DiscountCodeForm;
