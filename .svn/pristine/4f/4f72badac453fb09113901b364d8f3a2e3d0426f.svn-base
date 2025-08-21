import React, { useState, useEffect } from "react";
import "./ParcelTypeGroup";
import ContentForm from "../UI/ContentForm/ContentForm";
import Button from "../UI/Button/Button";
import FetchData from "../../shared/fetchData";

const ShowParcelTypeForm = (props) => {
  const [parcelTypeGroup, setParcelTypeGroup] = useState("");
  const [parcelTypes, setParcelTypes] = useState([]);
  useEffect(() => {
    var info = {
      parcelTypeGroup: {
        id: props.parcelTypeGroup.id,
      },
    };
    var raw = JSON.stringify(info);
    var url = "management/api/v1/parceltypegroups/getParcelTypeGroupInfo";
    FetchData(raw, url)
      .then((response) => response.json())
      .then((result) => {
        if (result != null && result.parcelTypeGroup != null) {
          setParcelTypeGroup(result.parcelTypeGroup);
          if (result.parcelTypeGroup.parcelTypes != null) {
            setParcelTypes(result.parcelTypeGroup.parcelTypes);
          }
        }
      })
      .catch((error) => console.log(""));
  }, []);
  return (
    <div className="row justify-content-center mt-3">
      <div className="discount-form">
        <ContentForm>
          <div className="prcl-tp-head">{parcelTypeGroup.description}</div>
          {parcelTypes.map((p) => {
            return (
              <div className="row justify-content-center">
                <div className="prcl-tp-cntnt mt-3">
                  <div className="row p-4">
                    <div className="col-3 mt-2 text-right">شرح نوع کالا:</div>
                    <div className="col-3 mt-2 text-right">{p.description}</div>
                    <div className="col-3 mt-2 text-right">
                      حداکثر طول مرسوله:
                    </div>
                    <div className="col-3 mt-2 text-right">{p.maxLength}</div>
                    <div className="col-3 mt-2 text-right">
                      حداکثر عرض مرسوله:
                    </div>
                    <div className="col-3 mt-2 text-right">{p.maxWidth}</div>
                    <div className="col-3 mt-2 text-right">
                      حداکثر ارتفاع مرسوله:
                    </div>
                    <div className="col-3 mt-2 text-right">{p.maxHeight}</div>
                    <div className="col-3 mt-2 text-right">
                      حداکثر وزن مرسوله:
                    </div>
                    <div className="col-3 mt-2 text-right">{p.maxWeight}</div>
                    <div className="col-3 mt-2 text-right">
                      حداقل ارزش مرسوله:
                    </div>
                    <div className="col-3 mt-2 text-right">
                      {p.minValue != null
                        ? p.minValue.replace(/\B(?=(\d{3})+(?!\d))/g, ",")
                        : ""}{" "}
                      ريال
                    </div>
                    <div className="col-3 mt-2 text-right">
                      حداکثر ارزش مرسوله:
                    </div>
                    <div className="col-3 mt-2 text-right">
                      {p.maxValue != null
                        ? p.maxValue.replace(/\B(?=(\d{3})+(?!\d))/g, ",")
                        : ""}{" "}
                      ريال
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
                props.showParcelTypeGroupFormToggle(event, false);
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
export default ShowParcelTypeForm;
