import React, { Component } from "react";
import "./VoiceOrders.css";
import ReactPaginate from "react-paginate";
import FetchData from "../../../shared/fetchData";
import VoiceOrder from "../../../components/VoiceOrder/VoiceOrder";
import Search from "../../../components/UI/Search/Search";
import DatePicker from "../../../components/UI/DatePicker/DatePicker";
import Button from "../../../components/UI/Button/Button";
import Input from "../../../components/UI/Input/Input";
import { updateObject } from "../../../shared/utility";
import { Redirect } from "react-router-dom";

class VoiceOrders extends Component {
  state = {
    orders: [],
    offset: 1,
    perPage: 3,
    pageCount: 0,
    total: 0,
    search: {
      voiceNumber: {
        elementType: "input",
        elementConfig: {
          type: "text",
          placeholder: "شماره سفارش",
        },
        validation: {
          required: false,
        },
        errorMessage: "",
        valid: true,
        value: "",
      },
      registerCellNumber: {
        elementType: "input",
        elementConfig: {
          type: "text",
          placeholder: "شماره همراه سفارش دهنده",
        },
        validation: {
          required: false,
        },
        errorMessage: "",
        valid: true,
        value: "",
      },
      registerName: {
        elementType: "input",
        elementConfig: {
          type: "text",
          placeholder: "نام سفارش دهنده",
        },
        validation: {
          required: false,
        },
        errorMessage: "",
        valid: true,
        value: "",
      },
      registerLastName: {
        elementType: "input",
        elementConfig: {
          type: "text",
          placeholder: "نام خانوادگی سفارش دهنده",
        },
        validation: {
          required: false,
        },
        errorMessage: "",
        valid: true,
        value: "",
      },
    },
    fromDate: "",
    toDate: "",
    registerOrder: false,
    voiceOrderId: "",
  };

  componentDidMount() {
    var info = {
      filter: {
        // "fromDate": "string",
        // "isConfirmed": "string",
        // "orderNumber": "string",
        // "toDate": "string",
        voiceNumber: null,
      },
      pl: this.state.perPage,
      pn: this.state.offset,
    };
    var raw = JSON.stringify(info);
    var url = "management/api/v1/orders/searchVoiceOrdersByFilter";
    FetchData(raw, url)
      .then((response) => response.json())
      .then((result) => {
        if (result.status == 0) {
          this.setState({ orders: result.voiceOrders });
          this.setState({
            total: result.count,
            pageCount: result.count / parseInt(this.state.perPage),
          });
        }
      })
      .catch((error) => console.log(error));
  }

  handlePageClick = (e) => {
    this.setState({ offset: e.selected + 1 });
    var info = {
      filter: {
        cellNumber:
          this.state.search.registerCellNumber.value !== ""
            ? this.state.search.registerCellNumber.value
            : null,
        fromDate: this.state.fromDate !== "" ? this.state.fromDate : null,
        lastName:
          this.state.search.registerLastName.value !== ""
            ? this.state.search.registerLastName.value
            : null,
        name:
          this.state.search.registerName.value !== ""
            ? this.state.search.registerName.value
            : null,
        toDate: this.state.toDate !== "" ? this.state.toDate : null,
        voiceNumber:
          this.state.search.voiceNumber.value !== ""
            ? "%" + this.state.search.voiceNumber.value + "%"
            : null,
      },
      pl: this.state.perPage,
      pn: e.selected + 1,
    };
    var raw = JSON.stringify(info);
    var url = "management/api/v1/orders/searchVoiceOrdersByFilter";
    FetchData(raw, url)
      .then((response) => response.json())
      .then((result) => {
        if (result.status == 0) {
          this.setState({ orders: result.voiceOrders });
          this.setState({
            pageCount: result.count / parseInt(this.state.perPage),
          });
        }
      })
      .catch((error) => console.log(error));
  };

  inputChangedHandler = (event, controlName) => {
    if (controlName == "registerCellNumber" && event.target.value.length > 11) {
    } else {
      const updatedControls = updateObject(this.state.search, {
        [controlName]: updateObject(this.state.search[controlName], {
          value: event.target.value,
        }),
      });
      this.setState({ search: updatedControls });
      this.setState({ loading: true });
    }
  };

  refresh = (event) => {
    var info = {
      filter: {
        voiceNumber: null,
      },
      pl: this.state.perPage,
      pn: this.state.offset,
    };
    var raw = JSON.stringify(info);
    var url = "management/api/v1/orders/searchVoiceOrdersByFilter";
    FetchData(raw, url)
      .then((response) => response.json())
      .then((result) => {
        if (result.status == 0) {
          this.setState({ orders: result.voiceOrders });
          const search = this.state.search;
          for (let key in search) {
            search[key].value = "";
          }
          this.setState({
            search: search,
            pageCount: result.count / parseInt(this.state.perPage),
          });
        }
      })
      .catch((error) => console.log(error));
  };
  search = (event) => {
    this.setState({ loading: true });
    this.setState({ offset: 1 });
    var info = {
      filter: {
        cellNumber:
          this.state.search.registerCellNumber.value !== ""
            ? this.state.search.registerCellNumber.value
            : null,
        fromDate: this.state.fromDate !== "" ? this.state.fromDate : null,
        lastName:
          this.state.search.registerLastName.value !== ""
            ? this.state.search.registerLastName.value
            : null,
        name:
          this.state.search.registerName.value !== ""
            ? this.state.search.registerName.value
            : null,
        toDate: this.state.toDate !== "" ? this.state.toDate : null,
        voiceNumber:
          this.state.search.voiceNumber.value !== ""
            ? "%" + this.state.search.voiceNumber.value + "%"
            : null,
      },
      pl: this.state.perPage,
      pn: "1",
    };
    var raw = JSON.stringify(info);
    var url = "management/api/v1/orders/searchVoiceOrdersByFilter";
    FetchData(raw, url)
      .then((response) => response.json())
      .then((result) => {
        if (result.status == 0) {
          this.setState({ orders: result.voiceOrders });
          this.setState({
            pageCount: result.count / parseInt(this.state.perPage),
            loading: false,
          });
        }
      })
      .catch((error) => this.setState({ loading: false }));
  };

  getVoiceInfo = (event, id) => {
    var raw = JSON.stringify({ voiceOrder: { id: id } });
    var url = "management/api/v1/orders/getVoiceOrderAccountToken";
    FetchData(raw, url)
      .then((response) => response.json())
      .then((result) => {
        var raw = JSON.stringify({ voiceOrder: { id: id }, voiceOrderId: id });
        var url = "api/v1/orders/getVoiceOrderInfo";
        FetchData(raw, url)
          .then((response) => response.json())
          .then((result) => {
            if (result.status == 0) {
              const orders = this.state.orders;
              const order = orders.filter((o) => o.id == id)[0];
              order.voice = result.voiceOrder.voice;
              this.setState({ orders: orders });
            }
          });
      })
      .catch((error) => console.log(error));
  };

  registerOrder = (event, id) => {
    this.setState({ registerOrder: true, voiceOrderId: id });
  };

  changeFromDate = (unix, formatted) => {
    this.setState({ fromDate: formatted });
  };
  changeToDate = (unix, formatted) => {
    this.setState({ toDate: formatted });
  };

  render() {
    const path = "/Register-Order?" + "voiceOrderId=" + this.state.voiceOrderId;
    const registerOrder =
      this.state.registerOrder === true ? <Redirect to={path} /> : "";
    let orderList =
      this.state.orders !== null && this.state.orders.length !== 0
        ? this.state.orders.map((o) => {
            return (
              <div>
                <VoiceOrder
                  showVoice={false}
                  registerOrder={this.registerOrder}
                  getVoiceInfo={this.getVoiceInfo}
                  order={o}
                />
              </div>
            );
          })
        : "";

    const formElementsArray = [];
    for (let key in this.state.search) {
      formElementsArray.push({
        id: key,
        config: this.state.search[key],
      });
    }
    let form = formElementsArray.map((formElement) => {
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
          search={true}
          col="4 mt-1"
          changed={(event) => this.inputChangedHandler(event, formElement.id)}
        />
      );
    });
    form = (
      <div className="row justify-content-center">
        <div className="voice-orders-search">
          <div className="row pl-4 mb-2" dir="ltr" style={{ height: "0px" }}>
            <Button btnType="Refresh" clicked={this.refresh}></Button>
          </div>
          <div className="row pt-4 ">
            <div className="Dates">
              <div className="col-md-6 mt-1">
                <DatePicker
                  value={this.state.fromDate}
                  placeHolder="از تاریخ"
                  change={this.changeFromDate}
                />
              </div>
              <div className="col-md-6 mt-1">
                <DatePicker
                  value={this.state.toDate}
                  placeHolder="تا تاریخ"
                  change={this.changeToDate}
                />
              </div>
            </div>
            {form}
          </div>
          <div className="row pl-3 mt-2" dir="ltr">
            <Button btnType="Search" clicked={this.search}>
              جستجو
            </Button>
          </div>
        </div>
      </div>
    );
    return (
      <div>
        {registerOrder}
        <Search form={form} />
        {orderList}
        {this.state.orders != null && this.state.orders.length != 0 ? (
          <div className="row justify-content-center">
            <ReactPaginate
              previousLabel={"→قبلی"}
              nextLabel={"بعدی←"}
              forcePage={
                this.state.offset >= 0
                  ? this.state.offset - 1
                  : this.state.offset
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
        ) : (
          ""
        )}
      </div>
    );
  }
}

export default VoiceOrders;
