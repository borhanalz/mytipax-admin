import React, { useState, useEffect } from "react";
import "./Parcel.css";
import { Row, Col } from "reactstrap";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faBox, faEnvelope } from "@fortawesome/free-solid-svg-icons";
import Select from "../../../UI/Select/Select";
import FetchData from "../../../../shared/fetchData";

const Parcel = (props) => {
  const [packageTypes, setPackageTypes] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    setLoading(true);
    var raw = JSON.stringify({});
    var url = "management/api/v1/configurations/getPackageTypes";
    FetchData(raw, url)
      .then((response) => response.json())
      .then((result) => {
        setLoading(false);
        setPackageTypes(result.packageTypes);
      })
      .catch((error) => setLoading(false));
  }, []);

  const parcelType = props.parcel.parcelType;
  const parcel = props.parcel;
  let inputs = "";
  {
    parcelType == "PACKAGE"
      ? (inputs = (
          <Col xs="8">
            <Row>
              <Col xs="4">
                <div className="col-md-12 mb-3">
                  <div className="floatLabel">
                    <input readOnly={true} name="count" value={parcel.count} />
                    <label
                      htmlFor={parcel.count}
                      className="floatLabelWhenValue"
                    >
                      تعداد:
                    </label>
                  </div>
                </div>
              </Col>
              <Col xs="4">
                <div className="col-md-12 mb-3">
                  <div className="floatLabel">
                    <input readOnly={true} name="count" value={parcel.weight} />
                    <div className="Unit" htmlFor={parcel.weight}>
                      kg
                    </div>
                    <label
                      htmlFor={parcel.weight}
                      className="floatLabelWhenValue"
                    >
                      وزن:
                    </label>
                  </div>
                </div>
              </Col>
              <Col xs="4">
                <div className="col-md-12 mb-3">
                  <div className="floatLabel">
                    <input readOnly={true} name="count" value={parcel.value} />
                    <div className="Unit" htmlFor={parcel.value}>
                      تومان
                    </div>
                    <label
                      htmlFor={parcel.value}
                      className="floatLabelWhenValue"
                    >
                      ارزش:
                    </label>
                  </div>
                </div>
              </Col>
              <Col xs="4">
                <div className="col-md-12 mb-3">
                  <div className="floatLabel">
                    <input readOnly={true} name="count" value={parcel.length} />
                    <div className="ParcelUnit" htmlFor={parcel.length}>
                      cm
                    </div>
                    <label
                      htmlFor={parcel.length}
                      className="floatLabelWhenValue"
                    >
                      طول:
                    </label>
                  </div>
                </div>
              </Col>
              <Col xs="4">
                <div className="col-md-12 mb-3">
                  <div className="floatLabel">
                    <input readOnly={true} name="count" value={parcel.width} />
                    <div className="Unit" htmlFor={parcel.width}>
                      cm
                    </div>
                    <label
                      htmlFor={parcel.width}
                      className="floatLabelWhenValue"
                    >
                      عرض:
                    </label>
                  </div>
                </div>
              </Col>
              <Col xs="4">
                <div className="col-md-12 mb-3">
                  <div className="floatLabel">
                    <input readOnly={true} name="count" value={parcel.height} />
                    <div className="Unit" htmlFor={parcel.height}>
                      cm
                    </div>
                    <label
                      htmlFor={parcel.height}
                      className="floatLabelWhenValue"
                    >
                      ارتفاع:
                    </label>
                  </div>
                </div>
              </Col>
            </Row>
          </Col>
        ))
      : (inputs = (
          <Col xs="8">
            <Row>
              <Col xs="4">
                <div className="col-md-12 mb-3">
                  <div className="floatLabel">
                    <input readOnly={true} name="count" value={parcel.count} />
                    <label
                      htmlFor={parcel.count}
                      className="floatLabelWhenValue"
                    >
                      تعداد:
                    </label>
                  </div>
                </div>
              </Col>
              <Col xs="4">
                <div className="col-md-12 mb-3">
                  <div className="floatLabel">
                    <input readOnly={true} name="count" value={parcel.weight} />
                    <div className="Unit" htmlFor={parcel.weight}>
                      kg
                    </div>
                    <label
                      htmlFor={parcel.weight}
                      className="floatLabelWhenValue"
                    >
                      وزن:
                    </label>
                  </div>
                </div>
              </Col>
              <Col xs="4">
                <div className="col-md-12 mb-3">
                  <div className="floatLabel">
                    <input readOnly={true} name="count" value={parcel.value} />
                    <div className="Unit" htmlFor={parcel.value}>
                      تومان
                    </div>
                    <label
                      htmlFor={parcel.value}
                      className="floatLabelWhenValue"
                    >
                      ارزش:
                    </label>
                  </div>
                </div>
              </Col>
            </Row>
          </Col>
        ));
  }
  const type = [];
  if (packageTypes.length != 0) {
    const pType = packageTypes.filter(
      (p) => p.jetId == props.parcel.packageJetId
    );
    type.push({ value: pType[0].jetId, label: pType[0].caption });
  }
  let packageValue = {};
  if (type.length != 0) {
    packageValue = type[0];
  }
  let packages =
    parcelType === "PACKAGE" ? (
      <Row className="h-50">
        <Col xs="12">
          <div className="PackageTypesCntnr">
            <Select
              className="ParcelSelectBox"
              name="package_type"
              value={packageValue}
              placeholder="بسته بندی"
              options={type}
              // onChange={packageTypeChange}
            />
          </div>
        </Col>
      </Row>
    ) : (
      ""
    );
  const content = (
    <Row className="mt-2">
      <Col xs="4">
        <Row className="h-50 justify-content-center row pr-4">
          <Col xs="12">
            <div className="ParcelTypeCntnr">
              <FontAwesomeIcon icon={faBox} className="ParcelIcon" />
              &ensp;&ensp;&ensp;
              <label className="container">
                بسته
                <input
                  checked={parcelType === "PACKAGE"}
                  type="radio"
                  value="PACKAGE"
                  id="flexCheckDefault"
                />
                <span className="checkmark"></span>
              </label>
              &ensp;&ensp;&ensp;
              <FontAwesomeIcon icon={faEnvelope} className="ParcelIcon" />
              &ensp;&ensp;&ensp;
              <label className="container">
                پاکت
                <input
                  type="radio"
                  checked={parcelType === "ENVELOPE"}
                  value="ENVELOPE"
                  id="flexCheckDefault"
                />
                <span className="checkmark"></span>
              </label>
            </div>
          </Col>
        </Row>
        {packages}
      </Col>
      {inputs}
    </Row>
  );

  return <div className="FavParcel">{content}</div>;
};

export default Parcel;
