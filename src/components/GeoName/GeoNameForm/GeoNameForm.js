import React, { Component } from "react";
import { Row, Col } from "reactstrap";
import "./GeoNameForm.css";
import Input from "../../../components/UI/Input/Input";
import { updateObject, checkValidity } from "../../../shared/utility";
import Button from "../../../components/UI/Button/Button";
import FetchData from "../../../shared/fetchData";
import Select from "../../UI/Select/Select";

class GeoNameForm extends Component {
  state = {
    geoTypes: ["CTR", "PRV", "CTY", "RGN"],
    geoType: "CTR",
    geoName: {
      name: {
        elementType: "input",
        elementConfig: {
          type: "text",
          placeholder: "نام",
        },
        validation: {
          required: true,
        },
        errorMessage: "فیلد اجباری",
        valid: true,
        value: "",
      },
    },
    latLng: {
      latitude: {
        elementType: "input",
        elementConfig: {
          type: "text",
          placeholder: "طول جغرافیایی",
        },
        validation: {
          required: true,
        },
        errorMessage: "فیلد اجباری",
        valid: true,
        value: "",
      },
      longitude: {
        elementType: "input",
        elementConfig: {
          type: "text",
          placeholder: "عرض جغرافیایی",
        },
        validation: {
          required: true,
        },
        errorMessage: "فیلد اجباری",
        valid: true,
        value: "",
      },
    },
    geoNameInfo: "",
    geoNameInfo: "",
    countries: [],
    country: "",
    proviances: [],
    proviance: "",
    cities: [],
    city: "",
    isUpdate: false,
    supportFirstMile: "0",
    validCountry: true,
    validProviance: true,
    validCity: true,
    rerender: true,
  };

  componentWillMount() {
    console.log(this.props);
    var info = {
      geoName: {
        type: "CTR",
      },
      pl: "249",
      pn: "1",
    };
    var raw = JSON.stringify(info);
    var url = "management/api/v1/geonames/getGeoNames";
    FetchData(raw, url)
      .then((response) => response.json())
      .then((result) => {
        this.setState({ countries: result.geoNames });
        var info1 = {
          geoName: {
            type: "PRV",
          },
          pl: "30",
          pn: "1",
        };
        var raw1 = JSON.stringify(info1);
        var url1 = "management/api/v1/geonames/getGeoNames";
        FetchData(raw1, url1)
          .then((response) => response.json())
          .then((result) => {
            this.setState({ proviances: result.geoNames });
            if (this.props.isUpdate == true) {
              if (this.props.country != "" && this.props.country != undefined) {
                const cntry = result.geoNames?.filter(
                  (p) => p.id === this.props.geoName.parentId
                );
                this.setState({
                  country: {
                    value: this.props.country.id,
                    label: this.props.country.description,
                  },
                });
              }
            }
          })
          .catch((error) => console.log(error));
      })
      .catch((error) => console.log(error));
    if (this.props.isUpdate == true) {
      if (this.props.country != "" && this.props.country != undefined) {
        this.setState({
          country: {
            value: this.props.country.id,
            label: this.props.country.description,
          },
        });
      }
      if (this.props.proviance != "" && this.props.proviance != undefined) {
        this.setState({
          proviance: {
            value: this.props.proviance.id,
            label: this.props.proviance.description,
          },
        });
      }
      if (this.props.city != "" && this.props.city != undefined) {
        this.setState({
          city: {
            value: this.props.city.id,
            label: this.props.city.description,
          },
        });
      }
      const geoName = this.state.geoName;
      geoName.name.value = this.props.geoName.description;
      this.setState({
        geoName: geoName,
        geoType: this.props.geoName.type,
        geoNameInfo: this.props.geoName,
      });
      // this.setState({ rerender: !rerender })
    }
    this.setState({
      countries: this.props.countries,
      proviances: this.props.proviances,
      cities: this.props.cities,
      isUpdate: this.props.isUpdate,
    });
  }

  geoTypeChange = (event, type) => {
    this.setState({ geoType: type });
    var info = {
      geoName: {
        type: "CTR",
      },
      pl: "500",
      pn: "1",
    };

    var raw = JSON.stringify(info);
    var url = "management/api/v1/geonames/getGeoNames";
    FetchData(raw, url)
      .then((response) => response.json())
      .then((result) => {
        this.setState({ countries: result.geoNames });
      })
      .catch((error) => console.log(error));
  };

  inputChangedHandler = (event, controlName) => {
    const updatedControls = updateObject(this.state.geoName, {
      [controlName]: updateObject(this.state.geoName[controlName], {
        value: event.target.value,
        valid: checkValidity(
          event.target.value,
          this.state.geoName[controlName].validation
        ),
      }),
    });
    this.setState({ geoName: updatedControls });
  };

  inputChangedHandlerLatLng = (event, controlName) => {
    const updatedControls = updateObject(this.state.latLng, {
      [controlName]: updateObject(this.state.latLng[controlName], {
        value: event.target.value,
        valid: checkValidity(
          event.target.value,
          this.state.latLng[controlName].validation
        ),
      }),
    });
    this.setState({ latLng: updatedControls });
  };

  editInsertGeoName = (event) => {
    let valid = true;
    let validCountry = true;
    let validProviance = true;
    let validCity = true;
    let parentId = "";
    let supportFirstMile = "";
    if (this.state.geoName.name.value == "") {
      valid = false;
      const geoName = this.state.geoName;
      geoName.name.valid = false;
      this.setState({ geoName });
    }
    if (this.state.geoType == "CTY" && this.state.latLng.latitude.value == "") {
      valid = false;
      const latLng = this.state.latLng;
      latLng.latitude.valid = false;
      this.setState({ latLng });
    }
    if (
      this.state.geoType == "CTY" &&
      this.state.latLng.longitude.value == ""
    ) {
      valid = false;
      const latLng = this.state.latLng;
      latLng.longitude.valid = false;
      this.setState({ latLng });
    }
    if (this.state.geoType == "PRV") {
      if (this.state.country == "") {
        validCountry = false;
        valid = false;
      } else {
        parentId = this.state.country.value;
      }
    } else if (this.state.geoType == "CTY") {
      supportFirstMile = this.state.supportFirstMile;
      if (this.state.proviance == "") {
        validProviance = false;
        valid = false;
      } else {
        parentId = this.state.proviance.value;
      }
    } else if (this.state.geoType == "RGN") {
      if (this.state.city == "") {
        validCity = false;
        valid = false;
      } else {
        parentId = this.state.city.value;
      }
    }
    if (valid == true) {
      if (this.state.isUpdate == true) {
        const geoName = this.state.geoNameInfo;
        var info = {
          geoName: {
            description: this.state.geoName.name.value,
            id: this.state.geoNameInfo.id,
            parentId: parentId,
            supportFirstMile: supportFirstMile,
            type: this.state.geoType,
            lat: this.state.latLng.latitude.value,
            lon: this.state.latLng.longitude.value,
          },
        };

        var raw = JSON.stringify(info);
        var url = "management/api/v1/geonames/updateGeoName";
        FetchData(raw, url)
          .then((response) => response.json())
          .then((result) => {
            if (result.status == 0) {
              this.props.closeModal();
              this.props.updateGeoNamesGrid();
            }
          })
          .catch((error) => console.log(error));
      } else {
        var info = {
          geoName: {
            description: this.state.geoName.name.value,
            id: this.state.geoNameInfo.id,
            parentId: parentId,
            supportFirstMile: supportFirstMile,
            type: this.state.geoType,
            lat: this.state.latLng.latitude.value,
            lon: this.state.latLng.longitude.value,
          },
        };

        var raw = JSON.stringify(info);
        console.log(raw);
        var url = "management/api/v1/geonames/insertGeoName";
        FetchData(raw, url)
          .then((response) => response.json())
          .then((result) => {
            if (result.status == 0) {
              this.props.closeModal();
              this.props.updateGeoNamesGrid();
            }
          })
          .catch((error) => console.log(error));
      }
    } else {
      this.setState({
        validCountry: validCountry,
        validProviance: validProviance,
        validCity: validCity,
      });
    }
  };
  changeCountry = (selectedOption) => {
    this.setState({ country: selectedOption });
    var info = {
      geoName: {
        type: "PRV",
        parentId: selectedOption.value,
      },
      pl: "500",
      pn: "1",
    };

    var raw = JSON.stringify(info);
    var url = "management/api/v1/geonames/getGeoNames";
    FetchData(raw, url)
      .then((response) => response.json())
      .then((result) => {
        this.setState({ proviances: result.geoNames });
      })
      .catch((error) => console.log(error));
  };
  changeProviance = (selectedOption) => {
    this.setState({ proviance: selectedOption });
    var info = {
      geoName: {
        type: "CTY",
        parentId: selectedOption.value,
      },
      pl: "500",
      pn: "1",
    };

    var raw = JSON.stringify(info);
    var url = "management/api/v1/geonames/getGeoNames";
    FetchData(raw, url)
      .then((response) => response.json())
      .then((result) => {
        this.setState({ cities: result.geoNames });
      })
      .catch((error) => console.log(error));
  };
  changeCity = (selectedOption) => {
    this.setState({ city: selectedOption });
  };
  changeFirstMile = (event) => {
    event.target.value == "0"
      ? this.setState({ supportFirstMile: "1" })
      : this.setState({ supportFirstMile: "0" });
  };

  render() {
    const selectCTRClass = this.state.validCountry
      ? "GeoSelectBox"
      : "GeoInvalidSelectBox";
    const selectPRVClass = this.state.validProviance
      ? "GeoSelectBox"
      : "GeoInvalidSelectBox";
    const selectCTYClass = this.state.validCity
      ? "GeoSelectBox"
      : "GeoInvalidSelectBox";
    const formElementsArray = [];
    for (let key in this.state.geoName) {
      formElementsArray.push({
        id: key,
        config: this.state.geoName[key],
      });
    }
    let form = formElementsArray.map((formElement) => {
      let className = "12";
      if (formElement.id == "comment") {
        className = "12";
      }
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
          changed={(event) => this.inputChangedHandler(event, formElement.id)}
        />
      );
    });
    const latElementsArray = [];
    for (let key in this.state.latLng) {
      latElementsArray.push({
        id: key,
        config: this.state.latLng[key],
      });
    }
    let formLat = latElementsArray.map((formElement) => {
      let className = "12";
      if (formElement.id == "comment") {
        className = "12";
      }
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
          changed={(event) =>
            this.inputChangedHandlerLatLng(event, formElement.id)
          }
        />
      );
    });
    let countries = [];
    if (this.state.countries != null && this.state.countries.length != 0) {
      let countryList = [...this.state.countries];
      countryList.map((b) => {
        countries.push({
          value: b.id,
          label: b.description,
        });
      });
    }
    const countryClass =
      this.state.geoType == "PRV" ||
      this.state.geoType == "CTY" ||
      this.state.geoType == "RGN"
        ? "fadeIn"
        : "fadeOut";
    let proviances = [];
    if (this.state.proviances != null && this.state.proviances.length != 0) {
      let provianceList = [...this.state.proviances];
      provianceList.map((b) => {
        proviances.push({
          value: b.id,
          label: b.description,
        });
      });
    }
    const provianceClass =
      this.state.geoType == "CTY" || this.state.geoType == "RGN"
        ? "GeoFadeIn"
        : "GeoFadeOut";
    let cities = [];
    if (this.state.cities != null && this.state.cities.length != 0) {
      let cityList = [...this.state.cities];
      cityList.map((b) => {
        cities.push({
          value: b.id,
          label: b.description,
        });
      });
    }
    const cityClass = this.state.geoType == "RGN" ? "GeoFadeIn" : "GeoFadeOut";
    const firstmileClass =
      this.state.geoType == "CTY" ? "GeoFadeIn" : "GeoFadeOut";
    return (
      <div>
        <Row className="h-50 justify-content-center row pr-4">
          <Col xs="12">
            <div className="GeoTypes">
              <label className="container small-container">
                کشور
                <input
                  checked={this.state.geoType === "CTR"}
                  type="radio"
                  value="CTR"
                  id="flexCheckDefault"
                  onChange={(event) => this.geoTypeChange(event, "CTR")}
                />
                <span className="checkmark"></span>
              </label>
              &ensp;&ensp;&ensp;
              <label className="container small-container">
                استان
                <input
                  type="radio"
                  checked={this.state.geoType === "PRV"}
                  value="PRV"
                  id="flexCheckDefault"
                  onChange={(event) => this.geoTypeChange(event, "PRV")}
                />
                <span className="checkmark"></span>
              </label>
              &ensp;&ensp;&ensp;
              <label className="container small-container">
                شهر
                <input
                  checked={this.state.geoType === "CTY"}
                  type="radio"
                  value="CTY"
                  id="flexCheckDefault"
                  onChange={(event) => this.geoTypeChange(event, "CTY")}
                />
                <span className="checkmark"></span>
              </label>
              &ensp;&ensp;&ensp;
              <label className="container small-container">
                منطقه جغرافیایی
                <input
                  type="radio"
                  checked={this.state.geoType === "RGN"}
                  value="RGN"
                  id="flexCheckDefault"
                  onChange={(event) => this.geoTypeChange(event, "RGN")}
                />
                <span className="checkmark"></span>
              </label>
            </div>
          </Col>
        </Row>
        <div className="col-12 mt-4">
          <Row xs={2}>
            <span className={countryClass}>
              <Select
                name="form-field-name"
                value={this.state.country}
                inModal={true}
                placeholder="کشور"
                options={countries}
                onChange={this.changeCountry}
                col="12"
                className={selectCTRClass}
              />
            </span>
            <span className={countryClass}>
              <Select
                name="form-field-name"
                value={this.state.proviance}
                inModal={true}
                placeholder="استان"
                options={proviances}
                onChange={this.changeProviance}
                col="12"
                className={selectPRVClass}
              />
            </span>
            <span className={countryClass}>
              <Select
                name="form-field-name"
                value={this.state.city}
                inModal={true}
                placeholder="شهر"
                options={cities}
                onChange={this.changeCity}
                col="12"
                className={selectCTYClass}
              />
            </span>
            <div className={[firstmileClass, "col-md-6 p-0"].join(" ")}>
              {formLat}
            </div>
            <div className="GeoFadeIn">{form}</div>
            <div className={[firstmileClass, "col-md-6"].join(" ")}>
              <input
                type="checkbox"
                value={this.state.supportFirstMile}
                onChange={this.changeFirstMile}
              ></input>
              &ensp;&ensp;&ensp;<lable>قابلیت جمع آوری</lable>
            </div>
          </Row>
        </div>
        <div className="row justify-content-center">
          <Button btnType="Success" clicked={this.editInsertGeoName}>
            ثبت
          </Button>
        </div>
      </div>
    );
  }
}

export default GeoNameForm;
