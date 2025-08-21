import { Collapse } from "@material-ui/core";
import Add from "@material-ui/icons/Add";
import React from "react";
import ReactPaginate from "react-paginate";
import Carrier from "../../components/Bazar/Carrier";
import CarrierForm from "../../components/Bazar/CarrierForm";
import Button from "../../components/UI/Button/Button";
import Input from "../../components/UI/Input/Input";
import Search from "../../components/UI/Search/Search";
import Spinner from "../../components/UI/Spinner/Spinner";
import FetchData from "../../shared/fetchData";
import { checkValidity, updateObject } from "../../shared/utility";
import "./Bazar.css";

const Carriers = () => {
  const [loading, setLoading] = React.useState(false);
  const [carriers, setCarriers] = React.useState([]);
  const [offset, setOffset] = React.useState(1);
  const [perPage, setPerPage] = React.useState(10);
  const [pageCount, setPageCount] = React.useState(0);
  const [showForm, setShowForm] = React.useState(false);
  const [edit, setEdit] = React.useState(false);
  const [carrierId, setCarrierId] = React.useState("");
  const [search, setSearch] = React.useState({
    name: {
      elementType: "input",
      elementConfig: {
        type: "text",
        placeholder: "نام",
      },
      valid: true,
      value: "",
    },
    cellNumber: {
      elementType: "input",
      elementConfig: {
        type: "text",
        placeholder: "تلفن همراه",
      },
      valid: true,
      value: "",
    },
    nationalId: {
      elementType: "input",
      elementConfig: {
        type: "text",
        placeholder: "کدملی",
      },
      valid: true,
      value: "",
    },
  });

  React.useEffect(() => {
    var info = {
      carrier: {},
      pl: perPage,
      pn: offset,
    };
    var raw = JSON.stringify(info);
    var url = "management/api/v1/bazarCarriers/getCarriers";
    FetchData(raw, url)
      .then((response) => response.json())
      .then((result) => {
        setLoading(false);
        if (result.status == 0) {
          setCarriers(result.carriers);
          setPageCount(parseInt(result.count) / parseInt(perPage));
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
      carrier: {},
      pl: perPage,
      pn: offset,
    };
    var raw = JSON.stringify(info);
    var url = "management/api/v1/bazarCarriers/getCarriers";
    FetchData(raw, url)
      .then((response) => response.json())
      .then((result) => {
        setLoading(false);
        if (result.status == 0) {
          setCarriers(result.carriers);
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
      carrier: {
        name: !!search.name.value ? search.name.value : null,
        cellNumber: !!search.cellNumber.value ? search.cellNumber.value : null,
        nationalId: !!search.nationalId.value ? search.nationalId.value : null,
      },
      pl: perPage,
      pn: "1",
    };
    var raw = JSON.stringify(info);
    var url = "management/api/v1/bazarCarriers/getCarriers";
    FetchData(raw, url)
      .then((response) => response.json())
      .then((result) => {
        setLoading(false);
        if (result.status == 0) {
          setCarriers(result.carriers);
          setPageCount(result.count / parseInt(perPage));
        }
      })
      .catch((error) => setLoading(false));
  };
  const handlePageClick = (e) => {
    setLoading(true);
    setOffset(e.selected + 1);
    var info = {
      carrier: {
        name: !!search.name.value ? search.name.value : null,
        cellNumber: !!search.cellNumber.value ? search.cellNumber.value : null,
        nationalId: !!search.cellNumber.value ? search.nationalId.value : null,
      },
      pl: perPage,
      pn: e.selected + 1,
    };
    var raw = JSON.stringify(info);
    var url = "management/api/v1/bazarCarriers/getCarriers";
    FetchData(raw, url)
      .then((response) => response.json())
      .then((result) => {
        setLoading(false);
        if (result.status == 0) {
          setCarriers(result.carriers);
          setPageCount(result.count / parseInt(perPage));
        }
      })
      .catch((error) => setLoading(false));
  };
  // const exportToCSV = (event) => {
  //     setLoading(true)
  //     var info = {
  //         "carrier": {
  //             "carrierName": !!search.carrierName.value ? search.carrierName.value : null,
  //             "carrierCode": !!search.carrierCode.value ? search.carrierCode.value : null,
  //         },
  //         "pl": "1048576",
  //         "pn": "1",
  //     }
  //     var raw = JSON.stringify(info)
  //     var url = permission.includes != null && permission.includes('ADMIN_READ') ?
  //         'management/api/v1/bazarCarriers/getCarriers'
  //         :
  //         'management/api/v1/bazarCarriers/getUnitCarriers'
  //     FetchData(raw, url).then(response => response.json())
  //         .then(result => {
  //             setLoading(false)
  //             if (result.status == 0) {
  //                 setLoading(false)
  //                 let exportOrder = []
  //                 let count = 0

  //                 result.carriers.map(c => {
  //                     count++
  //                     exportOrder.push({
  //                         "شماره سفارش": c.orderNumber,
  //                         "وضعیت سفارش": c.cycleStateText,
  //                         "نام مشتری": c.accountName + " " + c.accountLastName,
  //                         "شماره همراه مشتری": c.accountCellNumber,
  //                         "تعداد بسته بزرگ": c.largeCount,
  //                         "تعداد بسته متوسط": c.mediumCount,
  //                         "تعداد بسته کوچک": c.smallCount,
  //                         "نام حامل": c.carrierName,
  //                         "تلفن همراه حامل": c.carrierCellNumber,
  //                         "تاریخ و ساعت پیامک": !!c.smsDate ? c.smsDate + "-" + c.smsTime : "",
  //                         "تاریخ ثبت": !!c.registerDate
  //                             ? c.registerDate + "-" + c.registerTime
  //                             : "",
  //                         "تاریخ پذیرش": !!c.acceptDate
  //                             ? c.acceptDate + "-" + c.acceptTime
  //                             : "",
  //                         "توضیحات سفارش": c.orderComment,
  //                     })
  //                 })

  //                 const fileType =
  //                     "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet;charset=UTF-8";
  //                 const fileExtension = ".xlsx";
  //                 const ws = XLSX.utils.json_to_sheet(exportOrder);
  //                 const wb = { Sheets: { data: ws }, SheetNames: ["data"] };
  //                 const excelBuffer = XLSX.write(wb, { bookType: "xlsx", type: "array" });
  //                 const data = new Blob([excelBuffer], { type: fileType });
  //                 FileSaver.saveAs(data, 'discounts' + fileExtension)
  //             }
  //         })
  //         .catch(error => setLoading(false))
  // }
  const viewCarrier = (id) => {};
  const addNewCarrier = () => {
    setEdit(false);
    setCarrierId("");
    setShowForm(true);
  };
  const editCarrier = (id) => {
    setEdit(true);
    setCarrierId(id);
    setShowForm(true);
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
      <div className="row small-geo-srch">{form}</div>
      <div className="row pl-3 mt-3" dir="ltr">
        <div className="col-3 small-final-carriers-btns">
          <div className="row text-left">
            <div className="col-6">
              <Button btnType="Search" clicked={searchFn}>
                جستجو
              </Button>
            </div>
            {/* <div className="col-6">
                        <Button btnType="Search" clicked={exportToCSV}>گزارشگیری</Button>
                    </div> */}
          </div>
        </div>
      </div>
    </div>
  );
  const spinner = loading ? <Spinner /> : null;
  const orderList =
    carriers != null && carriers.length != 0
      ? carriers.map((d) => {
          return (
            <Carrier
              reloadGrid={() => searchFn()}
              viewCarrier={viewCarrier}
              editCarrier={editCarrier}
              carrier={d}
            />
          );
        })
      : null;
  return (
    <div>
      <Collapse in={!showForm}>
        {spinner}
        <Search form={form} />
        <div className="row justify-content-center mt-3 ml-3">
          <div className="GeneralBtn" style={{ width: "90%" }}>
            <div onClick={addNewCarrier} className="Add">
              <Add className="FaqIcon" />
            </div>
          </div>
        </div>
        <div className="row justify-content-center w-100 ml-0 mr-0 mt-3">
          {orderList}
        </div>
        {carriers != null && carriers.length != 0 ? (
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
      </Collapse>
      <Collapse in={showForm}>
        <CarrierForm
          backAndReload={() => {
            setEdit(false);
            setShowForm(false);
            searchFn();
          }}
          back={() => {
            setEdit(false);
            setShowForm(false);
          }}
          edit={edit}
          carrierId={carrierId}
        />
      </Collapse>
    </div>
  );
};
export default Carriers;
