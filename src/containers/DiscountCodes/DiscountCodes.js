import React from "react";
import ReactPaginate from "react-paginate";
import Spinner from "../../components/UI/Spinner/Spinner";
import FetchData from "../../shared/fetchData";
import { updateObject, checkValidity } from "../../shared/utility";
import Input from "../../components/UI/Input/Input";
import Button from "../../components/UI/Button/Button";
import Search from "../../components/UI/Search/Search";
import Add from "@material-ui/icons/Add";
import Fade from "react-reveal/Fade";
import DiscountCodeForm from "../../components/DiscountCodeForm/DiscountCodeForm";
import DiscountCode from "../../components/DiscountCode/DiscountCode";
import * as FileSaver from "file-saver";
import * as XLSX from "xlsx";
const DiscountCodes = (props) => {
  const [loading, setLoading] = React.useState(false);
  const [discountCodeForm, setDiscountCodeForm] = React.useState(false);
  const [editDiscount, setEditDiscount] = React.useState(false);
  const [viewDiscount, setViewDiscount] = React.useState(false);
  const [discount, setDiscount] = React.useState("");
  const [offset, setOffset] = React.useState(1);
  const [perPage, setPerPage] = React.useState(3);
  const [pageCount, setPageCount] = React.useState(0);
  const [discountCodes, setDiscountCodes] = React.useState([]);
  const [search, setSearch] = React.useState({
    discountCode: {
      elementType: "input",
      elementConfig: {
        type: "text",
        placeholder: "کد تخفیف",
      },
      valid: true,
      value: "",
    },
    description: {
      elementType: "input",
      elementConfig: {
        type: "text",
        placeholder: "شرح کد تخفیف",
      },
      valid: true,
      value: "",
    },
  });
  React.useEffect(() => {
    setLoading(true);
    var info = {
      pl: perPage,
      pn: offset,
    };
    var raw = JSON.stringify(info);
    var url = "management/api/v1/discountcodes/getDiscountCodes";
    FetchData(raw, url)
      .then((response) => response.json())
      .then((result) => {
        setLoading(false);
        if (result.status == 0) {
          setDiscountCodes(result.discountCodes);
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
      pl: perPage,
      pn: offset,
    };
    var raw = JSON.stringify(info);
    var url = "management/api/v1/discountcodes/getDiscountCodes";
    FetchData(raw, url)
      .then((response) => response.json())
      .then((result) => {
        setLoading(false);
        if (result.status == 0) {
          setDiscountCodes(result.discountCodes);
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
      discountCode: {
        discountCode: search.discountCode.value,
        description: search.description.value,
      },
      pl: perPage,
      pn: "1",
    };
    var raw = JSON.stringify(info);
    var url = "management/api/v1/discountcodes/getDiscountCodes";
    FetchData(raw, url)
      .then((response) => response.json())
      .then((result) => {
        setLoading(false);
        if (result.status == 0) {
          setDiscountCodes(result.discountCodes);
          setPageCount(result.count / parseInt(perPage));
        }
      })
      .catch((error) => setLoading(false));
  };
  const handlePageClick = (e) => {
    setLoading(true);
    setOffset(e.selected + 1);
    var info = {
      discountCode: {
        discountCode: search.discountCode.value,
        description: search.description.value,
      },
      pl: perPage,
      pn: e.selected + 1,
    };
    var raw = JSON.stringify(info);
    var url = "management/api/v1/discountcodes/getDiscountCodes";
    FetchData(raw, url)
      .then((response) => response.json())
      .then((result) => {
        setLoading(false);
        if (result.status == 0) {
          setDiscountCodes(result.discountCodes);
          setPageCount(result.count / parseInt(perPage));
        }
      })
      .catch((error) => setLoading(false));
  };
  const addDiscountCode = (event) => {
    setDiscountCodeForm(true);
    setDiscount("");
    setEditDiscount(false);
  };
  const discountCodeFormToggle = (event, value) => {
    if (!value) {
      setLoading(true);
      var info = {
        discountCode: {
          discountCode: search.discountCode.value,
          description: search.description.value,
        },
        pl: perPage,
        pn: offset,
      };
      var raw = JSON.stringify(info);
      var url = "management/api/v1/discountcodes/getDiscountCodes";
      FetchData(raw, url)
        .then((response) => response.json())
        .then((result) => {
          setLoading(false);
          if (result.status == 0) {
            setDiscountCodes(result.discountCodes);
            setPageCount(result.count / parseInt(perPage));
            setDiscountCodeForm(value);
          }
        })
        .catch((error) => setLoading(false));
    } else {
      setDiscountCodeForm(value);
    }
  };
  const editDiscountCode = (event, id) => {
    const dscts = discountCodes.filter((d) => d.id == id);
    if (dscts != null && dscts.length != 0) {
      if (dscts[0].isFinal != null && dscts[0].isFinal == "1") {
        return false;
      } else {
        setEditDiscount(true);
        setViewDiscount(false);
        setDiscount(dscts[0]);
        setDiscountCodeForm(true);
      }
    }
  };
  const viewDiscountCode = (event, id) => {
    const dscts = discountCodes.filter((d) => d.id == id);
    if (dscts != null && dscts.length != 0) {
      setEditDiscount(true);
      setViewDiscount(true);
      setDiscount(dscts[0]);
      setDiscountCodeForm(true);
    }
  };
  const exportToCSV = (event) => {
    setLoading(true);
    var info = {
      filter: {
        discountCode: search.discountCode.value,
        description: search.description.value,
      },
      pl: "1048576",
      pn: "1",
    };
    var raw = JSON.stringify(info);
    var url = "management/api/v1/discountcodes/getDiscountCodeReport";
    FetchData(raw, url)
      .then((response) => response.json())
      .then((result) => {
        setLoading(false);
        if (result.status == 0) {
          setLoading(false);
          let exportOrder = [];
          let count = 0;

          result.discountCodes.map((o) => {
            count++;
            exportOrder.push({
              ردیف: count,
              "کد تخفیف": o.discountCode,
              "مبلغ تخفیف": o.discountCodeAmount,
              "نام مشتری":
                o.accountName != null
                  ? o.accountName + " " + o.accountLastName
                  : "",
              "آدرس مشتری": o.accountAddress,
              "همراه مشتری": o.accountCellNumber,
              "شماره سفارش": o.orderNumber,
              "شهر فرستنده": o.originCity,
              "شهر گیرنده": o.destinationCity,
              "نوع سرویس":
                o.serviceType != null &&
                o.serviceType != "" &&
                o.serviceType == "N"
                  ? "اکونومی"
                  : o.serviceType == "E"
                  ? "اکسپرس"
                  : "",
              "زمان استفاده":
                o.registerDate != null
                  ? o.registerDate + "-" + o.registerTime
                  : "",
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
      <div className="row pl-4" dir="ltr" style={{ height: "0px" }}>
        <Button btnType="Refresh" clicked={refreshFn}></Button>
      </div>
      <div className="row small-geo-srch">{form}</div>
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
  const spinner = loading ? <Spinner /> : "";
  const permission = sessionStorage.getItem("permission");
  const discountCodeList =
    discountCodes != null && discountCodes.length != 0
      ? discountCodes.map((d) => {
          return (
            <DiscountCode
              viewDiscountCode={viewDiscountCode}
              reloadGrid={searchFn}
              editDiscountCode={editDiscountCode}
              discountCode={d}
            />
          );
        })
      : "";
  return (
    <div>
      {spinner}
      {!discountCodeForm ? (
        <Fade left when={!discountCodeForm}>
          <Search form={form} />
          {permission != null && permission.includes("DISCOUNT_WRITE") ? (
            <div className="row justify-content-center mt-3 ml-3">
              <div className="GeoNameGeneralBtn">
                <div onClick={addDiscountCode} className="Add">
                  <Add className="GeoNameIcon" />
                </div>
              </div>
            </div>
          ) : (
            ""
          )}
          <div className="mt-3">{discountCodeList}</div>
          {discountCodes != null && discountCodes.length != 0 ? (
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
        </Fade>
      ) : (
        <Fade left when={discountCodeForm}>
          <DiscountCodeForm
            viewDiscount={viewDiscount}
            editDiscount={editDiscount}
            discountCode={discount}
            discountCodeFormToggle={discountCodeFormToggle}
          />
        </Fade>
      )}
    </div>
  );
};
export default DiscountCodes;
