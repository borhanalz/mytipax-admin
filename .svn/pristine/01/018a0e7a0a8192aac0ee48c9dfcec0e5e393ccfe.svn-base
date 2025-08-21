import { useEffect, useState } from "react";
import LocalSearch from "../../components/UI/Search/Search";
import fetchData from "../../shared/fetchData";
import { updateObject } from "../../shared/utility";
import Input from "../../components/UI/Input/Input";
import Button from "../../components/UI/Button/Button";
import DatePicker from "../../components/UI/DatePicker/DatePicker";
import ReactPaginate from "react-paginate";
import LockerOrder from "../../components/LockerOrder/LockerOrder";
import * as FileSaver from "file-saver";
import * as XLSX from "xlsx";

const LockerOrders = () => {
  const [offset, setOffset] = useState(1);
  const [perPage, setPerPage] = useState(10);
  const [pageCount, setPageCount] = useState(0);
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(false);
  const [fromDate, setFromDate] = useState("");
  const [toDate, setToDate] = useState("");
  const [search, setSearch] = useState({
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
    lockerOrderNumber: {
      elementType: "input",
      elementConfig: {
        type: "text",
        placeholder: "شماره سفارش لاکر",
      },
      validation: {
        required: false,
      },
      errorMessage: "",
      valid: true,
      value: "",
    },
    trackNumber: {
      elementType: "input",
      elementConfig: {
        type: "text",
        placeholder: "کد رهگیری",
      },
      validation: {
        required: false,
      },
      errorMessage: "",
      valid: true,
      value: "",
    },
  });

  useEffect(() => {
    var info = {
      filter: {},
      pl: perPage,
      pn: offset,
    };
    var raw = JSON.stringify(info);
    var url = "management/api/v1/orders/searchOrdersWithLockerByFilter";
    fetchData(raw, url)
      .then((response) => response.json())
      .then((result) => {
        setPageCount(result.count / parseInt(perPage));
        setOrders(result.orders);
        setLoading(false);
      })
      .catch((error) => setLoading(false));
  }, []);

  const changeFromDate = (unix, formatted) => {
    setFromDate(formatted);
  };
  const changeToDate = (unix, formatted) => {
    setToDate(formatted);
  };
  const refresh = (event) => {
    var info = {
      filter: {},
      pl: perPage,
      pn: "1",
    };
    var raw = JSON.stringify(info);
    var url = "management/api/v1/orders/searchOrdersWithLockerByFilter";
    fetchData(raw, url)
      .then((response) => response.json())
      .then((result) => {
        const srch = search;
        for (let key in srch) {
          srch[key].value = "";
        }
        setSearch(srch);
        setFromDate("");
        setToDate("");
        setPageCount(result.count / parseInt(perPage));
        setOrders(result.orders);
        setLoading(false);
      })
      .catch((error) => setLoading(false));
  };

  const searchFn = (event) => {
    setOffset(1);
    var info = {
      filter: {
        orderNumber: search.orderNumber.value,
        lockerOrderNumber: search.lockerOrderNumber.value,
        trackNumber: search.trackNumber.value,
        fromDate: fromDate,
        toDate: toDate,
      },
      pl: perPage,
      pn: "1",
    };
    var raw = JSON.stringify(info);
    var url = "management/api/v1/orders/searchOrdersWithLockerByFilter";
    fetchData(raw, url)
      .then((response) => response.json())
      .then((result) => {
        setPageCount(result.count / parseInt(perPage));
        setOrders(result.orders);
        setLoading(false);
      })
      .catch((error) => setLoading(false));
  };
  const exportToCSV = () => {
    var info = {
      filter: {
        orderNumber: search.orderNumber.value,
        lockerOrderNumber: search.lockerOrderNumber.value,
        trackNumber: search.trackNumber.value,
        fromDate: fromDate,
        toDate: toDate,
      },
      pl: "1048576",
      pn: "1",
    };
    var raw = JSON.stringify(info);
    var url = "management/api/v1/orders/searchOrdersWithLockerByFilter";
    setLoading(true);
    fetchData(raw, url)
      .then((response) => response.json())
      .then((result) => {
        setLoading(false);
        if (result.status == 0) {
          let exportOrder = [];
          let count = 0;
          result.orders.map((o) => {
            count++;
            exportOrder.push({
              ردیف: count,
              "شماره سفارش": o.orderNumber,
              "شماره پیگیری": o.trackNumber,
              "تاریخ ثبت": o.registerDate,
              "نام ثبت کننده": o.registerName + " " + o.registerLastName,
              "شماره همراه ثبت کننده": o.registerCellNumber,
              "شماره سفارش لاکر:": o.lockerOrderNumber,
              "لاکر:": o.lockerName,
              "شهر مقصد": o.destinationCityDescription,
              "مقصد پیشین": o.destinationText,
              "آدرس لاکر": o.lockerAddress,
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
      .catch((error) => setLoading(false));
  };

  const inputChangedHandler = (event, controlName) => {
    const updatedControls = updateObject(search, {
      [controlName]: updateObject(search[controlName], {
        value: event.target.value,
      }),
    });
    setSearch(updatedControls);
  };
  const handlePageClick = (e) => {
    setLoading(true);
    setOffset(e.selected + 1);
    var info = {
      filter: {
        orderNumber: search.orderNumber.value,
        lockerOrderNumber: search.lockerOrderNumber.value,
        trackNumber: search.trackNumber.value,
        fromDate: fromDate,
        toDate: toDate,
      },
      pn: e.selected + 1,
      pl: perPage,
    };
    var raw = JSON.stringify(info);
    var url = "management/api/v1/orders/searchOrdersWithLockerByFilter";
    fetchData(raw, url)
      .then((response) => response.json())
      .then((result) => {
        setPageCount(result.count / parseInt(perPage));
        setOrders(result.orders);
        setLoading(false);
      });
  };
  const formElementsArray = [];
  for (let key in search) {
    formElementsArray.push({
      id: key,
      config: search[key],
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
        changed={(event) => inputChangedHandler(event, formElement.id)}
      />
    );
  });

  form = (
    <div>
      <div className="row pl-4" dir="ltr" style={{ height: "0px" }}>
        <Button btnType="Refresh" clicked={refresh}></Button>
      </div>
      <div className="row pt-4">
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
        {form}
      </div>
      <div className="row pl-3 mt-3" dir="ltr">
        <div className="col-3 small-final-orders-btns">
          <div className="row text-left">
            <div className="col-6">
              <Button btnType="Search" clicked={searchFn}>
                جستجو
              </Button>
            </div>
            <div className="col-2">
              <Button btnType="Search" clicked={exportToCSV}>
                گزارش گیری
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
  let index = 0;
  const orderList =
    orders != null && orders.length != 0
      ? orders?.map((o) => {
          index += 1;
          return (
            <LockerOrder index={index + (offset - 1) * perPage} order={o} />
          );
        })
      : "";
  return (
    <>
      <LocalSearch class="OrdersSearch" form={form} />
      {orderList}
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
      ) : (
        ""
      )}
    </>
  );
};
export default LockerOrders;
