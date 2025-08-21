import React, { useEffect, useState } from "react";
import ReactPaginate from "react-paginate";
import { useHistory } from "react-router-dom";
import ReturnCash from "../../../components/ReturnCash/ReturnCash";
import Button from "../../../components/UI/Button/Button";
import Input from "../../../components/UI/Input/Input";
import LocalSearch from "../../../components/UI/Search/Search";
import fetchData from "../../../shared/fetchData";
import { updateObject } from "../../../shared/utility";
import ShowAllAccountInfo from "../ShowAllAccountInfo";
import "./SettledReturnCash.css";

const NotSettledReturnCash = (props) => {
  const [loading, setLoading] = useState(false);
  const [showAllReturns, setShowAllReturns] = useState(false);
  const [offset, setOffset] = useState(1);
  const [perPage, setPerPage] = useState(5);
  const [perPageRow, setPerPageRow] = useState(18);
  const [pageCount, setPageCount] = useState(0);
  const [returnCashs, setReturnCashs] = useState([]);
  const [returnCashId, setReturnCashId] = useState("");
  const [returnCash, setReturnCash] = useState("");
  let history = useHistory();
  const [search, setSearch] = useState({
    bankCardNumber: {
      elementType: "input",
      elementConfig: {
        type: "text",
        placeholder: "شماره کارت",
      },
      validation: {
        required: false,
      },
      errorMessage: "",
      valid: true,
      value: "",
    },
    accountName: {
      elementType: "input",
      elementConfig: {
        type: "text",
        placeholder: "نام مشتری",
      },
      validation: {
        required: false,
      },
      errorMessage: "",
      valid: true,
      value: "",
    },
    accountLastName: {
      elementType: "input",
      elementConfig: {
        type: "text",
        placeholder: "نام خانوادگی مشتری",
      },
      validation: {
        required: false,
      },
      errorMessage: "",
      valid: true,
      value: "",
    },
    accountCellNumber: {
      elementType: "input",
      elementConfig: {
        type: "text",
        placeholder: "تلفن همراه مشتری",
      },
      validation: {
        required: false,
      },
      errorMessage: "",
      valid: true,
      value: "",
    },
  });
  var raw = JSON.stringify({
    pl: perPage,
    pn: offset,
  });
  useEffect(() => {
    loadData(raw);
  }, [props.rerender]);
  const getAccountAllReturnCash = (event, id) => {
    setReturnCashId(id);
    const returnC = returnCashs.filter((c) => c.id === id);
    if (returnC != null && returnC.length != 0) {
      setReturnCash(returnC[0]);
    }
    setShowAllReturns(true);
  };
  const returnList = returnCashs.map((r) => {
    return (
      <ReturnCash
        settled={false}
        reloadGrid={props.reloadPage}
        getAccountAllReturnCash={getAccountAllReturnCash}
        returnCash={r}
      />
    );
  });
  const loadData = (raw) => {
    var url = "management/api/v1/returncashs/getAllNotSettled";
    fetchData(raw, url)
      .then((response) => response.json())
      .then((result) => {
        setReturnCashs(result.returnCashs);
        setPageCount(parseInt(result.count) / parseInt(perPage));
        setLoading(false);
      })
      .catch((error) => setLoading(false));
  };

  const handlePageClick = (e) => {
    setOffset(e.selected + 1);
    var raw = JSON.stringify({
      pl: perPage,
      pn: e.selected + 1,
    });
    loadData(raw);
  };

  const inputChangedHandler = (event, controlName) => {
    const updatedControls = updateObject(search, {
      [controlName]: updateObject(search[controlName], {
        value: event.target.value,
      }),
    });
    setSearch(updatedControls);
  };
  const searchFn = (event) => {
    var info = {
      returnCash: {
        bankCardNumber: search.bankCardNumber.value,
        accountName: search.accountName.value,
        accountLastName: search.accountLastName.value,
        accountCellNumber: search.accountCellNumber.value,
      },
      pl: perPage,
      pn: "1",
    };
    var raw = JSON.stringify(info);
    var url = "management/api/v1/returncashs/getAllNotSettled";
    fetchData(raw, url)
      .then((response) => response.json())
      .then((result) => {
        setPageCount(result.count / parseInt(perPage));
        setReturnCashs(result.returnCashs);
        setLoading(false);
      })
      .catch((error) => setLoading(false));
  };
  const refresh = (event) => {
    var info = {
      returnCash: {},
      pl: perPage,
      pn: "1",
    };
    var raw = JSON.stringify(info);
    var url = "management/api/v1/returncashs/getAllNotSettled";
    fetchData(raw, url)
      .then((response) => response.json())
      .then((result) => {
        const srch = search;
        srch.bankCardNumber.value = "";
        srch.accountName.value = "";
        srch.accountLastName.value = "";
        srch.accountCellNumber.value = "";
        setPageCount(result.count / parseInt(perPage));
        setReturnCashs(result.returnCashs);
        setLoading(false);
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
      <div className="row pt-4">{form}</div>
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
  return (
    <div>
      {!showAllReturns ? (
        <>
          <LocalSearch class="returnSearch" form={form} />
          {returnList}
          {returnCashs != null && returnCashs.length != 0 ? (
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
      ) : (
        <>
          <ShowAllAccountInfo
            returnCash={returnCash}
            returnCashId={returnCashId}
            changeShowAllReturns={(value) => {
              setShowAllReturns(value);
            }}
          />
        </>
      )}
    </div>
  );
};

export default NotSettledReturnCash;
