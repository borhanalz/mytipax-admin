import * as FileSaver from "file-saver";
import React, { useEffect, useState } from "react";
import * as XLSX from "xlsx";
import FetchData from "../../../shared/fetchData";
import Button from "../../UI/Button/Button";
import DatePickerClass from "../../UI/DatePicker/DatePicker";
import LocalSearch from "../../UI/Search/Search";
import SelectBox from "../../UI/Select/Select";
import "../MarketerReports.css";
const MarketerDetail = () => {
  const [loading, setLoading] = useState(false);
  const [orderFromDate, setOrderFromDate] = useState("");
  const [orderToDate, setOrderToDate] = useState("");
  const [marketers, setMarketers] = useState([]);
  const [marketer, setMarketer] = useState("");

  useEffect(() => {
    var info = {
      account: {},
      pl: "1048576",
      pn: "1",
    };
    var raw = JSON.stringify(info);
    var url = "management/api/v1/accounts/getMarketers";
    setLoading(true);
    FetchData(raw, url)
      .then((response) => response.json())
      .then((result) => {
        setLoading(false);
        if (result.status == "0") {
          setMarketers(result.accounts);
        }
      })
      .catch((error) => setLoading(false));
  }, []);
  const exportToCSV = () => {
    var info = {
      filter: {
        orderFromDate: orderFromDate,
        orderToDate: orderToDate,
        accountId: marketer != null && marketer != "" ? marketer.value : "",
      },
      pl: "1048576",
      pn: "1",
    };
    var raw = JSON.stringify(info);
    var url = "management/api/v1/accounts/getMarketerDetailReport";
    setLoading(true);
    FetchData(raw, url)
      .then((response) => response.json())
      .then((result) => {
        setLoading(false);
        if (result.status == 0) {
          let exportResult = [];
          result.accounts.map((a) => {
            exportResult.push({
              "نام مشتری": a.name,
              "نام خانوادگی مشتری": a.lastName,
              "تلفن همراه مشتری": a.cellNumber,
              "شماره سفارش": a.orderNumber,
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
  const marketerChange = (value) => {
    setMarketer(value);
  };
  const marketerList = [];
  if (marketers != null && marketers != undefined) {
    marketers.map((m) => {
      marketerList.push({
        value: m.id,
        label: m.name + " " + m.lastName,
      });
    });
  }
  const reportSearch = (
    <>
      <div className="row" dir="rtl">
        <div className="col-4">
          <DatePickerClass
            search={true}
            value={orderFromDate}
            placeHolder="از تاریخ"
            change={changeFromDate}
          />
        </div>
        <div className="col-4">
          <DatePickerClass
            search={true}
            value={orderToDate}
            placeHolder="تا تاریخ"
            change={changeToDate}
          />
        </div>
        <SelectBox
          name="form-field-name"
          value={marketer}
          placeholder="بازاریاب"
          options={marketerList}
          onChange={marketerChange}
          col="4"
        />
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
      <div className="col-12">
        <LocalSearch class="OrdersSearch" form={reportSearch} />
      </div>
    </div>
  );
};
export default MarketerDetail;
