import React, { Component } from "react";
import ReactPaginate from "react-paginate";
import FetchData from "../../shared/fetchData";
import "./GeoNames.css";
import GeoName from "../../components/GeoName/GeoName";
import GeoNameForm from "../../components/GeoName/GeoNameForm/GeoNameForm";
import Modal from "../../components/UI/Modal/Modal";
import Input from "../../components/UI/Input/Input";
import { updateObject, checkValidity } from "../../shared/utility";
import Button from "../../components/UI/Button/Button";
import Add from "@material-ui/icons/Add";
import Search from "../../components/UI/Search/Search";
import Select from "../../components/UI/Select/Select";

class GeoNames extends Component {
  state = {
    offset: 1,
    perPage: 3,
    pageCount: 0,
    geoNames: [],
    geoName: "",
    search: {
      text: {
        elementType: "input",
        elementConfig: {
          type: "text",
          placeholder: "نام",
        },
        validation: {},
        errorMessage: "فیلد اجباری",
        valid: true,
        value: "",
      },
    },
    countries: [],
    proviances: [],
    cities: [],
    country: "",
    proviance: "",
    isUpdate: false,
    geoNameId: "",
    geoTypes: [
      {
        value: "CTR",
        label: "کشور",
      },
      {
        value: "PRV",
        label: "استان",
      },
      {
        value: "CTY",
        label: "شهر",
      },
      {
        value: "RGN",
        label: "منطقه",
      },
    ],
    geoType: "",
  };

  componentDidMount() {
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
      })
      .catch((error) => console.log(error));
    var info = {
      geoName: {
        type: "PRV",
      },
      pl: "30",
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
    var info = {
      geoName: {
        type: "CTY",
      },
      pl: "30",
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

    var info = {
      pl: this.state.perPage,
      pn: this.state.offset,
    };
    var raw = JSON.stringify(info);
    var url = "management/api/v1/geonames/getGeoNames";
    FetchData(raw, url)
      .then((response) => response.json())
      .then((result) => {
        this.setState({
          pageCount: result.count / parseInt(this.state.perPage),
        });
        this.setState({ geoNames: result.geoNames });
      })
      .catch((error) => console.log(error));
  }

  refresh = (event) => {
    const search = this.state.search;
    for (let key in search) {
      search[key].value = "";
    }

    var info = {
      pl: this.state.perPage,
      pn: this.state.offset,
    };
    var raw = JSON.stringify(info);
    var url = "management/api/v1/geonames/getGeoNames";
    FetchData(raw, url)
      .then((response) => response.json())
      .then((result) => {
        this.setState({
          geoNames: result.geoNames,
          search: search,
          geoType: "",
        });
        this.setState({
          pageCount: result.count / parseInt(this.state.perPage),
        });
      })
      .catch((error) => console.log(error));
  };

  handlePageClick = (e) => {
    this.setState({ offset: e.selected + 1 });
    var info = {
      geoName: {
        type: this.state.geoType.value,
        description: this.state.search.text.value,
      },
      pl: this.state.perPage,
      pn: e.selected + 1,
    };
    var raw = JSON.stringify(info);
    var url = "management/api/v1/geonames/getGeoNames";
    FetchData(raw, url)
      .then((response) => response.json())
      .then((result) => {
        this.setState({
          geoNames: result.geoNames,
          pageCount: result.count / parseInt(this.state.perPage),
        });
      })
      .catch((error) => console.log(error));
  };

  editGeoName = (event, id) => {
    var info = {
      geoName: {
        id: id,
      },
    };
    var raw = JSON.stringify(info);
    var url = "management/api/v1/geonames/getGeoNameInfo";
    FetchData(raw, url)
      .then((response) => response.json())
      .then((result) => {
        this.setState({ geoName: result.geoName });

        const geoName = result.geoName;
        let country = "";
        let proviance = "";
        let city = "";
        if (geoName.type == "PRV") {
          country = this.state.countries.filter(
            (c) => c.id == geoName.parentId
          );
          this.setState({ country: country[0] });
        } else if (geoName.type == "CTY") {
          proviance = this.state.proviances.filter(
            (c) => c.id == geoName.parentId
          );
          country = this.state.countries.filter(
            (c) => c.id == proviance[0].parentId
          );
          this.setState({ proviance: proviance[0], country: country[0] });
        } else if (geoName.type == "RGN") {
          city = this.state.cities.filter((c) => c.id == geoName.parentId);
          proviance = this.state.proviances.filter(
            (c) => c.id == city[0].parentId
          );
          country = this.state.countries.filter(
            (c) => c.id == proviance[0].parentId
          );
          this.setState({
            city: city[0],
            proviance: proviance[0],
            country: country[0],
          });
        }
        this.setState({ isUpdate: true });
        this.refs.child.openModal();
      })
      .catch((error) => console.log(error));
  };
  changeStateGeoName = (event, id) => {
    this.setState({ geoNameId: id });
    this.refs.state.openModal();
  };
  changeStateSubmit = (event) => {
    var info = {
      geoName: {
        id: this.state.geoNameId,
      },
    };
    var raw = JSON.stringify(info);
    var url = "management/api/v1/geonames/changeGeoNameState";
    FetchData(raw, url)
      .then((response) => response.json())
      .then((result) => {
        this.refs.state.closeModal();
        var info = {
          pl: this.state.perPage,
          pn: this.state.offset,
        };
        var raw = JSON.stringify(info);
        var url = "management/api/v1/geonames/getGeoNames";
        FetchData(raw, url)
          .then((response) => response.json())
          .then((result) => {
            this.setState({
              pageCount: result.count / parseInt(this.state.perPage),
            });
            this.setState({ geoNames: result.geoNames });
          })
          .catch((error) => console.log(error));
      })
      .catch((error) => console.log(error));
  };
  addGeoName = (event) => {
    this.setState({ isUpdate: false });
    this.refs.child.openModal();
  };
  inputChangedHandler = (event, controlName) => {
    const updatedControls = updateObject(this.state.search, {
      [controlName]: updateObject(this.state.search[controlName], {
        value: event.target.value,
        valid: checkValidity(
          event.target.value,
          this.state.search[controlName].validation
        ),
      }),
    });
    this.setState({ search: updatedControls });
  };

  search = (event) => {
    this.setState({ loading: true });
    this.setState({ offset: 1 });
    var info = {
      geoName: {
        type: this.state.geoType.value,
        description: this.state.search.text.value,
      },
      pl: this.state.perPage,
      pn: "1",
    };
    var raw = JSON.stringify(info);
    var url = "management/api/v1/geonames/getGeoNames";
    FetchData(raw, url)
      .then((response) => response.json())
      .then((result) => {
        this.setState({
          pageCount: result.count / parseInt(this.state.perPage),
          loading: false,
        });
        this.setState({ geoNames: result.geoNames });
      })
      .catch((error) => this.setState({ loading: false }));
  };
  closeModal = (event) => {
    this.refs.child.closeModal();
  };
  afterCloseModal = (event) => {
    var info = {
      geoName: {
        type: this.state.geoType.value,
        description: this.state.search.text.value,
      },
      pl: this.state.perPage,
      pn: "1",
    };
    var raw = JSON.stringify(info);
    var url = "management/api/v1/geonames/getGeoNames";
    FetchData(raw, url)
      .then((response) => response.json())
      .then((result) => {
        this.setState({
          pageCount: result.count / parseInt(this.state.perPage),
          loading: false,
        });
        this.setState({ geoNames: result.geoNames });
      })
      .catch((error) => this.setState({ loading: false }));
  };
  changeGeoType = (selectedOption) => {
    this.setState({ geoType: selectedOption });
  };
  updateGeoNamesGrid = (event) => {};
  render() {
    let editForm =
      this.state.isUpdate == true ? (
        <div className="GeoNameModal">
          <GeoNameForm
            updateGeoNamesGrid={this.updateGeoNamesGrid}
            closeModal={this.closeModal}
            isUpdate={true}
            country={this.state.country}
            proviance={this.state.proviance}
            city={this.state.city}
            countries={this.state.countries}
            proviances={this.state.proviances}
            cities={this.state.cities}
            geoName={this.state.geoName}
          />
        </div>
      ) : (
        <div className="GeoNameModal">
          <GeoNameForm
            updateGeoNamesGrid={this.updateGeoNamesGrid}
            closeModal={this.closeModal}
            isUpdate={false}
          />
        </div>
      );

    let geoNames = "";
    if (this.state.geoNames != null && this.state.geoNames.length != 0) {
      geoNames = this.state.geoNames.map((g) => {
        return (
          <GeoName
            changeStateGeoName={(event) => this.changeStateGeoName(event, g.id)}
            editGeoName={(event) => this.editGeoName(event, g.id)}
            geoName={g}
          />
        );
      });
    }

    const formElementsArray = [];
    for (let key in this.state.search) {
      formElementsArray.push({
        id: key,
        config: this.state.search[key],
      });
    }
    let form = formElementsArray.map((formElement) => {
      let className = "3 mt-3";
      if (formElement.id == "comment") {
        className = "12 mt-3";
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
          search={true}
          changed={(event) => this.inputChangedHandler(event, formElement.id)}
        />
      );
    });

    const stateForm = (
      <div className="row justify-content-center">
        <div className="GeoNameModalState">
          <div className="row justify-content-center">
            آیا از تغییر وضعیت مطمئن هستید؟
          </div>
          <div className="row justify-content-center mt-5">
            <Button btnType="Success" clicked={this.changeStateSubmit}>
              ثبت
            </Button>
          </div>
        </div>
      </div>
    );

    form = (
      <div>
        <div className="row pl-4" dir="ltr" style={{ height: "0px" }}>
          <Button btnType="Refresh" clicked={this.refresh}></Button>
        </div>
        <div className="row small-geo-srch">
          {form}
          <div className="col-md-3 mt-3">
            <Select
              name="form-field-name"
              value={this.state.geoType}
              placeholder="نوع"
              options={this.state.geoTypes}
              onChange={this.changeGeoType}
              className="GeoNameSelectBox"
            />
          </div>
        </div>
        <div className="row pl-3 mt-3" dir="ltr">
          <Button btnType="Search" clicked={this.search}>
            جستجو
          </Button>
        </div>
      </div>
    );
    const permission = sessionStorage.getItem("permission");
    return (
      <div>
        <Search form={form} />
        {permission.includes != null && permission.includes("GEONAME_WRITE") ? (
          <div className="row justify-content-center mt-3 ml-3">
            <div className="GeoNameGeneralBtn">
              <div onClick={this.addGeoName} className="Add">
                <Add className="GeoNameIcon" />
              </div>
            </div>
          </div>
        ) : (
          ""
        )}
        {geoNames}
        <div className="row justify-content-center">
          <ReactPaginate
            previousLabel={"→قبلی"}
            nextLabel={"بعدی←"}
            forcePage={
              this.state.offset >= 0 ? this.state.offset - 1 : this.state.offset
            }
            breakLabel={"..."}
            breakClassName={"break-me"}
            pageCount={this.state.pageCount}
            marginPagesDisplayed={window.innerWidth > 700 ? 2 : 0}
            pageRangeDisplayed={window.innerWidth > 700 ? 5 : 0}
            onPageChange={this.handlePageClick}
            containerClassName="pagination"
            subContainerClassName={"pages pagination"}
            activeClassName={"active"}
          />
        </div>
        <Modal
          content={editForm}
          ref="child"
          closePermission={true}
          closeModal={(event) => this.afterCloseModal(event)}
        />
        <Modal
          content={stateForm}
          ref="state"
          closePermission={true}
          closeModal={(event) => this.afterCloseModal(event)}
        />
      </div>
    );
  }
}

export default GeoNames;
