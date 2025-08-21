import Add from "@material-ui/icons/Add";
import React, { useRef } from "react";
import ReactPaginate from "react-paginate";
import Fade from "react-reveal/Fade";
import CashBack from "../../components/CashBack/CashBack";
import CashBackForm from "../../components/CashBackForm/CashBackForm";
import Button from "../../components/UI/Button/Button";
import Input from "../../components/UI/Input/Input";
import Search from "../../components/UI/Search/Search";
import Spinner from "../../components/UI/Spinner/Spinner";
import FetchData from "../../shared/fetchData";
import { checkValidity, updateObject } from "../../shared/utility";

const CashBackData = (props) => {
  const [loading, setLoading] = React.useState(false);
  const [cashForm, setCashForm] = React.useState(false);
  const [editCashBack, setEditCashBack] = React.useState(false);
  const [offset, setOffset] = React.useState(1);
  const [perPage, setPerPage] = React.useState(3);
  const [pageCount, setPageCount] = React.useState(0);
  const [cashBacks, setCashBacks] = React.useState([]);
  const [cashBack, setCashBack] = React.useState("");
  const [cashBackId, setCashBackId] = React.useState("");
  const [search, setSearch] = React.useState({
    description: {
      elementType: "input",
      elementConfig: {
        type: "text",
        placeholder: "شرح بازگشت پول (کش بک)",
      },
      valid: true,
      value: "",
    },
  });
  const childRef = useRef();
  React.useEffect(() => {
    setLoading(true);
    var info = {
      pl: perPage,
      pn: offset,
    };
    var raw = JSON.stringify(info);
    var url = "management/api/v1/cashbacks/getCashBacks";
    FetchData(raw, url)
      .then((response) => response.json())
      .then((result) => {
        setLoading(false);
        if (result.status == 0) {
          setCashBacks(result.cashBacks);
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
    var url = "management/api/v1/cashbacks/getCashBacks";
    FetchData(raw, url)
      .then((response) => response.json())
      .then((result) => {
        setLoading(false);
        if (result.status == 0) {
          setCashBacks(result.cashBacks);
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
      cashBack: {
        description: search.description.value,
      },
      pl: perPage,
      pn: "1",
    };
    var raw = JSON.stringify(info);
    var url = "management/api/v1/cashbacks/getCashBacks";
    FetchData(raw, url)
      .then((response) => response.json())
      .then((result) => {
        setLoading(false);
        if (result.status == 0) {
          setCashBacks(result.cashBacks);
          setPageCount(result.count / parseInt(perPage));
        }
      })
      .catch((error) => setLoading(false));
  };
  const handlePageClick = (e) => {
    setLoading(true);
    setOffset(e.selected + 1);
    var info = {
      cashBack: {
        description: search.description.value,
      },
      pl: perPage,
      pn: e.selected + 1,
    };
    var raw = JSON.stringify(info);
    var url = "management/api/v1/cashbacks/getCashBacks";
    FetchData(raw, url)
      .then((response) => response.json())
      .then((result) => {
        setLoading(false);
        if (result.status == 0) {
          setCashBacks(result.cashBacks);
          setPageCount(result.count / parseInt(perPage));
        }
      })
      .catch((error) => setLoading(false));
  };
  const addCash = (event) => {
    setCashForm(true);
    setCashBack("");
    setEditCashBack(false);
  };
  const cashBackFormToggle = (event, value) => {
    if (!value) {
      setLoading(true);
      var info = {
        cashBack: {
          description: search.description.value,
        },
        pl: perPage,
        pn: offset,
      };
      var raw = JSON.stringify(info);
      var url = "management/api/v1/cashbacks/getCashBacks";
      FetchData(raw, url)
        .then((response) => response.json())
        .then((result) => {
          setLoading(false);
          if (result.status == 0) {
            setCashBacks(result.cashBacks);
            setPageCount(result.count / parseInt(perPage));
            setCashForm(value);
          }
        })
        .catch((error) => setLoading(false));
    } else {
      setCashForm(value);
    }
  };
  const editCash = (event, id) => {
    const dscts = cashBacks.filter((d) => d.id == id);
    setCashBackId(id);
    if (dscts != null && dscts.length != 0) {
      setEditCashBack(true);
      setCashBack(dscts[0]);
      setCashForm(true);
    }
  };
  const editCashConfirm = (event) => {
    const dscts = cashBacks.filter((d) => d.id == cashBackId);
    if (dscts != null && dscts.length != 0) {
      setEditCashBack(true);
      setCashBack(dscts[0]);
      setCashForm(true);
    }
  };
  const afterCloseModal = (event) => {};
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
          </div>
        </div>
      </div>
    </div>
  );
  const spinner = loading ? <Spinner /> : "";
  const permission = sessionStorage.getItem("permission");
  const cashList =
    cashBacks != null && cashBacks.length != 0
      ? cashBacks.map((d) => {
          return (
            <CashBack
              reloadGrid={searchFn}
              editCashBack={editCash}
              cashBack={d}
            />
          );
        })
      : "";
  return (
    <div>
      {spinner}
      {!cashForm ? (
        <Fade left when={!cashForm}>
          <Search form={form} />
          {permission != null && permission.includes("DISCOUNT_WRITE") ? (
            <div className="row justify-content-center mt-3 ml-3">
              <div className="GeoNameGeneralBtn">
                <div onClick={addCash} className="Add">
                  <Add className="GeoNameIcon" />
                </div>
              </div>
            </div>
          ) : (
            ""
          )}
          <div className="mt-3">{cashList}</div>
          {cashBacks != null && cashBacks.length != 0 ? (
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
        <div>
          <Fade left when={cashForm}>
            <CashBackForm
              editCashBack={editCashBack}
              cashBack={cashBack}
              cashBackFormToggle={cashBackFormToggle}
            />
          </Fade>
        </div>
      )}
    </div>
  );
};
export default CashBackData;
