import * as FileSaver from "file-saver";
import React, { useState } from "react";
import * as XLSX from "xlsx";
import FetchData from "../../../shared/fetchData";
import Button from "../../UI/Button/Button";
import DatePickerClass from "../../UI/DatePicker/DatePicker";
import LocalSearch from "../../UI/Search/Search";
import "../AccountReports.css";
const HasOrderWithCustomDate = () => {
  const [loading, setLoading] = useState(false);
  const [orderFromDate, setOrderFromDate] = useState("");
  const [orderToDate, setOrderToDate] = useState("");
  const [notOrderFromDate, setNotOrderFromDate] = useState("");
  const [notOrderToDate, setNotOrderToDate] = useState("");

  const exportToCSV = () => {
    var info = {
      filter: {
        orderFromDate: orderFromDate,
        orderToDate: orderToDate,
        notOrderFromDate: notOrderFromDate,
        notOrderToDate: notOrderToDate,
      },
      pl: "1048576",
      pn: "1",
    };
    var raw = JSON.stringify(info);
    var url = "management/api/v1/accounts/getAccountOrdersWithCustomDate";
    setLoading(true);
    FetchData(raw, url)
      .then((response) => response.json())
      .then((result) => {
        setLoading(false);
        if (result.status == 0) {
          let exportResult = [];
          result.accounts.sort((a, b) => {
            return a.orderCount > b.orderCount ? -1 : 1;
          });
          result.accounts.map((a) => {
            exportResult.push({
              "نام مشتری": a.name,
              "نام خانوادگی مشتری": a.lastName,
              "تلفن همراه مشتری": a.cellNumber,
              "تعداد کل سفارشات": a.orderCount,
            });
          });
          const fileType =
            "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet;charset=UTF-8";
          const fileExtension = ".xlsx";
          const ws = XLSX.utils.json_to_sheet(exportResult);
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
  const changeFromDate = (unix, formatted) => {
    setOrderFromDate(formatted);
  };
  const changeToDate = (unix, formatted) => {
    setOrderToDate(formatted);
  };
  const changeNotFromDate = (unix, formatted) => {
    setNotOrderFromDate(formatted);
  };
  const changeNotToDate = (unix, formatted) => {
    setNotOrderToDate(formatted);
  };
  const reportSearch = (
    <>
      <div className="row justify-content-center">
        <div className="col-3">
          <DatePickerClass
            search={true}
            value={orderToDate}
            placeHolder="تا تاریخ"
            change={changeToDate}
          />
        </div>
        <div className="col-3">
          <DatePickerClass
            search={true}
            value={orderFromDate}
            placeHolder="از تاریخ"
            change={changeFromDate}
          />
        </div>
        <div className="col-4">در این بازه زمانی سفارش داشته باشد</div>
      </div>
      <div className="row justify-content-center mt-3">
        <div className="col-3">
          <DatePickerClass
            search={true}
            value={notOrderToDate}
            placeHolder="تا تاریخ"
            change={changeNotToDate}
          />
        </div>
        <div className="col-3">
          <DatePickerClass
            search={true}
            value={notOrderFromDate}
            placeHolder="از تاریخ"
            change={changeNotFromDate}
          />
        </div>
        <div className="col-4">در این بازه زمانی سفارش نداشته باشد</div>
      </div>
      <div className="row mt-5" dir="ltr">
        <div className="col-2">
          <Button btnType="Success" clicked={exportToCSV}>
            گزارش گیری
          </Button>
        </div>
      </div>
    </>
  );
  return (
    <div className="row justify-content-center">
      <div className="col-10">
        <LocalSearch class="OrdersSearch" form={reportSearch} />
      </div>
    </div>
  );
};
export default HasOrderWithCustomDate;
