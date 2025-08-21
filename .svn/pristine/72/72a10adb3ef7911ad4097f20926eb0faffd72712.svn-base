import React from "react";
import ReactPaginate from "react-paginate";
import Spinner from "../../components/UI/Spinner/Spinner";
import FetchData from "../../shared/fetchData";
import { updateObject, checkValidity } from "../../shared/utility";
import Input from "../../components/UI/Input/Input";
import Button from "../../components/UI/Button/Button";
import Search from "../../components/UI/Search/Search";
import Add from "@material-ui/icons/Add";
import Order from "../../components/Bazar/Order";
import Fade from "react-reveal/Fade";
import * as FileSaver from "file-saver";
import * as XLSX from "xlsx";
import DatePicker from "../../components/UI/DatePicker/DatePicker";
import Select from "../../components/UI/Select/Select";
import "./Bazar.css";
const BazarMonitorOrders = (props) => {
  const [loading, setLoading] = React.useState(false);
  const [offset, setOffset] = React.useState(1);
  const [perPage, setPerPage] = React.useState(10);
  const [pageCount, setPageCount] = React.useState(0);
  const [orders, setOrders] = React.useState([]);
  const [fromDate, setFromDate] = React.useState();
  const [toDate, setToDate] = React.useState();
  const [orderStates, setOrderStates] = React.useState([]);
  const [orderState, setOrderState] = React.useState("");
  const [units, setUnits] = React.useState([]);
  const [unit, setUnit] = React.useState("");
  const [search, setSearch] = React.useState({
    orderNumber: {
      elementType: "input",
      elementConfig: {
        type: "text",
        placeholder: "شماره سفارش",
      },
      valid: true,
      value: "",
    },
  });
  React.useEffect(() => {
    setLoading(true);
    var rawSt = JSON.stringify({
      pl: "10000",
      pn: "1",
    });
    var urlSt = "management/api/v1/bazarOrders/getOrderStates";
    FetchData(rawSt, urlSt)
      .then((response) => response.json())
      .then((result) => {
        if (result.status == 0) {
          setOrderStates(result.states);
        }
      })
      .catch((error) => setLoading(false));
    var rawUn = JSON.stringify({
      pl: "10000",
      pn: "1",
    });
    var urlUn = "management/api/v1/units/getActiveUnits";

    FetchData(rawUn, urlUn)
      .then((response) => response.json())
      .then((result) => {
        setUnits(result.units);
      })
      .catch((error) => setLoading(false));
    var info = {
      filter: {},
      pl: perPage,
      pn: offset,
    };
    var raw = JSON.stringify(info);
    var url = "management/api/v1/bazarOrders/orderTracking";
    FetchData(raw, url)
      .then((response) => response.json())
      .then((result) => {
        setLoading(false);
        if (result.status == 0) {
          setOrders(result.orders);
          setPageCount(result.count / parseInt(perPage));
        }
      })
      .catch((error) => setLoading(false));
  }, []);
  const inputChangedHandler = (event, controlName) => {
    const updatedControls = updateObject(search, {
      [controlName]: updateObject(search[controlName], {
        value: event.target.value,
        valid: checkValidity(
          event.target.value,
          search[controlName].validation
        ),
      }),
    });
    setSearch(updatedControls);
  };

  const refreshFn = (event) => {
    setLoading(true);
    const srch = search;
    for (let key in search) {
      srch[key].value = "";
    }
    var info = {
      filter: {},
      pl: perPage,
      pn: offset,
    };
    var raw = JSON.stringify(info);
    var url = "management/api/v1/bazarOrders/orderTracking";
    FetchData(raw, url)
      .then((response) => response.json())
      .then((result) => {
        setLoading(false);
        if (result.status == 0) {
          setFromDate("");
          setToDate("");
          setUnit("");
          setOrderState("");
          setOrders(result.orders);
          setSearch(srch);
          setPageCount(result.count / parseInt(perPage));
        }
      })
      .catch((error) => setLoading(false));
  };
  const searchFn = (event) => {
    setLoading(true);
    setOffset(1);
    var info = {
      filter: {
        orderNumber: !!search.orderNumber.value
          ? search.orderNumber.value
          : null,
        fromDate: !!fromDate ? fromDate : null,
        toDate: !!toDate ? toDate : null,
        orderState: !!orderState ? orderState?.value : null,
        unitId: !!unit ? unit.value : null,
      },
      pl: perPage,
      pn: "1",
    };
    var raw = JSON.stringify(info);
    var url = "management/api/v1/bazarOrders/orderTracking";
    FetchData(raw, url)
      .then((response) => response.json())
      .then((result) => {
        setLoading(false);
        if (result.status == 0) {
          setOrders(result.orders);
          setPageCount(result.count / parseInt(perPage));
        }
      })
      .catch((error) => setLoading(false));
  };
  const handlePageClick = (e) => {
    setLoading(true);
    setOffset(e.selected + 1);
    var info = {
      filter: {
        orderNumber: !!search.orderNumber.value
          ? search.orderNumber.value
          : null,
        fromDate: !!fromDate ? fromDate : null,
        toDate: !!toDate ? toDate : null,
        orderState: !!orderState ? orderState?.value : null,
        unitId: !!unit ? unit.value : null,
      },
      pl: perPage,
      pn: e.selected + 1,
    };
    var raw = JSON.stringify(info);
    var url = "management/api/v1/bazarOrders/orderTracking";
    FetchData(raw, url)
      .then((response) => response.json())
      .then((result) => {
        setLoading(false);
        if (result.status == 0) {
          setOrders(result.orders);
          setPageCount(result.count / parseInt(perPage));
        }
      })
      .catch((error) => setLoading(false));
  };
  const exportToCSV = (event) => {
    setLoading(true);
    var info = {
      filter: {
        orderNumber: !!search.orderNumber.value
          ? search.orderNumber.value
          : null,
        fromDate: !!fromDate ? fromDate : null,
        toDate: !!toDate ? toDate : null,
        orderState: !!orderState ? orderState?.value : null,
        unitId: !!unit ? unit.value : null,
      },
      pl: "1048576",
      pn: "1",
    };
    var raw = JSON.stringify(info);
    var url = "management/api/v1/bazarOrders/orderTracking";
    FetchData(raw, url)
      .then((response) => response.json())
      .then((result) => {
        setLoading(false);
        if (result.status == 0) {
          setLoading(false);
          let exportOrder = [];
          let count = 0;

          result.orders.map((c) => {
            count++;
            exportOrder.push({
              "شماره سفارش": c.orderNumber,
              "وضعیت سفارش": c.cycleStateText,
              "نام مشتری": c.accountName + " " + c.accountLastName,
              "شماره همراه مشتری": c.accountCellNumber,
              "تعداد بسته بزرگ": c.largeCount,
              "تعداد بسته متوسط": c.mediumCount,
              "تعداد بسته کوچک": c.smallCount,
              "نام حامل": c.carrierName,
              "تلفن همراه حامل": c.carrierCellNumber,
              "تاریخ و ساعت پیامک": !!c.smsDate
                ? c.smsDate + "-" + c.smsTime
                : "",
              "تاریخ ثبت": !!c.registerDate
                ? c.registerDate + "-" + c.registerTime
                : "",
              "تاریخ پذیرش": !!c.acceptDate
                ? c.acceptDate + "-" + c.acceptTime
                : "",
              "توضیحات سفارش": c.orderComment,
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
          FileSaver.saveAs(data, "discounts" + fileExtension);
        }
      })
      .catch((error) => setLoading(false));
  };
  const changeFromDate = (unix, formatted) => {
    setFromDate(formatted);
  };
  const changeToDate = (unix, formatted) => {
    setToDate(formatted);
  };
  const formElementsArray = [];
  for (let key in search) {
    formElementsArray.push({
      id: key,
      config: search[key],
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
        changed={(event) => inputChangedHandler(event, formElement.id)}
      />
    );
  });
  let stateList = [];
  orderStates?.map((st) => {
    stateList.push({
      value: st.state,
      label: st.description,
    });
  });
  let unitList = [];
  units?.map((st) => {
    unitList.push({
      value: st.id,
      label: st.unitName,
    });
  });
  form = (
    <div>
      <div className="row pl-4" dir="ltr" style={{ height: "20px" }}>
        <Button btnType="Refresh" clicked={refreshFn}></Button>
      </div>
      <div className="row small-geo-srch">
        {form}
        <DatePicker
          col="3 mt-3"
          search={true}
          value={fromDate}
          placeHolder="تاريخ ثبت از"
          change={changeFromDate}
        />
        <DatePicker
          col="3 mt-3"
          search={true}
          value={toDate}
          placeHolder="تاريخ ثبت تا"
          change={changeToDate}
        />
        <Select
          name="form-field-name"
          value={orderState}
          placeholder="وضعیت سفارش"
          options={stateList}
          onChange={(value) => setOrderState(value)}
          col="3 mt-3"
        />
        <Select
          name="form-field-name"
          value={unit}
          placeholder="نمایندگی"
          options={unitList}
          onChange={(value) => setUnit(value)}
          col="3 mt-3"
        />
      </div>
      <div className="row pl-3 mt-3" dir="ltr">
        <div className="col-3 small-final-orders-btns">
          <div className="row text-left">
            <div className="col-6">
              <Button btnType="Search" clicked={searchFn}>
                جستجو
              </Button>
            </div>
            <div className="col-6">
              <Button btnType="Search" clicked={exportToCSV}>
                گزارشگیری
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
  const spinner = loading ? <Spinner /> : null;
  const orderList =
    orders != null && orders.length != 0
      ? orders.map((d) => {
          return <Order reloadGrid={searchFn} order={d} />;
        })
      : null;
  return (
    <div>
      {spinner}
      <Search form={form} />
      <div className="row justify-content-center w-100 ml-0 mr-0 mt-3">
        <table className="tbl">
          <tr>
            <th>شماره سفارش</th>
            <th>وضعیت سفارش</th>
            <th>نام مشتری</th>
            <th>شماره همراه مشتری</th>
            <th>تعداد بسته (ب/م/ک)</th>
            <th>نام حامل</th>
            <th>شماره همراه حامل</th>
            <th>وضعیت</th>
            <th>جزئیات</th>
          </tr>
          {orderList}
        </table>
      </div>
      {orders != null && orders.length != 0 ? (
        <div className="row justify-content-center">
          <ReactPaginate
            previousLabel={"→قبلی"}
            nextLabel={"بعدی←"}
            forcePage={offset >= 0 ? offset - 1 : offset}
            breakLabel={"..."}
            breakClassName={"break-me"}
            pageCount={pageCount}
            marginPagesDisplayed={window.innerWidth > 700 ? 2 : 0}
            pageRangeDisplayed={window.innerWidth > 700 ? 5 : 0}
            onPageChange={handlePageClick}
            containerClassName="pagination"
            subContainerClassName={"pages pagination"}
            activeClassName={"active"}
          />
        </div>
      ) : null}
    </div>
  );
};
export default BazarMonitorOrders;
