import React, { Component } from "react";
import FetchData from "../../shared/fetchData";
import FinalOrder from "../../components/FinalOrder/FinalOrder";
import { updateObject } from "../../shared/utility";
import Input from "../../components/UI/Input/Input";
import "./FinalOrders.css";
import Button from "../../components/UI/Button/Button";
import DatePicker from "../../components/UI/DatePicker/DatePicker";
import TimePicker from "../../components/UI/TimePicker/TimePicker";
import Select from "../../components/UI/Select/Select";
import Modal from "../../components/UI/Modal/Modal";
import ReactPaginate from "react-paginate";
import Search from "../../components/UI/Search/Search";
import Spinner from "../../components/UI/Spinner/Spinner";
import * as FileSaver from "file-saver";
import * as XLSX from "xlsx";
import moment from "moment-jalaali";
import GridOn from "@material-ui/icons/GridOn";
import Dehaze from "@material-ui/icons/Dehaze";
import AssignOrder from "../../components/FinalOrder/OrderOperations/AssignOrder/AssignOrder";
import PickupOrder from "../../components/FinalOrder/OrderOperations/PickupOrder/PickupOrder";
import TahvilShobeOrder from "../../components/FinalOrder/OrderOperations/TahvilShobeOrder/TahvilShobeOrder";
import TahvilOrder from "../../components/FinalOrder/OrderOperations/TahvilOrder/TahvilOrder";
import MonitorOrder from "../../components/FinalOrder/OrderOperations/MonitorOrder/MonitorOrder";

class FinalOrders extends Component {
  state = {
    showParcels: true,
    loading: false,
    orders: [],
    search: {
      orderNumber: {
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
      senderName: {
        elementType: "input",
        elementConfig: {
          type: "text",
          placeholder: "نام فرستنده",
        },
        validation: {
          required: false,
        },
        errorMessage: "",
        valid: true,
        value: "",
      },
      senderLastName: {
        elementType: "input",
        elementConfig: {
          type: "text",
          placeholder: "نام خانوادگی فرستنده",
        },
        validation: {
          required: false,
        },
        errorMessage: "",
        valid: true,
        value: "",
      },
      senderCellNumber: {
        elementType: "input",
        elementConfig: {
          type: "text",
          placeholder: "شماره همراه فرستنده",
        },
        validation: {
          required: false,
        },
        errorMessage: "",
        valid: true,
        value: "",
      },
      receiverName: {
        elementType: "input",
        elementConfig: {
          type: "text",
          placeholder: "نام گیرنده",
        },
        validation: {
          required: false,
        },
        errorMessage: "",
        valid: true,
        value: "",
      },
      receiverLastName: {
        elementType: "input",
        elementConfig: {
          type: "text",
          placeholder: "نام خانوادگی گیرنده",
        },
        validation: {
          required: false,
        },
        errorMessage: "",
        valid: true,
        value: "",
      },
      receiverCellNumber: {
        elementType: "input",
        elementConfig: {
          type: "text",
          placeholder: "شماره همراه گیرنده",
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
    originBranch: "",
    originCity: "",
    originProviance: "",
    origimProviance: "",
    branches: [],
    originCities: [],
    originProviances: [],
    orderAssignStates: [
      {
        value: 1,
        label: "تخصیص شده",
      },
      {
        value: 0,
        label: "تخصیص نشده",
      },
    ],
    orderAssignState: "",
    orderStates: [],
    orderState: "",
    offset: 1,
    perPage: 10,
    perPageRow: 18,
    pageCount: 0,
    orderId: "",
    orderBranch: "",
    cancelReasons: [],
    cancelReason: "",
    reasonValid: true,
    exportExcel: [],
    showGrid: true,
    orderNumber: "",
    pickupFromDate: "",
    pickupToDate: "",
    pickupFromTime: "0:0",
    pickupToTime: "0:0",
  };

  componentWillMount() {
    const state = new URLSearchParams(window.location.search).get("state");
    let from = new URLSearchParams(window.location.search).get("from");
    let to = new URLSearchParams(window.location.search).get("to");
    let provianceURL = new URLSearchParams(window.location.search).get(
      "proviance"
    );
    if (provianceURL != null && provianceURL != "") {
      this.setState({ originProviance: JSON.parse(provianceURL) });
    }
    if (from !== null && from !== "") {
      this.setState({ fromDate: from, toDate: to });
    } else {
      from = moment(new Date()).locale("fa").format("jYYYY/jM/jD");
      to = moment(new Date()).locale("fa").format("jYYYY/jM/jD");
      this.setState({ fromDate: from, toDate: to });
    }
    let orderState = "";
    if (state != "" && state != null) {
      if (state == "1") {
        orderState = "TAEED";
        this.setState({ orderState: { value: "TAEED", label: "تایید مشتری" } });
      } else if (state == "2") {
        orderState = "TAKHSIS";
        this.setState({
          orderState: { value: "TAKHSIS", label: "تخصیص به پیک" },
        });
      } else if (state == "3") {
        orderState = "PICKUP";
        this.setState({
          orderState: { value: "PICKUP", label: "جمع آوری شده" },
        });
      } else if (state == "4") {
        orderState = "TAHVIL_SHOBE";
        this.setState({
          orderState: { value: "TAHVIL_SHOBE", label: "تحویل به شعبه مبدا" },
        });
      } else if (state == "5") {
        orderState = "TAHVIL";
        this.setState({
          orderState: { value: "TAHVIL", label: "تحویل به گیرنده" },
        });
      } else if (state == "6") {
        orderState = "CANCEL";
        this.setState({ orderState: { value: "CANCEL", label: "کنسل شده" } });
      }
    }
    var info = {
      filter: {
        orderState: "F",
        orderCycleState: orderState != "" ? orderState : null,
        originProvinceId:
          provianceURL != null && provianceURL != ""
            ? JSON.parse(provianceURL).value
            : null,
        fromDate: from != "" ? from : null,
        toDate: to != "" ? to : null,
      },
      pl: this.state.showGrid ? this.state.perPage : this.state.perPageRow,
      pn: this.state.offset,
    };
    this.setState({ loading: true });
    var raw = JSON.stringify(info);
    var url = "management/api/v1/orders/searchOrdersByFilter";
    FetchData(raw, url)
      .then((response) => response.json())
      .then((result) => {
        this.setState({
          pageCount:
            result.count /
            parseInt(
              this.state.showGrid ? this.state.perPage : this.state.perPageRow
            ),
        });
        this.setState({ orders: result.orders, loading: false });
      })
      .catch((error) => this.setState({ loading: false }));

    var ocInfo = {
      geoName: {
        type: "CTY",
      },
      pl: "1000",
      pn: "1",
    };
    var ocRaw = JSON.stringify(ocInfo);
    var ocUrl = "management/api/v1/geonames/getGeoNames";
    FetchData(ocRaw, ocUrl)
      .then((response) => response.json())
      .then((result) => {
        this.setState({ originCities: result.geoNames });
      })
      .catch((error) => console.log(error));
    var opInfo = {
      geoName: {
        type: "PRV",
      },
      pl: "1000",
      pn: "1",
    };
    var opRaw = JSON.stringify(opInfo);
    var opUrl = "management/api/v1/geonames/getGeoNames";
    FetchData(opRaw, opUrl)
      .then((response) => response.json())
      .then((result) => {
        this.setState({ originProviances: result.geoNames });
      })
      .catch((error) => console.log(error));
    var cInfo = {
      pl: "1000",
      pn: "1",
    };
    var cRaw = JSON.stringify(cInfo);
    var cUrl = "management/api/v1/orders/getBranches";
    FetchData(cRaw, cUrl)
      .then((response) => response.json())
      .then((result) => {
        this.setState({ branches: result.branches });
      })
      .catch((error) => console.log(error));
    var crInfo = {};
    var crRaw = JSON.stringify(crInfo);
    var crUrl = "management/api/v1/orders/getCancelReasons";
    FetchData(crRaw, crUrl)
      .then((response) => response.json())
      .then((result) => {
        this.setState({ cancelReasons: result.cancelReasons });
      })
      .catch((error) => console.log(error));

    var stInfo = {
      pl: "1000",
      pn: "1",
    };
    var stRaw = JSON.stringify(stInfo);
    var stUrl = "management/api/v1/orders/getOrderStates";
    FetchData(stRaw, stUrl)
      .then((response) => response.json())
      .then((result) => {
        this.setState({ orderStates: result.states });
      })
      .catch((error) => console.log(error));
  }

  inputChangedHandler = (event, controlName) => {
    if (
      (controlName == "registerCellNumber" ||
        controlName == "senderCellNumber" ||
        controlName == "receiverCellNumber") &&
      event.target.value.length > 11
    ) {
    } else {
      const updatedControls = updateObject(this.state.search, {
        [controlName]: updateObject(this.state.search[controlName], {
          value: event.target.value,
        }),
      });
      this.setState({ search: updatedControls });
    }
  };

  exportToCSV = (event) => {
    var branchIds = [];
    if (this.state.originBranch != null && this.state.originBranch != "") {
      branchIds = [this.state.originBranch.value];
    }
    var info = {
      filter: {
        branchIds,
        fromDate: this.state.fromDate != "" ? this.state.fromDate : null,
        pickupFromDate:
          this.state.pickupFromDate != "" ? this.state.pickupFromDate : null,
        pickupToDate:
          this.state.pickupToDate != "" ? this.state.pickupToDate : null,
        pickupFromTime:
          this.state.pickupFromTime != "" && this.state.pickupFromTime != "0:0"
            ? this.state.pickupFromTime
            : null,
        pickupToTime:
          this.state.pickupToTime != "" && this.state.pickupToTime != "0:0"
            ? this.state.pickupToTime
            : null,
        orderCycleState:
          this.state.orderState != null && this.state.orderState.value != ""
            ? this.state.orderState.value
            : null,
        orderNumber:
          this.state.search.orderNumber.value != ""
            ? "%" + this.state.search.orderNumber.value + "%"
            : null,
        orderState: "F",
        originCityId:
          this.state.originCity != null && this.state.originCity.value != ""
            ? this.state.originCity.value
            : null,
        originProvinceId:
          this.state.originProviance != null &&
          this.state.originProviance.value != ""
            ? this.state.originProviance.value
            : null,
        receiverCellNumber:
          this.state.search.receiverCellNumber.value != ""
            ? "%" + this.state.search.receiverCellNumber.value + "%"
            : null,
        receiverLastName:
          this.state.search.receiverLastName.value != ""
            ? "%" + this.state.search.receiverLastName.value + "%"
            : null,
        receiverName:
          this.state.search.receiverName.value != ""
            ? "%" + this.state.search.receiverName.value + "%"
            : null,
        registerCellNumber:
          this.state.search.registerCellNumber.value != ""
            ? "%" + this.state.search.registerCellNumber.value + "%"
            : null,
        registerLastName:
          this.state.search.registerLastName.value != ""
            ? "%" + this.state.search.registerLastName.value + "%"
            : null,
        registerName:
          this.state.search.registerName.value != ""
            ? "%" + this.state.search.registerName.value + "%"
            : null,
        senderCellNumber:
          this.state.search.senderCellNumber.value != ""
            ? "%" + this.state.search.senderCellNumber.value + "%"
            : null,
        senderLastName:
          this.state.search.senderLastName.value != ""
            ? "%" + this.state.search.senderLastName.value + "%"
            : null,
        senderName:
          this.state.search.senderName.value != ""
            ? "%" + this.state.search.senderName.value + "%"
            : null,
        toDate: this.state.toDate != "" ? this.state.toDate : null,
      },
      pl: "1048576",
      pn: "1",
    };
    this.setState({ loading: true });
    var raw = JSON.stringify(info);
    var url = "management/api/v1/orders/searchOrdersByFilter";
    FetchData(raw, url)
      .then((response) => response.json())
      .then((result) => {
        this.setState({ loading: false });
        if (result.status == 0) {
          let exportOrder = [];
          let count = 0;
          const order = result.orders.map((o) => {
            count++;
            let state = "";

            if (o.contractStateEnm == "TAEED") {
              state = "تایید مشتری";
            } else if (o.contractStateEnm == "TAKHSIS") {
              state = "تخصیص به پیک";
            } else if (o.contractStateEnm == "PICKUP") {
              state = "جمع آوری شده";
            } else if (o.contractStateEnm == "TAHVIL_SHOBE") {
              state = "تحویل به شعبه مبدا";
            } else if (o.contractStateEnm == "TAHVIL") {
              state = "تحویل شده";
            } else if (o.contractStateEnm == "CANCEL") {
              state = "کنسل شده";
            }
            let parcelInfo = "";
            for (let key in o.parcels) {
              const parcelType =
                o.parcels[key].parcelType == "PACKAGE" ? "بسته،" : "پاکت،";
              const dimentions =
                o.parcels[key].parcelType == "PACKAGE"
                  ? "به ابعاد " +
                    o.parcels[key].length +
                    "*" +
                    o.parcels[key].width +
                    "*" +
                    o.parcels[key].height
                  : "";
              parcelInfo =
                parcelInfo +
                o.parcels[key].count +
                "عدد" +
                parcelType +
                dimentions +
                "به وزن" +
                o.parcels[key].weight +
                "به ارزش" +
                o.parcels[key].value +
                "|";
            }
            exportOrder.push({
              ردیف: count,
              "شماره سفارش": o.orderNumber,
              "شماره قرارداد": o.trackNumber,
              وضعیت: o.contractState,
              "تاریخ ثبت": o.registerDate,
              "نام ثبت کننده": o.registerName + " " + o.registerLastName,
              "شماره همراه ثبت کننده": o.registerCellNumber,
              "نام فرستنده": o.senderName + " " + o.senderLastName,
              "شماره همراه فرستنده": o.senderCellNumber,
              "شهر فرستنده": o.originCityDescription,
              "آدرس فرستنده":
                o.originText +
                "-" +
                o.originTextDetail +
                "، پلاک" +
                o.originNo +
                "، طبقه" +
                o.originFloor +
                "، واحد" +
                o.originUnit,
              "نام گیرنده": o.receiverName + " " + o.receiverLastName,
              "شماره همراه گیرنده": o.receiverCellNumber,
              "شهر گیرنده": o.destinationCityDescription,
              "آدرس گیرنده":
                o.destinationText +
                "-" +
                o.destinationTextDetail +
                "، پلاک" +
                o.destinationNo +
                "، طبقه" +
                o.destinationFloor +
                "، واحد" +
                o.destinationUnit,
              "نام تیپاکس یار": o.courierInfo,
              "اطلاعات کالا": parcelInfo,
              "شعبه مبدا": o.originBranch,
              "تاریخ جمع آوری": o.pickupDate,
              "ساعت جمع آوری":
                o.pickupFromTime != null
                  ? o.pickupFromTime != null
                    ? o.pickupFromTime + "تا" + o.pickupToTime
                    : ""
                  : "",
              "وضعیت سفارش":
                o.canceled != null && o.canceled == "1"
                  ? "کنسل شده"
                  : "کنسل نشده",
              "دلیل کنسلی":
                o.canceled != null && o.canceled == "1" ? o.cancelReason : "-",
            });
          });

          const fileType =
            "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet;charset=UTF-8";
          const fileExtension = ".xlsx";
          const ws = XLSX.utils.json_to_sheet(exportOrder);
          const wb = { Sheets: { data: ws }, SheetNames: ["data"] };
          const excelBuffer = XLSX.write(wb, {
            bookType: "xlsx",
            type: "array",
          });
          const data = new Blob([excelBuffer], { type: fileType });
          FileSaver.saveAs(data, "Orders" + fileExtension);
        }
      })
      .catch((error) => this.setState({ loading: false }));
  };

  search = (evet) => {
    this.setState({ loading: true });
    this.setState({ offset: 1 });

    var branchIds = [];
    if (this.state.originBranch != null && this.state.originBranch != "") {
      branchIds = [this.state.originBranch.value];
    }
    var info = {
      filter: {
        branchIds,
        fromDate: this.state.fromDate != "" ? this.state.fromDate : null,
        pickupFromDate:
          this.state.pickupFromDate != "" ? this.state.pickupFromDate : null,
        pickupToDate:
          this.state.pickupToDate != "" ? this.state.pickupToDate : null,
        pickupFromTime:
          this.state.pickupFromTime != "" && this.state.pickupFromTime != "0:0"
            ? this.state.pickupFromTime
            : null,
        pickupToTime:
          this.state.pickupToTime != "" && this.state.pickupToTime != "0:0"
            ? this.state.pickupToTime
            : null,
        orderCycleState:
          this.state.orderState != null && this.state.orderState.value != ""
            ? this.state.orderState.value
            : null,
        orderNumber:
          this.state.search.orderNumber.value != ""
            ? "%" + this.state.search.orderNumber.value + "%"
            : null,
        orderState: "F",
        originCityId:
          this.state.originCity != null && this.state.originCity.value != ""
            ? this.state.originCity.value
            : null,
        originProvinceId:
          this.state.originProviance != null &&
          this.state.originProviance.value != ""
            ? this.state.originProviance.value
            : null,
        receiverCellNumber:
          this.state.search.receiverCellNumber.value != ""
            ? "%" + this.state.search.receiverCellNumber.value + "%"
            : null,
        receiverLastName:
          this.state.search.receiverLastName.value != ""
            ? "%" + this.state.search.receiverLastName.value + "%"
            : null,
        receiverName:
          this.state.search.receiverName.value != ""
            ? "%" + this.state.search.receiverName.value + "%"
            : null,
        registerCellNumber:
          this.state.search.registerCellNumber.value != ""
            ? "%" + this.state.search.registerCellNumber.value + "%"
            : null,
        registerLastName:
          this.state.search.registerLastName.value != ""
            ? "%" + this.state.search.registerLastName.value + "%"
            : null,
        registerName:
          this.state.search.registerName.value != ""
            ? "%" + this.state.search.registerName.value + "%"
            : null,
        senderCellNumber:
          this.state.search.senderCellNumber.value != ""
            ? "%" + this.state.search.senderCellNumber.value + "%"
            : null,
        senderLastName:
          this.state.search.senderLastName.value != ""
            ? "%" + this.state.search.senderLastName.value + "%"
            : null,
        senderName:
          this.state.search.senderName.value != ""
            ? "%" + this.state.search.senderName.value + "%"
            : null,
        toDate: this.state.toDate != "" ? this.state.toDate : null,
      },
      pl: this.state.showGrid ? this.state.perPage : this.state.perPageRow,
      pn: "1",
    };
    var raw = JSON.stringify(info);
    var url = "management/api/v1/orders/searchOrdersByFilter";
    FetchData(raw, url)
      .then((response) => response.json())
      .then((result) => {
        this.setState({ orders: result.orders });
        this.setState({
          pageCount:
            result.count /
            parseInt(
              this.state.showGrid ? this.state.perPage : this.state.perPageRow
            ),
          loading: false,
        });
      })
      .catch((error) => this.setState({ loading: false }));
  };

  refresh = (event) => {
    this.setState({ loading: true });
    var info = {
      filter: {
        orderState: "F",
      },
      pl: this.state.showGrid ? this.state.perPage : this.state.perPageRow,
      pn: this.state.offset,
    };
    var raw = JSON.stringify(info);
    var url = "management/api/v1/orders/searchOrdersByFilter";
    FetchData(raw, url)
      .then((response) => response.json())
      .then((result) => {
        const search = this.state.search;
        for (let key in search) {
          search[key].value = "";
          this.setState({
            search: search,
            fromDate: "",
            pickupFromDate: "",
            pickupToDate: "",
            pickupFromTime: "",
            pickupToTime: "",
            toDate: "",
          });
        }
        this.setState({
          orderState: "",
          orders: result.orders,
          originBranch: "",
          originCity: "",
          originProviance: "",
          orderAssignState: "",
        });
        this.setState({
          pageCount:
            result.count /
            parseInt(
              this.state.showGrid ? this.state.perPage : this.state.perPageRow
            ),
          loading: false,
        });
      })
      .catch((error) => this.setState({ loading: false }));
  };

  changeFromDate = (unix, formatted) => {
    this.setState({ fromDate: formatted });
  };
  changePickupFromDate = (unix, formatted) => {
    this.setState({ pickupFromDate: formatted });
  };
  changePickupToDate = (unix, formatted) => {
    this.setState({ pickupToDate: formatted });
  };
  changePickupFromTime = (value) => {
    this.setState({ pickupFromTime: value });
  };
  changePickupToTime = (value) => {
    this.setState({ pickupToTime: value });
  };

  orderStateChange = (selectedOption) => {
    this.setState({ orderState: selectedOption });
  };
  changeToDate = (unix, formatted) => {
    this.setState({ toDate: formatted });
  };

  originBranchChange = (selectedOption) => {
    this.setState({ originBranch: selectedOption });
  };
  originCityChange = (selectedOption) => {
    this.setState({ originCity: selectedOption });
  };
  originProvianceChange = (selectedOption) => {
    this.setState({ originProviance: selectedOption });
  };
  assignStateChange = (selectedOption) => {
    this.setState({ orderAssignState: selectedOption });
  };

  cancelOrder = (event, id) => {
    this.setState({ orderId: id });
    this.refs.cncl.openModal();
  };

  cancelOrderSubmit = (event, id) => {
    if (this.state.cancelReason == "") {
      this.setState({ reasonValid: false });
    } else {
      var info = {
        orderId: this.state.orderId,
        reasonId: this.state.cancelReason.value,
      };
      var raw = JSON.stringify(info);
      var url = "management/api/v1/orders/cancelOrderByManagement";
      FetchData(raw, url)
        .then((response) => response.json())
        .then((result) => {
          this.refs.cncl.closeModal();

          var branchIds = [];
          if (
            this.state.originBranch != null &&
            this.state.originBranch != ""
          ) {
            branchIds = [this.state.originBranch.value];
          }
          var info = {
            filter: {
              branchIds,
              fromDate: this.state.fromDate != "" ? this.state.fromDate : null,
              pickupFromDate:
                this.state.pickupFromDate != ""
                  ? this.state.pickupFromDate
                  : null,
              pickupFromTime:
                this.state.pickupFromTime != "" &&
                this.state.pickupFromTime != "0:0"
                  ? this.state.pickupFromTime
                  : null,
              pickupToTime:
                this.state.pickupToTime != "" &&
                this.state.pickupToTime != "0:0"
                  ? this.state.pickupToTime
                  : null,
              pickupToDate:
                this.state.pickupToDate != "" ? this.state.pickupToDate : null,
              orderCycleState:
                this.state.orderState != null &&
                this.state.orderState.value != ""
                  ? this.state.orderState.value
                  : null,
              orderNumber:
                this.state.search.orderNumber.value != ""
                  ? "%" + this.state.search.orderNumber.value + "%"
                  : null,
              orderState: "F",
              originCityId:
                this.state.originCity != null &&
                this.state.originCity.value != ""
                  ? this.state.originCity.value
                  : null,
              originProvinceId:
                this.state.originProviance != null &&
                this.state.originProviance.value != ""
                  ? this.state.originProviance.value
                  : null,
              receiverCellNumber:
                this.state.search.receiverCellNumber.value != ""
                  ? "%" + this.state.search.receiverCellNumber.value + "%"
                  : null,
              receiverLastName:
                this.state.search.receiverLastName.value != ""
                  ? "%" + this.state.search.receiverLastName.value + "%"
                  : null,
              receiverName:
                this.state.search.receiverName.value != ""
                  ? "%" + this.state.search.receiverName.value + "%"
                  : null,
              registerCellNumber:
                this.state.search.registerCellNumber.value != ""
                  ? "%" + this.state.search.registerCellNumber.value + "%"
                  : null,
              registerLastName:
                this.state.search.registerLastName.value != ""
                  ? "%" + this.state.search.registerLastName.value + "%"
                  : null,
              registerName:
                this.state.search.registerName.value != ""
                  ? "%" + this.state.search.registerName.value + "%"
                  : null,
              senderCellNumber:
                this.state.search.senderCellNumber.value != ""
                  ? "%" + this.state.search.senderCellNumber.value + "%"
                  : null,
              senderLastName:
                this.state.search.senderLastName.value != ""
                  ? "%" + this.state.search.senderLastName.value + "%"
                  : null,
              senderName:
                this.state.search.senderName.value != ""
                  ? "%" + this.state.search.senderName.value + "%"
                  : null,
              toDate: this.state.toDate != "" ? this.state.toDate : null,
            },
            pl: this.state.showGrid
              ? this.state.perPage
              : this.state.perPageRow,
            pn: "1",
          };
          var raw = JSON.stringify(info);
          var url = "management/api/v1/orders/searchOrdersByFilter";
          FetchData(raw, url)
            .then((response) => response.json())
            .then((result) => {
              this.refs.brnch.closeModal();
              this.setState({
                pageCount:
                  result.count / this.state.showGrid
                    ? this.state.perPage
                    : this.state.perPageRow,
              });
              this.setState({ orders: result.orders });
            })
            .catch((error) => console.log(error));
        })
        .catch((error) => console.log(error));
    }
  };

  changeBranch = (event, id) => {
    this.setState({ orderId: id });
    this.refs.brnch.openModal();
  };

  assignCourier = (event, id) => {
    const ord = this.state.orders.filter((o) => o.id == id);
    if (ord != null && ord.length != 0) {
      this.setState({ orderNumber: ord[0].orderNumber });
    }
    this.refs.assign.openModal();
  };

  pickupOrder = (event, id) => {
    const ord = this.state.orders.filter((o) => o.id == id);
    if (ord != null && ord.length != 0) {
      this.setState({ orderNumber: ord[0].orderNumber });
    }
    this.refs.pickup.openModal();
  };

  tahvilShobeOrder = (event, id) => {
    const ord = this.state.orders.filter((o) => o.id == id);
    if (ord != null && ord.length != 0) {
      this.setState({ orderNumber: ord[0].orderNumber });
    }
    this.refs.thvlShobe.openModal();
  };

  tahvilOrder = (event, id) => {
    const ord = this.state.orders.filter((o) => o.id == id);
    if (ord != null && ord.length != 0) {
      this.setState({ orderNumber: ord[0].orderNumber });
    }
    this.refs.thvl.openModal();
  };

  monitorOrder = (event, id) => {
    const ord = this.state.orders.filter((o) => o.id == id);
    if (ord != null && ord.length != 0) {
      this.setState({ orderNumber: ord[0].orderNumber });
    }
    this.refs.monitor.openModal();
  };

  closeAllModal = (event, modalName) => {
    if (modalName == "assign") {
      this.refs.assign.closeModal();
    } else if (modalName == "pickup") {
      this.refs.pickup.closeModal();
    } else if (modalName == "thvlShobe") {
      this.refs.thvlShobe.closeModal();
    } else if (modalName == "thvl") {
      this.refs.thvl.closeModal();
    } else if (modalName == "monitor") {
      this.refs.monitor.closeModal();
    }
    this.setState({ loading: true });
    this.setState({ offset: 1 });

    var branchIds = [];
    if (this.state.originBranch != null && this.state.originBranch != "") {
      branchIds = [this.state.originBranch.value];
    }
    var info = {
      filter: {
        branchIds,
        fromDate: this.state.fromDate != "" ? this.state.fromDate : null,
        pickupFromDate:
          this.state.pickupFromDate != "" ? this.state.pickupFromDate : null,
        pickupToDate:
          this.state.pickupToDate != "" ? this.state.pickupToDate : null,
        pickupFromTime:
          this.state.pickupFromTime != "" && this.state.pickupFromTime != "0:0"
            ? this.state.pickupFromTime
            : null,
        pickupToTime:
          this.state.pickupToTime != "" && this.state.pickupToTime != "0:0"
            ? this.state.pickupToTime
            : null,
        orderCycleState:
          this.state.orderState != null && this.state.orderState.value != ""
            ? this.state.orderState.value
            : null,
        orderNumber:
          this.state.search.orderNumber.value != ""
            ? "%" + this.state.search.orderNumber.value + "%"
            : null,
        orderState: "F",
        originCityId:
          this.state.originCity != null && this.state.originCity.value != ""
            ? this.state.originCity.value
            : null,
        originProvinceId:
          this.state.originProviance != null &&
          this.state.originProviance.value != ""
            ? this.state.originProviance.value
            : null,
        receiverCellNumber:
          this.state.search.receiverCellNumber.value != ""
            ? "%" + this.state.search.receiverCellNumber.value + "%"
            : null,
        receiverLastName:
          this.state.search.receiverLastName.value != ""
            ? "%" + this.state.search.receiverLastName.value + "%"
            : null,
        receiverName:
          this.state.search.receiverName.value != ""
            ? "%" + this.state.search.receiverName.value + "%"
            : null,
        registerCellNumber:
          this.state.search.registerCellNumber.value != ""
            ? "%" + this.state.search.registerCellNumber.value + "%"
            : null,
        registerLastName:
          this.state.search.registerLastName.value != ""
            ? "%" + this.state.search.registerLastName.value + "%"
            : null,
        registerName:
          this.state.search.registerName.value != ""
            ? "%" + this.state.search.registerName.value + "%"
            : null,
        senderCellNumber:
          this.state.search.senderCellNumber.value != ""
            ? "%" + this.state.search.senderCellNumber.value + "%"
            : null,
        senderLastName:
          this.state.search.senderLastName.value != ""
            ? "%" + this.state.search.senderLastName.value + "%"
            : null,
        senderName:
          this.state.search.senderName.value != ""
            ? "%" + this.state.search.senderName.value + "%"
            : null,
        toDate: this.state.toDate != "" ? this.state.toDate : null,
      },
      pl: this.state.showGrid ? this.state.perPage : this.state.perPageRow,
      pn: "1",
    };
    var raw = JSON.stringify(info);
    var url = "management/api/v1/orders/searchOrdersByFilter";
    FetchData(raw, url)
      .then((response) => response.json())
      .then((result) => {
        this.setState({ orders: result.orders });
        this.setState({ orderNumber: "" });
        this.setState({ orderId: "" });
        this.setState({
          pageCount:
            result.count /
            parseInt(
              this.state.showGrid ? this.state.perPage : this.state.perPageRow
            ),
          loading: false,
        });
      })
      .catch((error) => this.setState({ loading: false }));
  };

  afterCloseModal = (event) => {};
  handlePageClick = (e) => {
    this.setState({ offset: e.selected + 1 });
    const state = new URLSearchParams(window.location.search).get("state");
    let orderState = "";
    if (state != "" && state != null) {
      if (state == "1") {
        orderState = "TAEED";
      } else if (state == "2") {
        orderState = "TAKHSIS";
      } else if (state == "3") {
        orderState = "PICKUP";
      } else if (state == "4") {
        orderState = "TAHVIL_SHOBE";
      } else if (state == "5") {
        orderState = "TAHVIL";
      } else if (state == "6") {
        orderState = "CANCEL";
      }
    }
    var branchIds = [];
    if (this.state.originBranch != null && this.state.originBranch != "") {
      branchIds = [this.state.originBranch.value];
    }

    var info = {
      filter: {
        branchIds,
        fromDate: this.state.fromDate != "" ? this.state.fromDate : null,
        pickupFromDate:
          this.state.pickupFromDate != "" ? this.state.pickupFromDate : null,
        pickupToDate:
          this.state.pickupToDate != "" ? this.state.pickupToDate : null,
        pickupFromTime:
          this.state.pickupFromTime != "" && this.state.pickupFromTime != "0:0"
            ? this.state.pickupFromTime
            : null,
        pickupToTime:
          this.state.pickupToTime != "" && this.state.pickupToTime != "0:0"
            ? this.state.pickupToTime
            : null,
        orderCycleState:
          this.state.orderState != null && this.state.orderState.value != ""
            ? this.state.orderState.value
            : null,
        orderNumber:
          this.state.search.orderNumber.value != ""
            ? "%" + this.state.search.orderNumber.value + "%"
            : null,
        orderState: "F",
        originCityId:
          this.state.originCity != null && this.state.originCity.value != ""
            ? this.state.originCity.value
            : null,
        originProvinceId:
          this.state.originProviance != null &&
          this.state.originProviance.value != ""
            ? this.state.originProviance.value
            : null,
        receiverCellNumber:
          this.state.search.receiverCellNumber.value != ""
            ? "%" + this.state.search.receiverCellNumber.value + "%"
            : null,
        receiverLastName:
          this.state.search.receiverLastName.value != ""
            ? "%" + this.state.search.receiverLastName.value + "%"
            : null,
        receiverName:
          this.state.search.receiverName.value != ""
            ? "%" + this.state.search.receiverName.value + "%"
            : null,
        registerCellNumber:
          this.state.search.registerCellNumber.value != ""
            ? "%" + this.state.search.registerCellNumber.value + "%"
            : null,
        registerLastName:
          this.state.search.registerLastName.value != ""
            ? "%" + this.state.search.registerLastName.value + "%"
            : null,
        registerName:
          this.state.search.registerName.value != ""
            ? "%" + this.state.search.registerName.value + "%"
            : null,
        senderCellNumber:
          this.state.search.senderCellNumber.value != ""
            ? "%" + this.state.search.senderCellNumber.value + "%"
            : null,
        senderLastName:
          this.state.search.senderLastName.value != ""
            ? "%" + this.state.search.senderLastName.value + "%"
            : null,
        senderName:
          this.state.search.senderName.value != ""
            ? "%" + this.state.search.senderName.value + "%"
            : null,
        toDate: this.state.toDate != "" ? this.state.toDate : null,
      },
      pl: this.state.showGrid ? this.state.perPage : this.state.perPageRow,
      pn: e.selected + 1,
    };

    this.setState({ loading: true });
    var raw = JSON.stringify(info);
    var url = "management/api/v1/orders/searchOrdersByFilter";
    FetchData(raw, url)
      .then((response) => response.json())
      .then((result) => {
        this.setState({
          pageCount:
            result.count /
            parseInt(
              this.state.showGrid ? this.state.perPage : this.state.perPageRow
            ),
        });
        this.setState({ orders: result.orders, loading: false });
      })
      .catch((error) => this.setState({ loading: false }));
  };
  changeBranchOrder = (selectedOption) => {
    this.setState({ orderBranch: selectedOption });
  };
  changeCancelReason = (selectedOption) => {
    this.setState({ cancelReason: selectedOption });
  };
  changeBranchSubmit = (event) => {
    if (this.state.orderBranch != "" && this.state.orderId != "") {
      var info = {
        branchId: this.state.orderBranch.value,
        orderId: this.state.orderId,
      };
      var raw = JSON.stringify(info);
      var url = "management/api/v1/orders/changeBranch";
      FetchData(raw, url)
        .then((response) => response.json())
        .then((result) => {
          this.refs.brnch.closeModal();

          var branchIds = [];
          if (
            this.state.originBranch != null &&
            this.state.originBranch != ""
          ) {
            branchIds = [this.state.originBranch.value];
          }
          var info = {
            filter: {
              branchIds,
              fromDate: this.state.fromDate != "" ? this.state.fromDate : null,
              pickupFromDate:
                this.state.pickupFromDate != ""
                  ? this.state.pickupFromDate
                  : null,
              pickupFromTime:
                this.state.pickupFromTime != "" &&
                this.state.pickupFromTime != "0:0"
                  ? this.state.pickupFromTime
                  : null,
              pickupToTime:
                this.state.pickupToTime != "" &&
                this.state.pickupToTime != "0:0"
                  ? this.state.pickupToTime
                  : null,
              pickupToDate:
                this.state.pickupToDate != "" ? this.state.pickupToDate : null,
              orderCycleState:
                this.state.orderState != null &&
                this.state.orderState.value != ""
                  ? this.state.orderState.value
                  : null,
              orderNumber:
                this.state.search.orderNumber.value != ""
                  ? "%" + this.state.search.orderNumber.value + "%"
                  : null,
              orderState: "F",
              originCityId:
                this.state.originCity != null &&
                this.state.originCity.value != ""
                  ? this.state.originCity.value
                  : null,
              originProvinceId:
                this.state.originProviance != null &&
                this.state.originProviance.value != ""
                  ? this.state.originProviance.value
                  : null,
              receiverCellNumber:
                this.state.search.receiverCellNumber.value != ""
                  ? "%" + this.state.search.receiverCellNumber.value + "%"
                  : null,
              receiverLastName:
                this.state.search.receiverLastName.value != ""
                  ? "%" + this.state.search.receiverLastName.value + "%"
                  : null,
              receiverName:
                this.state.search.receiverName.value != ""
                  ? "%" + this.state.search.receiverName.value + "%"
                  : null,
              registerCellNumber:
                this.state.search.registerCellNumber.value != ""
                  ? "%" + this.state.search.registerCellNumber.value + "%"
                  : null,
              registerLastName:
                this.state.search.registerLastName.value != ""
                  ? "%" + this.state.search.registerLastName.value + "%"
                  : null,
              registerName:
                this.state.search.registerName.value != ""
                  ? "%" + this.state.search.registerName.value + "%"
                  : null,
              senderCellNumber:
                this.state.search.senderCellNumber.value != ""
                  ? "%" + this.state.search.senderCellNumber.value + "%"
                  : null,
              senderLastName:
                this.state.search.senderLastName.value != ""
                  ? "%" + this.state.search.senderLastName.value + "%"
                  : null,
              senderName:
                this.state.search.senderName.value != ""
                  ? "%" + this.state.search.senderName.value + "%"
                  : null,
              toDate: this.state.toDate != "" ? this.state.toDate : null,
            },
            pl: this.state.showGrid
              ? this.state.perPage
              : this.state.perPageRow,
            pn: "1",
          };
          var raw = JSON.stringify(info);
          var url = "management/api/v1/orders/searchOrdersByFilter";
          FetchData(raw, url)
            .then((response) => response.json())
            .then((result) => {
              this.refs.brnch.closeModal();
              this.setState({
                pageCount:
                  result.count /
                  parseInt(
                    this.state.showGrid
                      ? this.state.perPage
                      : this.state.perPageRow
                  ),
              });
              this.setState({ orders: result.orders });
            })
            .catch((error) => console.log(error));
        })
        .catch((error) => console.log(error));
    }
  };

  getParcels = (event, id) => {
    var info = {
      order: {
        id: id,
      },
    };
    var raw = JSON.stringify(info);
    var url = "management/api/v1/orders/getOrderInfo";
    FetchData(raw, url)
      .then((response) => response.json())
      .then((result) => {
        const orders = this.state.orders;
        const order = orders.filter((o) => o.id == id)[0];
        order.parcels = result.order.parcels;
        this.setState({ orders });
      })
      .catch((error) => console.log(error));
  };
  emptyParcels = (event, id) => {
    const orders = this.state.orders;
    const order = orders.filter((o) => o.id == id)[0];
    order.parcels = null;
    this.setState({ orders });
  };
  exportExcel = (event) => {};
  assignStateChange = (selectedOption) => {
    this.setState({ orderState: selectedOption });
  };
  showGrid = (event, selected) => {
    this.setState({ showGrid: selected });
    this.setState({ loading: true });
    this.setState({ offset: 1 });

    var branchIds = [];
    if (this.state.originBranch != null && this.state.originBranch != "") {
      branchIds = [this.state.originBranch.value];
    }
    var info = {
      filter: {
        branchIds,
        fromDate: this.state.fromDate != "" ? this.state.fromDate : null,
        pickupFromDate:
          this.state.pickupFromDate != "" ? this.state.pickupFromDate : null,
        pickupToDate:
          this.state.pickupToDate != "" ? this.state.pickupToDate : null,
        pickupFromTime:
          this.state.pickupFromTime != "" && this.state.pickupFromTime != "0:0"
            ? this.state.pickupFromTime
            : null,
        pickupToTime:
          this.state.pickupToTime != "" && this.state.pickupToTime != "0:0"
            ? this.state.pickupToTime
            : null,
        orderCycleState:
          this.state.orderState != null && this.state.orderState.value != ""
            ? this.state.orderState.value
            : null,
        orderNumber:
          this.state.search.orderNumber.value != ""
            ? "%" + this.state.search.orderNumber.value + "%"
            : null,
        orderState: "F",
        originCityId:
          this.state.originCity != null && this.state.originCity.value != ""
            ? this.state.originCity.value
            : null,
        originProvinceId:
          this.state.originProviance != null &&
          this.state.originProviance.value != ""
            ? this.state.originProviance.value
            : null,
        receiverCellNumber:
          this.state.search.receiverCellNumber.value != ""
            ? "%" + this.state.search.receiverCellNumber.value + "%"
            : null,
        receiverLastName:
          this.state.search.receiverLastName.value != ""
            ? "%" + this.state.search.receiverLastName.value + "%"
            : null,
        receiverName:
          this.state.search.receiverName.value != ""
            ? "%" + this.state.search.receiverName.value + "%"
            : null,
        registerCellNumber:
          this.state.search.registerCellNumber.value != ""
            ? "%" + this.state.search.registerCellNumber.value + "%"
            : null,
        registerLastName:
          this.state.search.registerLastName.value != ""
            ? "%" + this.state.search.registerLastName.value + "%"
            : null,
        registerName:
          this.state.search.registerName.value != ""
            ? "%" + this.state.search.registerName.value + "%"
            : null,
        senderCellNumber:
          this.state.search.senderCellNumber.value != ""
            ? "%" + this.state.search.senderCellNumber.value + "%"
            : null,
        senderLastName:
          this.state.search.senderLastName.value != ""
            ? "%" + this.state.search.senderLastName.value + "%"
            : null,
        senderName:
          this.state.search.senderName.value != ""
            ? "%" + this.state.search.senderName.value + "%"
            : null,
        toDate: this.state.toDate != "" ? this.state.toDate : null,
      },
      pl: selected ? this.state.perPage : this.state.perPageRow,
      pn: "1",
    };
    var raw = JSON.stringify(info);
    var url = "management/api/v1/orders/searchOrdersByFilter";
    FetchData(raw, url)
      .then((response) => response.json())
      .then((result) => {
        this.setState({ orders: result.orders });
        this.setState({
          pageCount:
            result.count /
            parseInt(selected ? this.state.perPage : this.state.perPageRow),
          loading: false,
        });
      })
      .catch((error) => this.setState({ loading: false }));
  };
  render() {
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
          col="3 mt-3"
          changed={(event) => this.inputChangedHandler(event, formElement.id)}
        />
      );
    });
    let branches = [];
    if (this.state.branches != null && this.state.branches.length != 0) {
      let branchList = [...this.state.branches];
      branchList.map((b) => {
        branches.push({
          value: b.id,
          label: b.name,
        });
      });
    }

    let orderStateList = [];
    if (this.state.orderStates != null && this.state.orderStates.length != 0) {
      this.state.orderStates.map((b) => {
        orderStateList.push({
          value: b.state,
          label: b.description,
        });
      });
    }
    let originCities = [];
    if (
      this.state.originCities != null &&
      this.state.originCities.length != 0
    ) {
      let originCityList = [...this.state.originCities];
      originCityList.map((b) => {
        originCities.push({
          value: b.id,
          label: b.description,
        });
      });
    }
    let originProviances = [];
    if (
      this.state.originProviances != null &&
      this.state.originProviances.length != 0
    ) {
      let originProvianceList = [...this.state.originProviances];
      originProvianceList.map((b) => {
        originProviances.push({
          value: b.id,
          label: b.description,
        });
      });
    }
    let cancelReasons = [];
    if (
      this.state.cancelReasons != null &&
      this.state.cancelReasons.length != 0
    ) {
      let cancelReasonList = [...this.state.cancelReasons];
      cancelReasonList.map((b) => {
        cancelReasons.push({
          value: b.id,
          label: b.description,
        });
      });
    }
    const reasonClass =
      this.state.reasonValid == true
        ? "FinalOrdrsSelectBox"
        : "FinalOrdrsInvalidSelectBox";
    const modalContent = (
      <div className="row justify-content-center">
        <div className="FinalOrdrsModal">
          <div className="row justify-content-center">
            <div className="col-md-8 mt-4">
              <Select
                name="form-field-name"
                value={this.state.cancelReason}
                placeholder="علت کنسلی"
                inModal={true}
                options={cancelReasons}
                onChange={this.changeCancelReason}
                className={reasonClass}
              />
            </div>
          </div>
          <div className="row justify-content-center mt-5">
            <Button btnType="Success" clicked={this.cancelOrderSubmit}>
              ثبت
            </Button>
          </div>
        </div>
      </div>
    );
    const branchContent = (
      <div className="FinalOrdrsModal">
        <div className="row justify-content-center">
          <div className="col-md-8 mt-4">
            <Select
              name="form-field-name"
              value={this.state.orderBranch}
              placeholder="شعبه مبدا"
              options={branches}
              inModal={true}
              onChange={this.changeBranchOrder}
              className="FinalOrdrsSelectBox"
            />
          </div>
        </div>
        <div className="row justify-content-center mt-5">
          <Button btnType="Success" clicked={this.changeBranchSubmit}>
            ثبت
          </Button>
        </div>
      </div>
    );

    const assignContent = (
      <AssignOrder
        closeAllModal={this.closeAllModal}
        orderNumber={this.state.orderNumber}
      />
    );
    const pickupContent = (
      <PickupOrder
        closeAllModal={this.closeAllModal}
        orderNumber={this.state.orderNumber}
      />
    );
    const thvlShobeContent = (
      <TahvilShobeOrder
        closeAllModal={this.closeAllModal}
        orderNumber={this.state.orderNumber}
      />
    );
    const thvlContent = (
      <TahvilOrder
        closeAllModal={this.closeAllModal}
        orderNumber={this.state.orderNumber}
      />
    );
    const monitorContent = (
      <MonitorOrder
        closeAllModal={this.closeAllModal}
        orderNumber={this.state.orderNumber}
      />
    );

    const fileName = "Excel";
    form = (
      <div>
        <div className="row pl-4" dir="ltr" style={{ height: "0px" }}>
          <Button btnType="Refresh" clicked={this.refresh}></Button>
        </div>
        <div className="row pt-4">
          <DatePicker
            col="3 mt-3"
            search={true}
            value={this.state.fromDate}
            placeHolder="از تاریخ"
            change={this.changeFromDate}
          />
          <DatePicker
            col="3 mt-3"
            search={true}
            value={this.state.toDate}
            placeHolder="تا تاریخ"
            change={this.changeToDate}
          />
          <DatePicker
            col="3 mt-3"
            search={true}
            value={this.state.pickupFromDate}
            placeHolder="تاریخ جمع آوری از"
            change={this.changePickupFromDate}
          />
          <DatePicker
            col="3 mt-3"
            search={true}
            value={this.state.pickupToDate}
            placeHolder="تاریخ جمع آوری تا"
            change={this.changePickupToDate}
          />
          <TimePicker
            onChange={this.changePickupFromTime}
            value={this.state.pickupFromTime}
            placeHolder="ساعت جمع آوری از"
            col="3 mt-3"
          />
          <TimePicker
            onChange={this.changePickupToTime}
            value={this.state.pickupToTime}
            placeHolder="ساعت جمع آوری تا"
            col="3 mt-3"
          />
          {form}
        </div>
        <div className="row">
          <div className="FinalOrdrsCities">
            <Select
              name="form-field-name"
              value={this.state.orderState}
              placeholder="وضعیت"
              options={orderStateList}
              onChange={this.orderStateChange}
              className="FinalOrdrsSelectBox"
              col="3 mt-3 small-selectbox-cntnr"
            />
            <Select
              name="form-field-name"
              value={this.state.originBranch}
              placeholder="شعبه مبدا"
              options={branches}
              onChange={this.originBranchChange}
              className="FinalOrdrsSelectBox"
              col="3 mt-3 small-selectbox-cntnr"
            />
            <Select
              name="form-field-name"
              value={this.state.originProviance}
              placeholder="استان مبدا"
              options={originProviances}
              onChange={this.originProvianceChange}
              className="FinalOrdrsSelectBox"
              col="3 mt-3 small-selectbox-cntnr"
            />
            <Select
              name="form-field-name"
              value={this.state.originCity}
              placeholder="شهر مبدا"
              options={originCities}
              onChange={this.originCityChange}
              className="FinalOrdrsSelectBox"
              col="3 mt-3 small-selectbox-cntnr"
            />
          </div>
        </div>
        <div className="row pl-3" dir="ltr">
          <div className="col-3 small-final-orders-btns">
            <div className="row text-left">
              <div className="col-6">
                <Button btnType="Search" clicked={this.search}>
                  جستجو
                </Button>
              </div>
              <div className="col-6">
                <Button btnType="Search" clicked={this.exportToCSV}>
                  گزارشگیری
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
    let orderList = this.state.orders.map((o) => {
      return (
        <FinalOrder
          showGrid={this.state.showGrid}
          showParcels={false}
          emptyParcels={this.emptyParcels}
          getParcels={this.getParcels}
          changeBranch={(event) => this.changeBranch(event, o.id)}
          assignCourier={(event) => this.assignCourier(event, o.id)}
          pickupOrder={(event) => this.pickupOrder(event, o.id)}
          tahvilShobeOrder={(event) => this.tahvilShobeOrder(event, o.id)}
          tahvilOrder={(event) => this.tahvilOrder(event, o.id)}
          monitorOrder={(event) => this.monitorOrder(event, o.id)}
          cancelOrder={(event) => this.cancelOrder(event, o.id)}
          order={o}
        />
      );
    });
    orderList = (
      <div className={this.state.showGrid ? "" : "row justify-content-center"}>
        <div className={this.state.showGrid ? "" : "show-row"}>
          <div className={this.state.showGrid ? "" : "row"}>{orderList}</div>
        </div>
      </div>
    );
    const spinner = this.state.loading ? <Spinner /> : "";
    return (
      <div>
        {spinner}
        <Search form={form} />
        <div className="row justify-content-center mt-1">
          <div className="col-12" dir="ltr">
            <div className="row">
              <div className="col-1">
                <GridOn
                  className="HeaderIcon"
                  onClick={(event) => this.showGrid(event, false)}
                />
              </div>
              <div className="col-1 text-left">
                <Dehaze
                  className="HeaderIcon"
                  onClick={(event) => this.showGrid(event, true)}
                />
              </div>
            </div>
          </div>
        </div>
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
        <Modal
          content={modalContent}
          ref="cncl"
          closePermission={true}
          closeModal={(event) => this.afterCloseModal(event)}
        />
        <Modal
          content={branchContent}
          ref="brnch"
          closePermission={true}
          closeModal={(event) => this.afterCloseModal(event)}
        />
        <Modal
          content={assignContent}
          ref="assign"
          closePermission={true}
          closeModal={(event) => this.afterCloseModal(event)}
        />
        <Modal
          content={pickupContent}
          ref="pickup"
          closePermission={true}
          closeModal={(event) => this.afterCloseModal(event)}
        />
        <Modal
          content={thvlShobeContent}
          ref="thvlShobe"
          closePermission={true}
          closeModal={(event) => this.afterCloseModal(event)}
        />
        <Modal
          content={thvlContent}
          ref="thvl"
          closePermission={true}
          closeModal={(event) => this.afterCloseModal(event)}
        />
        <Modal
          content={monitorContent}
          ref="monitor"
          closePermission={true}
          closeModal={(event) => this.afterCloseModal(event)}
        />
      </div>
    );
  }
}
export default FinalOrders;
