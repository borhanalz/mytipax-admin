import { useEffect, useState } from "react";
import fetchData from "../../shared/fetchData";
import { updateObject } from "../../shared/utility";
import Button from "../UI/Button/Button";
import ContentForm from "../UI/ContentForm/ContentForm";
import Input from "../UI/Input/Input";
import Select from "../UI/Select/Select";
import Spinner from "../UI/Spinner/Spinner";

const RegionForm = (props) => {
  const [regionInfo, setRegionInfo] = useState({
    regionName: {
      elementType: "input",
      elementConfig: {
        type: "text",
        placeholder: "نام ناحیه",
      },
      validation: {
        required: true,
      },
      errorMessage: "فیلد اجباری",
      valid: true,
      value: "",
    },
    regionCode: {
      elementType: "input",
      elementConfig: {
        type: "text",
        placeholder: "کد ناحیه",
      },
      validation: {
        required: true,
      },
      errorMessage: "فیلد اجباری",
      valid: true,
      value: "",
    },
  });
  const [region, setRegion] = useState("");
  const [loading, setLoading] = useState(false);
  const [carriers, setCarriers] = useState([]);
  const [carrier, setCarrier] = useState("");
  const [units, setUnits] = useState([]);
  const [unit, setUnit] = useState("");
  const [cities, setCities] = useState([]);
  const [city, setCity] = useState("");

  const inputChangedHandler = (event, controlName) => {
    const updatedControls = updateObject(regionInfo, {
      [controlName]: updateObject(regionInfo[controlName], {
        value: event.target.value,
        valid: true,
      }),
    });
    setRegionInfo(updatedControls);
  };

  useEffect(() => {
    setLoading(true);
    var rawUn = JSON.stringify({
      pl: "10000",
      pn: "1",
    });
    var urlUn = "management/api/v1/geonames/getActiveGeoNames";

    fetchData(rawUn, urlUn)
      .then((response) => response.json())
      .then((resultct) => {
        setCities(resultct.geoNames);
        var rawUn = JSON.stringify({
          pl: "10000",
          pn: "1",
        });
        var urlUn = "management/api/v1/units/getActiveUnits";

        fetchData(rawUn, urlUn)
          .then((response) => response.json())
          .then((resultUn) => {
            setUnits(resultUn.units);
            var raw = JSON.stringify({
              pl: "100000",
              pn: "1",
            });
            var url = "management/api/v1/bazarCarriers/getCarriers";
            fetchData(raw, url)
              .then((response) => response.json())
              .then((carRes) => {
                if (carRes.status == 0) {
                  setCarriers(carRes.carriers);
                  if (!!props.edit && props.edit) {
                    var raw = JSON.stringify({
                      region: { id: props.regionId },
                    });
                    var url = "management/api/v1/bazarRegions/getRegionInfo";
                    fetchData(raw, url)
                      .then((response) => response.json())
                      .then((result) => {
                        setLoading(false);
                        if (result.status == 0) {
                          setRegion(result.region);
                          const info = regionInfo;
                          info.regionName.value = result.region.regionName;
                          info.regionCode.value = result.region.regionCode;
                          setRegionInfo(info);
                          const cr = carRes.carriers.filter(
                            (p) => p.id === result.region.carrierId
                          );
                          const unt = resultUn.units.filter(
                            (p) => p.id === result.region.unitId
                          );
                          const cty = resultct.geoNames.filter(
                            (p) => p.id === result.region.cityId
                          );
                          setCarrier({
                            value: cr[0].id,
                            label: cr[0].name + "-" + cr[0].cellNumber,
                          });
                          setUnit({ value: unt[0].id, label: unt[0].name });
                          setCity({
                            value: cty[0].id,
                            label: cty[0].description,
                          });
                          setLoading(false);
                        }
                      })
                      .catch((error) => setLoading(false));
                  } else {
                    const info = regionInfo;
                    info.regionName.value = "";
                    info.regionCode.value = "";
                    setRegionInfo(info);
                    setCarrier("");
                    setUnit("");
                    setCity("");
                    setLoading(false);
                  }
                }
              })
              .catch((error) => setLoading(false));
          })
          .catch((error) => setLoading(false));
      })
      .catch((error) => setLoading(false));
  }, [props.regionId]);

  const addRegion = () => {
    var raw = JSON.stringify({
      region: {
        id: props.edit && !!region.id ? region.id : "",
        regionName: regionInfo.regionName.value ?? "",
        regionCode: regionInfo.regionCode.value ?? "",
        carrierId: carrier?.value ?? "",
        unitId: unit?.value ?? "",
        cityId: city?.value ?? "",
      },
    });
    if (!props.edit) {
      var url = "management/api/v1/bazarRegions/insertRegion";
      fetchData(raw, url)
        .then((response) => response.json())
        .then((result) => {
          setLoading(false);
          if (result.status == 0) {
            props.backAndReload();
          }
        })
        .catch((error) => setLoading(false));
    } else {
      var url = "management/api/v1/bazarRegions/updateRegion";
      fetchData(raw, url)
        .then((response) => response.json())
        .then((result) => {
          setLoading(false);
          if (result.status == 0) {
            props.backAndReload();
          }
        })
        .catch((error) => setLoading(false));
    }
  };

  const formElementsArray = [];
  for (let key in regionInfo) {
    formElementsArray.push({
      id: key,
      config: regionInfo[key],
    });
  }
  let form = formElementsArray.map((formElement) => {
    let className = "6 mt-3";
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
  let carrierList = [];
  carriers.map((c) => {
    carrierList.push({
      value: c.id,
      label: c.name + "-" + c.cellNumber,
    });
  });
  let unitList = [];
  units.map((c) => {
    unitList.push({
      value: c.id,
      label: c.name,
    });
  });
  let cityList = [];
  cities.map((c) => {
    cityList.push({
      value: c.id,
      label: c.description,
    });
  });
  return (
    <div className="row justify-content-center mt-3">
      {loading ? <Spinner /> : ""}
      <div className="discount-form">
        <ContentForm>
          <div className="row pl-4 pr-4">
            {form}
            <Select
              name="form-field-name"
              value={city}
              placeholder="شهر"
              options={cityList}
              onChange={(value) => setCity(value)}
              col="6 mt-3"
            />
            <Select
              name="form-field-name"
              value={unit}
              placeholder="واحد"
              options={unitList}
              onChange={(value) => setUnit(value)}
              col="6 mt-3"
            />
            <Select
              name="form-field-name"
              value={carrier}
              placeholder="حامل"
              options={carrierList}
              onChange={(value) => setCarrier(value)}
              col="6 mt-3"
            />
          </div>
          <div className="row pl-4 pr-4 mt-4">
            <div className="col-6 text-center">
              <Button btnType="General" clicked={(event) => props.back()}>
                برگشت
              </Button>
            </div>
            <div className="col-6 text-center">
              <Button btnType="Success" clicked={addRegion}>
                ثبت
              </Button>
            </div>
          </div>
        </ContentForm>
      </div>
    </div>
  );
};

export default RegionForm;
