import React from "react";
import Input from "../UI/Input/Input";
import Modal from "../UI/Modal/Modal";
import Button from "../UI/Button/Button";
import Select from "../UI/Select/Select";
import ContentForm from "../UI/ContentForm/ContentForm";
import DatePicker from "../UI/DatePicker/DatePicker";
import { updateObject, checkValidity } from "../../shared/utility";
import FetchData from "../../shared/fetchData";
import "./CityGroupForm.css";
import Delete from "@material-ui/icons/Delete";

const CityForm = (props) => {
  const [city, setCity] = React.useState("");
  const [loading, setLoading] = React.useState(false);
  const [edit, setEdit] = React.useState(false);
  const [isValid, setIsValid] = React.useState(true);
  const [rerender, setRerender] = React.useState(true);
  const [errorContent, setErrorContent] = React.useState("");
  const [cities, setCities] = React.useState([]);
  const [geoNames, setGeoNames] = React.useState([]);
  const childRef = React.useRef();

  React.useEffect(() => {
    setEdit(props.editCityGroup);
    var info = {
      pl: "1000000",
      pn: "1",
    };
    var raw = JSON.stringify(info);
    var url = "management/api/v1/geonames/getActiveGeoNames";
    FetchData(raw, url)
      .then((response) => response.json())
      .then((geoResult) => {
        setGeoNames(geoResult.geoNames);
        if (props.editCityGroup != null && props.editCityGroup) {
          var info = {
            cityGroup: {
              id: props.cityGroup.id,
            },
          };
          var raw = JSON.stringify(info);
          var url = "management/api/v1/citygroups/getCityGroupInfo";
          FetchData(raw, url)
            .then((response) => response.json())
            .then((result) => {
              setLoading(false);
              if (result.status == 0) {
                const cts = result.cityGroup.geoNames;
                const oltGNms = [];
                let index = 0;
                cts.map((c) => {
                  oltGNms.push({
                    index: index + 1,
                    geoName: {
                      id: c.id,
                      description: c.description,
                    },
                  });
                  index++;
                });

                setCities(oltGNms);
              } else {
              }
            })
            .catch((error) => setLoading(false));
        }
      })
      .catch((error) => setLoading(false));
  }, []);
  const closeModal = (event) => {
    childRef.current.closeModal();
  };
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
    const updatedControls = updateObject(city, {
      [controlName]: updateObject(city[controlName], {
        value: value,
        valid: true,
      }),
    });
    setCity(updatedControls);
  };
  const addCityGroup = (event) => {
    const prclTypes = [...cities];
    let valid = true;
    if (city == null || city == "") {
      valid = false;
    }
    if (!valid) {
      return null;
    } else {
      let index = 0;
      if (prclTypes != null) {
        prclTypes.map((p) => {
          if (p.index > index) {
            index = p.index;
          }
        });
      }
      const prcl = {
        index: index + 1,
        geoName: {
          id: city.value,
          description: city.label,
        },
      };
      prclTypes.push(prcl);
      setCities(prclTypes);
      setCity("");
      setRerender(!rerender);
    }
  };
  const afterCloseModal = (event) => {};
  const insertCityGroup = (event) => {
    if (cities == null || cities.length == 0) {
      setErrorContent(
        <div>
          <div className="row justify-content-center p-4">
            افزودن حداقل يک نوع کالا الزامي است
          </div>
          <div className="row justify-content-center p-4">
            <Button
              btnType="Success"
              clicked={() => {
                closeModal();
              }}
            >
              بستن
            </Button>
          </div>
        </div>
      );
      childRef.current.openModal();
    } else {
      const gNames = [];
      cities.map((g) => {
        gNames.push({
          id: g.geoName.id,
        });
      });
      props.insertCityGroup(event, gNames);
    }
  };
  const deleteCityGroup = (event, id) => {
    const prcl = cities.filter((p) => p.index !== id);
    setCities(prcl);
    setRerender(!rerender);
  };

  const geoNameChange = (selectedOption) => {
    setCity(selectedOption);
  };
  let geoNameList = [];
  geoNames.map((origin) => {
    geoNameList.push({
      value: origin.id,
      label: origin.description,
    });
  });
  return (
    <div className="row justify-content-center mt-3">
      <div className="row justify-content-center w-100 pl-4 pr-4">
        <Select
          name="form-field-name"
          value={city}
          placeholder="شهر"
          options={geoNameList}
          onChange={geoNameChange}
          col="8"
        />
      </div>
      <div className="row w-100 pl-4 pr-4 mt-4">
        <div className="col-12 text-center">
          <Button
            className="parcel-type-btn"
            btnType="General"
            clicked={(event) => addCityGroup(event)}
          >
            ثبت شهر
          </Button>
        </div>
      </div>
      <div className="row w-100 pl-4 pr-4 mt-4">
        <div className="col-12 text-center">
          {cities == null || cities.length == 0 ? (
            <div className="parcel-types-cntnr">
              <div className="row justify-content-center">
                شهر هاي مورد نظر را ثبت کنيد
              </div>
            </div>
          ) : (
            <div>
              {cities != null
                ? cities.map((p) => {
                    return (
                      <div className="row justify-content-center mt-4">
                        <div className="col-12">
                          <div className="parcel-type-cntnr">
                            <div className="row w-100" dir="ltr">
                              <Delete
                                onClick={(event) => {
                                  deleteCityGroup(event, p.index);
                                }}
                              />
                            </div>
                            <div className="row">
                              <div className="col-3 mt-2 text-right">
                                نام شهر:
                              </div>
                              <div className="col-3 mt-2 text-right">
                                {p.geoName != null ? p.geoName.description : ""}
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    );
                  })
                : ""}
            </div>
          )}
        </div>
      </div>
      <div className="row pl-4 pr-4 mt-4">
        <div className="col-6 text-center">
          <Button
            btnType="General"
            clicked={(event) => props.showParcelFormToggle(event, false)}
          >
            برگشت
          </Button>
        </div>
        <div className="col-6 text-center">
          <Button btnType="Success" clicked={insertCityGroup}>
            ثبت
          </Button>
        </div>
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

export default CityForm;
