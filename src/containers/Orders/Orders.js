import React, { Component } from "react";
import FetchData from "../../shared/fetchData";
import Order from "../../components/AllOrder/Order";
import { updateObject } from "../../shared/utility";
import Input from "../../components/UI/Input/Input";
import "./Orders.css";
import Button from "../../components/UI/Button/Button";
import DatePicker from "../../components/UI/DatePicker/DatePicker";
import TimePicker from "../../components/UI/TimePicker/TimePicker";
import Select from "../../components/UI/Select/Select";
import Modal from "../../components/UI/Modal/Modal";
import ReactPaginate from "react-paginate";
import Search from "../../components/UI/Search/Search";
import History from "../../components/AllOrder/History/History";
import Spinner from "../../components/UI/Spinner/Spinner";
import * as FileSaver from "file-saver";
import * as XLSX from "xlsx";
import moment from "moment-jalaali";
import GridOn from "@material-ui/icons/GridOn";
import Dehaze from "@material-ui/icons/Dehaze";

class Orders extends Component {
  state = {
    showParcels: false,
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
    fromDate: moment(new Date()).locale("fa").format("jYYYY/jM/jD"),
    toDate: moment(new Date()).locale("fa").format("jYYYY/jM/jD"),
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
    showHistoryModal: false,
    historyContent: "",
    exportExcel: [],
    showGrid: true,
    pickupFromDate: "",
    pickupToDate: "",
    pickupFromTime: "0:0",
    pickupToTime: "0:0",
  };

  componentDidMount() {
    this.setState({ loading: true });
    const from = moment(new Date()).locale("fa").format("jYYYY/jM/jD");
    const to = moment(new Date()).locale("fa").format("jYYYY/jM/jD");
    this.setState({ fromDate: from, toDate: to });
    var info = {
      filter: {
        fromDate: from,
        toDate: to,
      },
      pl: this.state.perPage,
      pn: this.state.offset,
    };
    var raw = JSON.stringify(info);
    var url = "management/api/v1/orders/searchOrdersByFilter";
    FetchData(raw, url)
      .then((response) => response.json())
      .then((result) => {
        this.setState({
          pageCount: result.count / parseInt(this.state.perPage),
        });
        this.setState({ orders: result.orders, loading: false });
      })
      .catch((error) => this.setState({ loading: false }));

    var ocInfo = {
      geoName: {
        type: "CTY",
      },
      pl: this.state.showGrid ? this.state.perPage : this.state.perPageRow,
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
    if (this.state.originBranch != "" && this.state.originBranch != null) {
      branchIds = [this.state.originBranch.value];
    }
    var info = {
      filter: {
        //   "accountId": "string",
        branchIds,
        //   "canceled": "string",
        //   "courierId": "string",
        //   "courierState": "string",
        //   "favourite": "string",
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
        //   "isAnd": true,
        orderCycleState:
          this.state.orderState != null && this.state.orderState != ""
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
        //   "originProvinceId": "string",
        //   "pickupFromDate": "string",
        //   "pickupToDate": "string",
        //   "receiverAddress": "string",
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
        //   "senderAddress": "string",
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
        //   "withHistory": "string",
        //   "withoutHistory": "string"
      },
      pl: "1048576",
      pn: "1",
    };
    var raw = JSON.stringify(info);
    var url = "management/api/v1/orders/searchOrdersByFilter";
    this.setState({ loading: true });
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
    if (this.state.originBranch != "" && this.state.originBranch != null) {
      branchIds = [this.state.originBranch.value];
    }
    var info = {
      filter: {
        //   "accountId": "string",
        branchIds,
        //   "canceled": "string",
        //   "courierId": "string",
        //   "courierState": "string",
        //   "favourite": "string",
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
        //   "isAnd": true,
        orderCycleState:
          this.state.orderState != "" && this.state.orderState != null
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
        //   "originProvinceId": "string",
        //   "pickupFromDate": "string",
        //   "pickupToDate": "string",
        //   "receiverAddress": "string",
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
        //   "senderAddress": "string",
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
        //   "withHistory": "string",
        //   "withoutHistory": "string"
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
          pageCount: result.count / parseInt(this.state.perPage),
          loading: false,
        });
      })
      .catch((error) => this.setState({ loading: false }));
  };

  refresh = (event) => {
    this.setState({ loading: true });
    var info = {
      filter: {},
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
          this.setState({ search: search, fromDate: "", toDate: "" });
        }
        this.setState({
          orderState: "",
          dateFrom: null,
          dateTo: null,
          orders: result.orders,
          originBranch: "",
          originCity: "",
          originProviance: "",
          orderAssignState: "",
          loading: false,
          pickupFromDate: "",
          pickupToDate: "",
          pickupFromTime: "",
          pickupToTime: "",
        });
        this.setState({
          pageCount: result.count / parseInt(this.state.perPage),
        });
      })
      .catch((error) => this.setState({ loading: false }));
  };

  changeFromDate = (unix, formatted) => {
    this.setState({ fromDate: formatted });
  };
  changeToDate = (unix, formatted) => {
    this.setState({ toDate: formatted });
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
  originBranchChange = (selectedOption) => {
    this.setState({ originBranch: selectedOption });
  };
  originCityChange = (selectedOption) => {
    this.setState({ originCity: selectedOption });
  };
  originProvianceChange = (selectedOption) => {
    this.setState({ originProviance: selectedOption });
  };
  orderStateChange = (selectedOption) => {
    this.setState({ orderState: selectedOption });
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
  showHistoriesHandler = (event, id) => {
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
        order.histories = result.order.histories;
        const histories = result.order.histories.map((h) => {
          return <History history={h} />;
        });
        const historyContent = (
          <div className="row justify-content-center">
            <div className="OrdersModal">{histories}</div>
          </div>
        );
        this.setState({
          orders: orders,
          showHistoryModal: true,
          historyContent: historyContent,
        });
        this.refs.history.openModal();
      })
      .catch((error) => console.log(error));
  };

  afterCloseModal = (event) => {};
  showGrid = (event, selected) => {
    this.setState({ showGrid: selected });
    this.setState({ loading: true });
    this.setState({ offset: 1 });
    var branchIds = [];
    if (this.state.originBranch != "" && this.state.originBranch != null) {
      branchIds = [this.state.originBranch.value];
    }
    var info = {
      filter: {
        branchIds,
        fromDate: this.state.fromDate != "" ? this.state.fromDate : null,
        pickupFromDate:
          this.state.pickupFromDate != "" ? this.state.pickupFromDate : null,
        pickupFromTime:
          this.state.pickupFromTime != "" && this.state.pickupFromTime != "0:0"
            ? this.state.pickupFromTime
            : null,
        pickupToTime:
          this.state.pickupToTime != "" && this.state.pickupToTime != "0:0"
            ? this.state.pickupToTime
            : null,
        pickupToDate:
          this.state.pickupToDate != "" ? this.state.pickupToDate : null,
        orderCycleState:
          this.state.orderState != "" && this.state.orderState != null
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
          pageCount: result.count / parseInt(this.state.perPage),
          loading: false,
        });
      })
      .catch((error) => this.setState({ loading: false }));
  };

  handlePageClick = (e) => {
    this.setState({ loading: true });
    this.setState({ offset: e.selected + 1 });
    var branchIds = [];
    if (this.state.originBranch != null && this.state.originBranch != "") {
      branchIds = [this.state.originBranch.value];
    }
    var info = {
      filter: {
        //   "accountId": "string",
        branchIds,
        //   "canceled": "string",
        //   "courierId": "string",
        //   "courierState": "string",
        //   "favourite": "string",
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
        //   "isAnd": true,
        orderCycleState:
          this.state.orderState != null && this.state.orderState != ""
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
        //   "originProvinceId": "string",
        //   "pickupFromDate": "string",
        //   "pickupToDate": "string",
        //   "receiverAddress": "string",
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
        //   "senderAddress": "string",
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
        //   "withHistory": "string",
        //   "withoutHistory": "string"
      },
      pn: e.selected + 1,
      pl: this.state.showGrid ? this.state.perPage : this.state.perPageRow,
    };
    var raw = JSON.stringify(info);
    var url = "management/api/v1/orders/searchOrdersByFilter";
    FetchData(raw, url)
      .then((response) => response.json())
      .then((result) => {
        this.setState({
          pageCount: result.count / parseInt(this.state.perPage),
          loading: false,
        });
        this.setState({ orders: result.orders });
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

    const fileName = "Excel";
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

    let orderList =
      this.state.orders != null && this.state.orders.length != 0
        ? this.state.orders.map((o) => {
            return (
              <Order
                showGrid={this.state.showGrid}
                showParcels={false}
                showHistoriesHandler={this.showHistoriesHandler}
                emptyParcels={this.emptyParcels}
                getParcels={this.getParcels}
                order={o}
              />
            );
          })
        : "";

    orderList = (
      <div className={this.state.showGrid ? "" : "row justify-content-center"}>
        <div className={this.state.showGrid ? "" : "show-row"}>
          <div className={this.state.showGrid ? "" : "row"}>{orderList}</div>
        </div>
      </div>
    );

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
    let originCityList = [];
    if (
      this.state.originCities != null &&
      this.state.originCities.length != 0
    ) {
      let originCitiesList = [...this.state.originCities];
      originCitiesList.map((b) => {
        originCityList.push({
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
    let orderStateList = [];
    if (this.state.orderStates != null && this.state.orderStates.length != 0) {
      this.state.orderStates.map((b) => {
        orderStateList.push({
          value: b.state,
          label: b.description,
        });
      });
    }
    const modalContent = "";

    form = (
      <div>
        <div className="row pl-4" dir="ltr" style={{ height: "0px" }}>
          <Button btnType="Refresh" clicked={this.refresh}></Button>
        </div>
        <div className="row pt-4">
          <div className="OrdersDates">
            <div className="col-md-6 mt-3 small-final-orders-dates">
              <DatePicker
                search={true}
                value={this.state.fromDate}
                placeHolder="از تاریخ"
                change={this.changeFromDate}
              />
            </div>
            <div className="col-md-6 mt-3 small-final-orders-dates">
              <DatePicker
                search={true}
                value={this.state.toDate}
                placeHolder="تا تاریخ"
                change={this.changeToDate}
              />
            </div>
          </div>
          <div className="OrdersDates">
            <div className="col-md-6 mt-3 small-final-orders-dates">
              <DatePicker
                search={true}
                value={this.state.pickupFromDate}
                placeHolder="تاریخ جمع آوری از"
                change={this.changePickupFromDate}
              />
            </div>
            <div className="col-md-6 mt-3 small-final-orders-dates">
              <DatePicker
                search={true}
                value={this.state.pickupToDate}
                placeHolder="تاریخ جمع آوری تا"
                change={this.changePickupToDate}
              />
            </div>
          </div>
          <div className="OrdersDates">
            <div className="col-md-6 mt-3 small-final-orders-dates">
              <TimePicker
                onChange={this.changePickupFromTime}
                value={this.state.pickupFromTime}
                placeHolder="ساعت جمع آوری از"
              />
            </div>
            <div className="col-md-6 mt-3 small-final-orders-dates">
              <TimePicker
                onChange={this.changePickupToTime}
                value={this.state.pickupToTime}
                placeHolder="ساعت جمع آوری تا"
              />
            </div>
          </div>
          {form}
        </div>
        <div className="row">
          <div className="OrdersCities">
            <Select
              name="form-field-name"
              value={this.state.orderState}
              placeholder="وضعیت"
              options={orderStateList}
              onChange={this.orderStateChange}
              className="OrdersSelectBox"
              col="3 mt-3 small-selectbox-cntnr"
            />
            <Select
              name="form-field-name"
              value={this.state.originProviance}
              placeholder="استان مبدا"
              options={originProviances}
              onChange={this.originProvianceChange}
              className="OrdersSelectBox"
              col="3 mt-3 small-selectbox-cntnr"
            />

            <Select
              name="form-field-name"
              value={this.state.originCity}
              placeholder="شهر مبدا"
              options={originCityList}
              onChange={this.originCityChange}
              className="OrdersSelectBox"
              col="3 mt-3 small-selectbox-cntnr"
            />
          </div>
        </div>
        <div className="row pl-3 mt-3" dir="ltr">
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
    const spinner = this.state.loading ? <Spinner /> : "";
    return (
      <div>
        {spinner}
        <Search class="OrdersSearch" form={form} />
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
          content={this.state.historyContent}
          ref="history"
          closePermission={true}
          closeModal={(event) => this.afterCloseModal(event)}
        />
      </div>
    );
  }
}
export default Orders;
