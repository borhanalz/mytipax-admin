import React, { Component } from "react";
import { updateObject, checkValidity } from "../../../shared/utility";
import "./ParcelForm.css";
import Parcel from "../../Order/Parcel/Parcel";
import FetchData from "../../../shared/fetchData";
import Input from "../../UI/Input/Input";
import Button from "../../UI/Button/Button";

class ParcelForm extends Component {
  state = {
    parcel: [
      {
        index: {
          id: 0,
          show: false,
        },
        parcelType: {
          value: "PACKAGE",
          show: false,
        },
        count: {
          elementConfig: {
            type: "text",
            placeholder: "تعداد",
          },
          value: "",
          valid: true,
          validation: {
            required: true,
          },
          errorMessage: "فیلد اجباری",
          max: 30,
          parcel: true,
          envelope: true,
          show: true,
        },
        weight: {
          elementConfig: {
            type: "text",
            placeholder: "وزن",
            unit: "kg",
          },
          value: "",
          valid: true,
          validation: {
            required: true,
            max: "",
          },
          errorMessage: "فیلد اجباری",
          max: "",
          parcel: true,
          envelope: true,
          show: true,
        },
        value: {
          elementConfig: {
            type: "text",
            placeholder: "ارزش",
            unit: "تومان",
          },
          value: "",
          valid: true,
          validation: {
            required: true,
          },
          errorMessage: "فیلد اجباری",
          max: "",
          parcel: true,
          envelope: true,
          show: true,
        },
        length: {
          elementConfig: {
            type: "text",
            placeholder: "طول",
            unit: "cm",
          },
          value: "",
          valid: true,
          validation: {
            required: true,
          },
          errorMessage: "فیلد اجباری",
          max: "",
          parcel: true,
          envelope: false,
          show: true,
        },
        width: {
          elementConfig: {
            type: "text",
            placeholder: "عرض",
            unit: "cm",
          },
          value: "",
          valid: true,
          validation: {
            required: true,
          },
          errorMessage: "فیلد اجباری",
          max: "",
          parcel: true,
          envelope: false,
          show: true,
        },
        height: {
          elementConfig: {
            type: "text",
            placeholder: "ارتفاع",
            unit: "cm",
          },
          value: "",
          valid: true,
          validation: {
            required: true,
          },
          errorMessage: "فیلد اجباری",
          max: "",
          parcel: true,
          envelope: false,
          show: true,
        },
        packageType: {
          value: {
            value: "42d88537-a5d5-4cbf-b21f-d92cfd466637",
            label: "نیازی به بسته بندی ندارم",
          },
          valid: true,
          elementConfig: {
            placeholder: "نوع بسته بندی",
          },
          validation: {
            required: true,
          },
          errorMessage: "فیلد اجباری",
        },
      },
    ],
    parcelName: "",
    parcelTypes: ["PACKAGE", "ENVELOPE"],
    packageTypes: [],
    displayName: {
      name: {
        elementConfig: {
          type: "text",
          placeholder: "عنوان",
        },
        value: "",
        valid: true,
        validation: {
          required: true,
        },
        errorMessage: "فیلد اجباری",
        max: "",
        parcel: true,
        envelope: false,
        show: true,
      },
    },
    isEdit: false,
    favId: "",
  };

  componentWillMount() {
    if (this.props.parcel != "") {
      const parcels = this.props.parcel.parcels;
      let parcelList = [];
      for (let key in parcels) {
        const p = parcels[key];
        const pType = p.parcelType;
        parcelList.push({
          index: {
            id: key,
            show: false,
          },
          parcelType: {
            value: p.parcelType,
            show: false,
          },
          count: {
            elementConfig: {
              type: "text",
              placeholder: "تعداد",
            },
            value: p.count,
            valid: true,
            validation: {
              required: true,
            },
            errorMessage: "فیلد اجباری",
            max: "",
            parcel: true,
            envelope: true,
            show: true,
          },
          weight: {
            elementConfig: {
              type: "text",
              placeholder: "وزن",
              unit: "kg",
            },
            value: p.weight,
            valid: true,
            validation: {
              required: true,
            },
            errorMessage: "فیلد اجباری",
            max: "",
            parcel: true,
            envelope: true,
            show: true,
          },
          value: {
            elementConfig: {
              type: "text",
              placeholder: "ارزش",
              unit: "تومان",
            },
            value: p.value.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ","),
            valid: true,
            validation: {
              required: true,
            },
            errorMessage: "فیلد اجباری",
            max: "",
            parcel: true,
            envelope: true,
            show: true,
          },
          length: {
            elementConfig: {
              type: "text",
              placeholder: "طول",
              unit: "cm",
            },
            value: p.length,
            valid: true,
            validation: {
              required: true,
            },
            errorMessage: "فیلد اجباری",
            max: "",
            parcel: true,
            envelope: false,
            show: pType === "PACKAGE" ? true : false,
          },
          width: {
            elementConfig: {
              type: "text",
              placeholder: "عرض",
              unit: "cm",
            },
            value: p.width,
            valid: true,
            validation: {
              required: true,
            },
            errorMessage: "فیلد اجباری",
            max: "",
            parcel: true,
            envelope: false,
            show: pType === "PACKAGE" ? true : false,
          },
          height: {
            elementConfig: {
              type: "text",
              placeholder: "ارتفاع",
              unit: "cm",
            },
            value: p.height,
            valid: true,
            validation: {
              required: true,
            },
            errorMessage: "فیلد اجباری",
            max: "",
            parcel: true,
            envelope: false,
            show: pType === "PACKAGE" ? true : false,
          },
          packageType: {
            value: {
              value: "42d88537-a5d5-4cbf-b21f-d92cfd466637",
              label: "نیازی به بسته بندی ندارم",
            },
            valid: true,
            elementConfig: {
              placeholder: "نوع بسته بندی",
            },
            validation: {
              required: true,
            },
            errorMessage: "فیلد اجباری",
          },
        });
      }
      const displayName = this.state.displayName;
      displayName.name.value = this.props.parcel.displayName;
      this.setState({
        parcel: parcelList,
        displayName: displayName,
        isEdit: true,
        favId: this.props.parcel.id,
      });
    }
    var pRaw = JSON.stringify({});
    var pUrl = "management/api/v1/configurations/getPackageTypes";
    FetchData(pRaw, pUrl)
      .then((response) => response.json())
      .then((result) => {
        this.setState({ packageTypes: result.packageTypes });
      })
      .catch((error) => console.log("error", error));
  }

  inputchangeHandler = (event, id, name) => {
    let val = event.target.value.toString().replace(/[^0-9]/g, "");
    let value =
      name == "value"
        ? val.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",")
        : val;
    const index = id.id;
    const parcels = [...this.state.parcel];
    let parcel = parcels.filter((pr) => pr.index.id === index)[0];
    const updatedControls = updateObject(parcel, {
      [name]: updateObject(parcel[name], {
        value: value,
        valid: checkValidity(event.target.value, parcel[name].validation),
      }),
    });
    if (name === "weight") {
      updatedControls[name].validation.max =
        parcel.parcelType.value === "ENVELOPE" ? 3 : 30;
      updatedControls[name].errorMessage =
        parcel.parcelType.value === "ENVELOPE"
          ? "وزن حداکثر ۳ کیلو گرم برای هر پاکت"
          : "وزن حداکثر ۳۰ کیلو گرم برای هر بسته";
      if (parcel.parcelType.value === "ENVELOPE") {
        updatedControls[name].valid = event.target.value > 3 ? false : true;
      } else {
        updatedControls[name].valid = event.target.value > 30 ? false : true;
      }
    }
    if (name === "length" || name === "width" || name === "height") {
      // if (this.state.parcel['length'].value !== '' &&
      //     this.state.parcel['width'].value !== '' &&
      //     this.state.parcel['height'].value !== '') {
      // var url = 'management/api/v1/contacts/searchContacts'
      // var raw = JSON.stringify({
      //     "o": "string",
      //     "ob": "string",
      //     "pl": "10",
      //     "pn": "1",
      //     "searchText1": event.target.value,
      //     "token": token,
      // })
      // FetchData(raw, url).then(response => response.json())
      //     .then(result => {
      //         this.setState({ contacts: result.contacts })
      //     })
      // }
    }
    parcels[index] = updatedControls;
    this.setState({ parcel: parcels });
  };
  changeParcelType = (event, id, name) => {
    const index = id;
    const parcels = [...this.state.parcel];
    let parcel = parcels.filter((pr) => pr.index.id === index)[0];
    const updatedControls = updateObject(parcel, {
      ["parcelType"]: updateObject(parcel["parcelType"], {
        value: name,
        valid: true,
      }),
      ["length"]: updateObject(parcel["length"], {
        show: name === "ENVELOPE" ? false : true,
        value: "",
        valid: true,
      }),
      ["width"]: updateObject(parcel["width"], {
        show: name === "ENVELOPE" ? false : true,
        value: "",
        valid: true,
      }),
      ["height"]: updateObject(parcel["height"], {
        show: name === "ENVELOPE" ? false : true,
        value: "",
        valid: true,
      }),
      ["count"]: updateObject(parcel["count"], {
        value: "",
        valid: true,
      }),
      ["weight"]: updateObject(parcel["weight"], {
        value: "",
        valid: true,
      }),
      ["value"]: updateObject(parcel["value"], {
        value: "",
        valid: true,
      }),
    });
    updatedControls["weight"].validation.max = name === "ENVELOPE" ? 3 : 30;
    if (
      updatedControls["weight"].value !== null &&
      updatedControls["weight"].value !== ""
    ) {
      updatedControls["weight"].errorMessage =
        name === "ENVELOPE"
          ? "وزن حداکثر ۳ کیلو گرم برای هر پاکت"
          : "وزن حداکثر ۳۰ کیلو گرم برای هر بسته";
    }
    parcels[index] = updatedControls;
    console.log(updatedControls);
    this.setState({ parcel: parcels });
  };
  copyParcelHandler = (event, id) => {
    let lastIndex = 0;
    this.state.parcel.map((p) => {
      if (p.index.id > lastIndex) {
        lastIndex = p.index.id;
      }
    });
    const updatedControls = updateObject(this.state.parcel, {
      [id]: updateObject(this.state.parcel[id], {
        index: {
          id: parseInt(lastIndex) + 1,
          show: false,
        },
      }),
    });
    const parcel = [...this.state.parcel, updatedControls[id]];
    this.setState({ parcel });
  };

  removeParcelHandler = (event, id) => {
    const items = this.state.parcel.filter((p) => p.index.id !== id);
    items.map((p) => {
      if (p.index.id > id) {
        p.index.id = p.index.id - 1;
      }
    });
    this.setState({ parcel: items });
  };
  packageTypeChangeHandler = (id, selectedOption) => {
    const { parcel } = this.state;
    let prc = parcel[id];
    prc.packageType.value = selectedOption;
    parcel[id] = prc;
    this.setState({ parcel });
  };

  addEditParcel = (event) => {};
  inputDisplayNameHandler = (event, controlName) => {
    const updatedControls = updateObject(this.state.displayName, {
      [controlName]: updateObject(this.state.displayName[controlName], {
        value: event.target.value,
        valid: checkValidity(
          event.target.value,
          this.state.displayName[controlName].validation
        ),
        errorMessage:
          this.state.displayName[controlName].elementConfig.placeholder +
          " صحیح نیست",
      }),
    });
    this.setState({ displayName: updatedControls });
  };

  addEditParcel = (event) => {
    const parcelsInfo = [];
    let valid = true;

    const displayName = this.state.displayName;
    for (let key in displayName) {
      if (displayName[key].value == "") {
        displayName[key].valid = false;
        valid = false;
      }
    }

    const parcel = [...this.state.parcel];
    parcel.map((pr) => {
      for (let key in pr) {
        if (pr[key].show === true) {
          if (pr[key].value === "") {
            valid = false;
            pr[key].valid = false;
          }
        }
      }
    });
    if (valid == true && this.state.isEdit == false) {
      const parcel = [...this.state.parcel];
      let packageJetId = "42d88537-a5d5-4cbf-b21f-d92cfd466637";
      const parcelList = parcel.map((pr) => {
        if (
          pr["packageType"].value.value !== null &&
          pr["packageType"].value.value !== ""
        ) {
          packageJetId = pr["packageType"].value.value;
        }

        parcelsInfo.push({
          count: pr["count"].value,
          height: pr["height"].value,
          length: pr["length"].value,
          needPacking: "1",
          packageJetId: packageJetId,
          packageJetId: pr["packageType"].value.value,
          parcelType: pr["parcelType"].value,
          value: pr["value"].value.toString().replace(/[^0-9]/g, ""),
          weight: pr["weight"].value,
          width: pr["width"].value,
        });
      });
      const token = sessionStorage.getItem("token");
      var raw = JSON.stringify({
        favouriteParcel: {
          displayName: this.state.displayName.name.value,
          parcels: parcelsInfo,
        },
        token: token,
      });
      var url = "management/api/v1/parcels/insertFavouriteParcel";
      FetchData(raw, url)
        .then((response) => response.json())
        .then((result) => {
          console.log(raw);
          if (result.status == 0) {
            this.props.closeModal();
          }
        })
        .catch((error) => console.log("error", error));
    } else {
      this.setState({ parcel: parcel, displayName: displayName });
    }
  };

  render() {
    let packageTypes = [];
    let packageTypeList = [...this.state.packageTypes];
    packageTypeList.map((packageType) => {
      packageTypes.push({
        value: packageType.jetId,
        label: packageType.caption,
      });
    });
    let parcel = "";
    let parcelType = "";
    let parcels = [...this.state.parcel];
    parcel = parcels.map((p) => {
      parcelType = p.parcelType.value;
      for (let key in p) {
        if (p[key].parcel === true) {
          return (
            <div className="row justify-content-center mt-4 pb-3">
              <div className="ParcelFormCntnr">
                <Parcel
                  key={key}
                  inputchange={this.inputchangeHandler}
                  parcelTypeChange={this.changeParcelType}
                  copyParcel={this.copyParcelHandler}
                  removeParcel={this.removeParcelHandler}
                  index={p.index}
                  parcelInfo={p}
                  packageType={p.packageType.value}
                  packageTypes={packageTypes}
                  packageTypeChange={this.packageTypeChangeHandler}
                  submit={this.addEditParcel}
                />
              </div>
            </div>
          );
        }
      }
    });
    const elementsArray = [];
    for (let key in this.state.displayName) {
      elementsArray.push({
        id: key,
        config: this.state.displayName[key],
      });
    }
    let name = elementsArray.map((formElement) => {
      return (
        <div className="row w-100">
          <Input
            key={formElement.id}
            elementType={formElement.config.elementType}
            elementConfig={formElement.config.elementConfig}
            value={formElement.config.value}
            invalid={!formElement.config.valid}
            shouldValidate={formElement.config.validation}
            placeholder={formElement.config.placeholder}
            errorMessage={formElement.config.errorMessage}
            col="3"
            changed={(event) =>
              this.inputDisplayNameHandler(event, formElement.id)
            }
          />
        </div>
      );
    });
    return (
      <div className="row justify-content-center pb-3">
        {name}
        {parcel}
        <div className="row justify-content-center">
          <Button btnType="Success" clicked={this.addEditParcel}>
            ثبت
          </Button>
        </div>
      </div>
    );
  }
}

export default ParcelForm;
