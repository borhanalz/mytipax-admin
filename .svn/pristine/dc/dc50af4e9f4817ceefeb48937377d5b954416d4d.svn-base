import React, { useEffect, useState } from "react";
import FetchData from "../../shared/fetchData";
import ReactPaginate from "react-paginate";
import ParcelType from "../../components/ParcelType/ParcelType";
import Button from "../../components/UI/Button/Button";
import Input from "../../components/UI/Input/Input";
import { checkValidity, updateObject } from "../../shared/utility";
import LocalSearch from "../../components/UI/Search/Search";
import Add from "@material-ui/icons/Add";
import { Fade } from "@mui/material";
import ParcelTypeForm from "../../components/ParcelTypeForm/ParcelTypeForm";

const ParcelTypes = (props) => {
  const [parcelTypes, setParcelTypes] = useState([]);
  const [loading, setLoading] = useState(false);
  const [offset, setOffset] = React.useState(1);
  const [perPage, setPerPage] = React.useState(3);
  const [pageCount, setPageCount] = React.useState(0);

  const [parcelForm, setParcelForm] = useState(false);
  const [parcel, setParcel] = useState("");
  const [editParcel, setEditParcel] = useState(false);
  const [search, setSearch] = React.useState({
    description: {
      elementType: "input",
      elementConfig: {
        type: "text",
        placeholder: "شرح نوع کالا",
      },
      valid: true,
      value: "",
    },
  });
  useEffect(() => {
    var info = {
      pl: perPage,
      pn: offset,
    };
    getParcelTypeData(info);
  }, []);
  const getParcelTypeData = (info) => {
    setLoading(true);
    var raw = JSON.stringify(info);
    var url = "management/api/v1/parceltypes/getParcelTypes";
    FetchData(raw, url)
      .then((response) => response.json())
      .then((result) => {
        setLoading(false);
        if (result.status == 0) {
          setParcelTypes(result.parcelTypes);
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
  const addParcelType = (event) => {
    setParcelForm(true);
    setParcel("");
    setEditParcel(false);
  };
  const editParcelTypeFn = (event, id) => {
    const dscts = parcelTypes.filter((d) => d.id == id);
    setEditParcel(true);
    setParcel(dscts[0]);
    setParcelForm(true);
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
    getParcelTypeData(info);
  };
  const searchFn = (event) => {
    setLoading(true);
    setOffset(1);
    var info = {
      parcelType: {
        description: search.description.value,
      },
      pl: perPage,
      pn: "1",
    };
    getParcelTypeData(info);
  };
  const handlePageClick = (e) => {
    setLoading(true);
    setOffset(e.selected + 1);
    var info = {
      ticket: {
        description: search.description.value,
      },
      pl: perPage,
      pn: e.selected + 1,
    };
    getParcelTypeData(info);
  };
  const parcelTypeList =
    parcelTypes != null && parcelTypes.length != 0
      ? parcelTypes.map((d) => {
          return (
            <ParcelType
              editParcelType={editParcelTypeFn}
              reloadGrid={searchFn}
              parcelType={d}
            />
          );
        })
      : "";
  const formElementsArray = [];
  for (let key in search) {
    formElementsArray.push({
      id: key,
      config: search[key],
    });
  }

  const parcelTypeFormToggle = (event, value) => {
    if (!value) {
      searchFn(event);
      setParcelForm(value);
    } else {
      setParcelForm(value);
    }
  };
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
      <div className="row pl-4" dir="ltr">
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
  const permission = sessionStorage.getItem("permission");
  return (
    <div>
      {!parcelForm ? (
        <>
          <LocalSearch form={form} />
          {permission != null && permission.includes("PARCEL_TYPE_WRITE") ? (
            <div className="row justify-content-center mt-3 ml-3">
              <div className="GeoNameGeneralBtn">
                <div onClick={addParcelType} className="Add">
                  <Add className="GeoNameIcon" />
                </div>
              </div>
            </div>
          ) : (
            ""
          )}
          <div className="mt-3">{parcelTypeList}</div>
          {parcelTypes != null && parcelTypes.length != 0 ? (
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
        <ParcelTypeForm
          editParcel={editParcel}
          parcelType={parcel}
          parcelTypeFormToggle={parcelTypeFormToggle}
        />
      )}
    </div>
  );
};
export default ParcelTypes;
