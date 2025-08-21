import Input from "../../components/UI/Input/Input";
import Spinner from "../../components/UI/Spinner/Spinner";
import Search from "../../components/UI/Search/Search";
import { checkValidity, updateObject } from "../../shared/utility";
import ReactPaginate from "react-paginate";
import Button from "../../components/UI/Button/Button";
import DatePicker from "../../components/UI/DatePicker/DatePicker";
import { useEffect, useState } from "react";
import fetchData from "../../shared/fetchData";
import * as FileSaver from "file-saver";
import * as XLSX from "xlsx";
import CarierOrderReport from "../../components/CarierOrderReport/CarierOrderReport";

const CarierOrdersReport = () => {
  const [loading, setLoading] = useState(false);
  const [offset, setOffset] = useState(1);
  const [perPage, setPerPage] = useState(10);
  const [pageCount, setPageCount] = useState(0);
  const [fromDate, setFromDate] = useState();
  const [toDate, setToDate] = useState();
  const [orders, setOrders] = useState([]);
  const [pickupFromDate, setPickupFromDate] = useState();
  const [pickupToDate, setPickupToDate] = useState();
  const [search, setSearch] = useState({
    orderNumber: {
      elementType: "input",
      elementConfig: {
        type: "text",
        placeholder: "شماره سفارش",
      },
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
  });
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
  useEffect(() => {
    setLoading(true);
    var info = {
      filter: {},
      pl: perPage,
      pn: offset,
    };
    var raw = JSON.stringify(info);
    var url = "management/api/v1/orders/searchOrderPickupStatesByFilter";
    fetchData(raw, url)
      .then((response) => response.json())
      .then((result) => {
        setLoading(false);
        if (result.status == 0) {
          setOrders(result.orderPickupStates);
          setPageCount(parseInt(result.count) / parseInt(perPage));
        }
      })
      .catch((error) => setLoading(false));
  }, []);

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
    var url = "management/api/v1/orders/searchOrderPickupStatesByFilter";
    fetchData(raw, url)
      .then((response) => response.json())
      .then((result) => {
        setLoading(false);
        if (result.status == 0) {
          setFromDate("");
          setToDate("");
          setPickupFromDate("");
          setPickupToDate("");
          setOrders(result.orderPickupStates);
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
        registerName: !!search.registerName.value
          ? "%" + search.registerName.value + "%"
          : null,
        registerLastName: !!search.registerLastName.value
          ? "%" + search.registerLastName.value + "%"
          : null,
        registerCellNumber: !!search.registerCellNumber.value
          ? "%" + search.registerCellNumber.value + "%"
          : null,
        fromDate: !!fromDate ? fromDate : null,
        toDate: !!toDate ? toDate : null,
        pickupFromDate: !!pickupFromDate ? pickupFromDate : null,
        pickupToDate: !!pickupToDate ? pickupToDate : null,
      },
      pl: perPage,
      pn: "1",
    };
    var raw = JSON.stringify(info);
    var url = "management/api/v1/orders/searchOrderPickupStatesByFilter";
    fetchData(raw, url)
      .then((response) => response.json())
      .then((result) => {
        setLoading(false);
        if (result.status == 0) {
          setOrders(result.orderPickupStates);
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
        registerName: !!search.registerName.value
          ? search.registerName.value
          : null,
        registerLastName: !!search.registerLastName.value
          ? search.registerLastName.value
          : null,
        registerCellNumber: !!search.registerCellNumber.value
          ? search.registerCellNumber.value
          : null,
        fromDate: !!fromDate ? fromDate : null,
        toDate: !!toDate ? toDate : null,
        pickupFromDate: !!pickupFromDate ? pickupFromDate : null,
        pickupToDate: !!pickupToDate ? pickupToDate : null,
      },
      pl: perPage,
      pn: e.selected + 1,
    };
    var raw = JSON.stringify(info);
    var url = "management/api/v1/orders/searchOrderPickupStatesByFilter";
    fetchData(raw, url)
      .then((response) => response.json())
      .then((result) => {
        setLoading(false);
        if (result.status == 0) {
          setOrders(result.orderPickupStates);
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
        registerName: !!search.registerName.value
          ? search.registerName.value
          : null,
        registerLastName: !!search.registerLastName.value
          ? search.registerLastName.value
          : null,
        registerCellNumber: !!search.registerCellNumber.value
          ? search.registerCellNumber.value
          : null,
        fromDate: !!fromDate ? fromDate : null,
        toDate: !!toDate ? toDate : null,
        pickupFromDate: !!pickupFromDate ? pickupFromDate : null,
        pickupToDate: !!pickupToDate ? pickupToDate : null,
      },
      pl: "1048576",
      pn: "1",
    };
    var raw = JSON.stringify(info);
    var url = "management/api/v1/orders/searchOrderPickupStatesByFilter";
    fetchData(raw, url)
      .then((response) => response.json())
      .then((result) => {
        setLoading(false);
        if (result.status == 0) {
          setLoading(false);
          let exportOrder = [];
          let count = 0;

          result.orderPickupStates.map((c) => {
            count++;
            exportOrder.push({
              "شماره سفارش": c.orderNumber,
              "نام و نام خانوادگی": c.registerName + " " + c.registerLastName,
              "شماره موبایل": c.registerCellNumber,
              "منطقه شهرداری": c.tehranCode,
              "تاریخ انتخاب شده": c.pickupDate,
              "پنجره انتخاب شده": c.pickupFromTime + "-" + c.pickupToTime,
              "تاریخ جمع آوری": c.historyPickupDate,
              "زمان جمع آوری": c.historyPickupTime,
              "وضعیت جمع آوری": c.pickupState,
              "وضعیت سفارش": c.cancelState,
              "علت کنسلی": !!c.cancelReason ? c.cancelReason : "",
              "آخرین ویرایش کننده": c.lastUpdateUser,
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
  const changePickupFromDate = (unix, formatted) => {
    setPickupFromDate(formatted);
  };
  const changePickupToDate = (unix, formatted) => {
    setPickupToDate(formatted);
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
        <DatePicker
          col="3 mt-3"
          search={true}
          value={pickupFromDate}
          placeHolder="تاريخ جمع‌آوری از"
          change={changePickupFromDate}
        />
        <DatePicker
          col="3 mt-3"
          search={true}
          value={pickupToDate}
          placeHolder="تاريخ جمع‌آوری تا"
          change={changePickupToDate}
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
  const orderList =
    orders != null && orders.length != 0
      ? orders.map((d) => {
          return <CarierOrderReport reloadGrid={searchFn} order={d} />;
        })
      : null;
  const spinner = loading ? <Spinner /> : null;

  return (
    <div>
      {spinner}
      <Search form={form} />
      <div className="row justify-content-center w-100 ml-0 mr-0 mt-3">
        <table className="tbl">
          <tr>
            <th>شماره سفارش</th>
            <th>نام و نام خانوادگی</th>
            <th>شماره موبایل</th>
            <th>منطقه شهرداری</th>
            <th>تاریخ انتخاب شده</th>
            <th>پنجره انتخاب شده</th>
            <th>تاریخ جمع آوری</th>
            <th>زمان جمع آوری</th>
            <th>وضعیت جمع آوری</th>
            <th>وضعیت سفارش</th>
            <th>علت کنسلی</th>
            <th>آخرین ویرایش کننده</th>
            <th></th>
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

export default CarierOrdersReport;
