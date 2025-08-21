import * as FileSaver from "file-saver";
import React, { useEffect, useState } from "react";
import ReactPaginate from "react-paginate";
import * as XLSX from "xlsx";
import Ticket from "../../components/Ticket/Ticket";
import Button from "../../components/UI/Button/Button";
import DatePicker from "../../components/UI/DatePicker/DatePicker";
import Input from "../../components/UI/Input/Input";
import LocalSearch from "../../components/UI/Search/Search";
import SelectBox from "../../components/UI/Select/Select";
import FetchData from "../../shared/fetchData";
import { checkValidity, updateObject } from "../../shared/utility";

const Tickets = (props) => {
  const [ticketReasons, setTicketReasons] = useState([]);
  const [ticketReason, setTicketReason] = useState("");
  const [tickets, setTickets] = useState([]);
  const [loading, setLoading] = useState(false);
  const [offset, setOffset] = React.useState(1);
  const [perPage, setPerPage] = React.useState(3);
  const [pageCount, setPageCount] = React.useState(0);
  const [fromDate, setFromDate] = React.useState("");
  const [toDate, setToDate] = React.useState("");
  const [states, setSates] = useState([
    {
      value: "REVIEWING",
      label: "در حال بررسی",
    },
    {
      value: "FINAL",
      label: "بسته شده",
    },
  ]);
  const [state, setState] = useState("");
  const [search, setSearch] = React.useState({
    subject: {
      elementType: "input",
      elementConfig: {
        type: "text",
        placeholder: "موضوع",
      },
      valid: true,
      value: "",
    },
    description: {
      elementType: "input",
      elementConfig: {
        type: "text",
        placeholder: "شرح موضوع",
      },
      valid: true,
      value: "",
    },
    accountCellNumber: {
      elementType: "input",
      elementConfig: {
        type: "text",
        placeholder: "تلفن همراه",
      },
      valid: true,
      value: "",
    },
  });
  useEffect(() => {
    var raw = JSON.stringify({});
    var url = "management/api/v1/tickets/getTicketReasons";
    FetchData(raw, url)
      .then((response) => response.json())
      .then((result) => {
        setLoading(false);
        if (result.status == 0) {
          setTicketReasons(result.ticketReasons);
        }
      })
      .catch((error) => setLoading(false));
    var info = {
      pl: perPage,
      pn: offset,
    };
    getTicketData(info);
  }, []);
  const getTicketData = (info) => {
    setLoading(true);
    var raw = JSON.stringify(info);
    var url = "management/api/v1/tickets/getTickets";
    FetchData(raw, url)
      .then((response) => response.json())
      .then((result) => {
        setLoading(false);
        if (result.status == 0) {
          setTickets(result.tickets);
          setPageCount(result.count / parseInt(perPage));
        }
      })
      .catch((error) => setLoading(false));
  };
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
    setFromDate("");
    setToDate("");
    const srch = search;
    for (let key in search) {
      srch[key].value = "";
    }
    setTicketReason("");
    var info = {
      pl: perPage,
      pn: offset,
    };
    getTicketData(info);
  };
  const changeState = (selectedOption) => {
    setState(selectedOption);
  };
  const searchFn = (event) => {
    setLoading(true);
    setOffset(1);
    var info = {
      ticket: {
        subject: search.subject.value,
        description: search.description.value,
        accountCellNumber: search.accountCellNumber.value,
        fromDate: fromDate,
        toDate: toDate,
        ticketReasonId:
          ticketReason != "" && ticketReason != null ? ticketReason.value : "",
        state: state != "" && state != null ? state.value : "",
      },
      pl: perPage,
      pn: "1",
    };
    getTicketData(info);
  };
  const exportToCSV = (event) => {
    var info = {
      ticket: {
        subject: search.subject.value,
        description: search.description.value,
        accountCellNumber: search.accountCellNumber.value,
        fromDate: fromDate,
        toDate: toDate,
        ticketReasonId:
          ticketReason != "" && ticketReason != null ? ticketReason.value : "",
        state: state != "" && state != null ? state.value : "",
      },
      pl: "1048576",
      pn: "1",
    };
    setLoading(true);
    var raw = JSON.stringify(info);
    var url = "management/api/v1/tickets/getTickets";
    FetchData(raw, url)
      .then((response) => response.json())
      .then((result) => {
        setLoading(false);
        if (result.status == 0) {
          let exportOrder = [];
          let count = 0;
          const order = result.tickets.map((o) => {
            count++;
            exportOrder.push({
              ردیف: count,
              "موضوع تیکت": o.subject,
              "نام ثبت کننده": o.accountName,
              "نام خانوادگی ثبت کننده": o.accountLastName,
              "تلفن همراه ثبت کننده": o.accountCellNumber,
              "شماره سفارش مربوطه": o.orderNumber,
              علت: o.ticketReasonDescription,
              "وضعیت تیکت": o.stateText,
              "شرح موضوع": o.description,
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
  const handlePageClick = (e) => {
    setLoading(true);
    setOffset(e.selected + 1);
    var info = {
      ticket: {
        subject: search.subject.value,
        description: search.description.value,
        accountCellNumber: search.accountCellNumber.value,
        fromDate: fromDate,
        toDate: toDate,
        ticketReasonId:
          ticketReason != "" && ticketReason != null ? ticketReason.value : "",
        state: state != "" && state != null ? state.value : "",
      },
      pl: perPage,
      pn: e.selected + 1,
    };
    getTicketData(info);
  };

  const ticketReasonChange = (value) => {
    setTicketReason(value);
  };
  const changeFromDate = (unix, formatted) => {
    setFromDate(formatted);
  };
  const changeToDate = (unix, formatted) => {
    setToDate(formatted);
  };
  const ticketList =
    tickets != null && tickets.length != 0
      ? tickets.map((d) => {
          return <Ticket reloadGrid={searchFn} ticket={d} />;
        })
      : "";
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
  const ticketReasonList = [];
  if (ticketReasons != null && ticketReasons.length != 0) {
    ticketReasons.map((t) => {
      ticketReasonList.push({
        value: t.id,
        label: t.description,
      });
    });
  }
  form = (
    <div>
      <div className="row pl-4" dir="ltr">
        <Button btnType="Refresh" clicked={refreshFn}></Button>
      </div>
      <div className="row small-geo-srch">
        {form}
        <SelectBox
          name="form-field-name"
          value={ticketReason}
          placeholder="علت تیکت"
          options={ticketReasonList}
          onChange={ticketReasonChange}
          col="3 mt-3"
        />
        <SelectBox
          name="form-field-name"
          value={state}
          placeholder="وضعیت"
          options={states}
          onChange={changeState}
          col="3 mt-3"
        />
        <DatePicker
          col="3 mt-3"
          search={true}
          value={fromDate}
          placeHolder="از تاریخ"
          change={changeFromDate}
        />
        <DatePicker
          col="3 mt-3"
          search={true}
          value={toDate}
          placeHolder="تا تاریخ"
          change={changeToDate}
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
  return (
    <div>
      <LocalSearch form={form} />
      <div className="mt-3">{ticketList}</div>
      {tickets != null && tickets.length != 0 ? (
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
    </div>
  );
};
export default Tickets;
