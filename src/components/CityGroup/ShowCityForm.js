import React, { useState, useEffect } from "react";
import "./CityGroup";
import ContentForm from "../UI/ContentForm/ContentForm";
import Button from "../UI/Button/Button";
import FetchData from "../../shared/fetchData";

const ShowCityGroupForm = (props) => {
  const [cityGroup, setCityGroup] = useState("");
  const [cityGroups, setCityGroups] = useState([]);
  useEffect(() => {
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
        if (result != null && result.cityGroup != null) {
          setCityGroup(result.cityGroup);
          if (result.cityGroup.geoNames != null) {
            setCityGroups(result.cityGroup.geoNames);
          }
        }
      })
      .catch((error) => console.log(""));
  }, []);
  return (
    <div className="row justify-content-center mt-3">
      <div className="discount-form">
        <ContentForm>
          <div className="prcl-tp-head">{cityGroup.description}</div>
          {cityGroups.map((p) => {
            return (
              <div className="row justify-content-center">
                <div className="prcl-tp-cntnt mt-3">
                  <div className="row p-4">
                    <div className="col-3 mt-2 text-right">نام شهر:</div>
                    <div className="col-3 mt-2 text-right">
                      {p != null ? p.description : ""}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
          <div className="row justify-content-center mt-3">
            <Button
              btnType="General"
              clicked={(event) => {
                props.showCityGroupFormToggle(event, false);
              }}
            >
              برگشت
            </Button>
          </div>
        </ContentForm>
      </div>
    </div>
  );
};
export default ShowCityGroupForm;
