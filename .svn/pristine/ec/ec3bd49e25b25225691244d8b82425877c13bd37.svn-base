import React, { useRef } from "react";
import ReactPaginate from "react-paginate";
import Spinner from "../../components/UI/Spinner/Spinner";
import FetchData from "../../shared/fetchData";
import { updateObject, checkValidity } from "../../shared/utility";
import Input from "../../components/UI/Input/Input";
import Button from "../../components/UI/Button/Button";
import Search from "../../components/UI/Search/Search";
import Add from "@material-ui/icons/Add";
import Fade from "react-reveal/Fade";
import CityGroupForm from "../../components/CityGroupForm/CityGroupForm";
import CityGroup from "../../components/CityGroup/CityGroup";
import ShowCityForm from "../../components/CityGroup/ShowCityForm";
import LocalModal from "../../components/UI/Modal/Modal";

const CityGroupData = (props) => {
  const [loading, setLoading] = React.useState(false);
  const [cityForm, setCityForm] = React.useState(false);
  const [showCityForm, setShowCityForm] = React.useState(false);
  const [editCityGroup, setEditCityGroup] = React.useState(false);
  const [offset, setOffset] = React.useState(1);
  const [perPage, setPerPage] = React.useState(3);
  const [pageCount, setPageCount] = React.useState(0);
  const [cityGroups, setCityGroups] = React.useState([]);
  const [cityGroup, setCityGroup] = React.useState("");
  const [cityGroupId, setCityGroupId] = React.useState("");
  const [search, setSearch] = React.useState({
    description: {
      elementType: "input",
      elementConfig: {
        type: "text",
        placeholder: "شرح گروه شهر",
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
    var url = "management/api/v1/citygroups/getCityGroups";
    FetchData(raw, url)
      .then((response) => response.json())
      .then((result) => {
        setLoading(false);
        if (result.status == 0) {
          setCityGroups(result.cityGroups);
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
    var url = "management/api/v1/citygroups/getCityGroups";
    FetchData(raw, url)
      .then((response) => response.json())
      .then((result) => {
        setLoading(false);
        if (result.status == 0) {
          setCityGroups(result.cityGroups);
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
      cityGroup: {
        description: search.description.value,
      },
      pl: perPage,
      pn: "1",
    };
    var raw = JSON.stringify(info);
    var url = "management/api/v1/citygroups/getCityGroups";
    FetchData(raw, url)
      .then((response) => response.json())
      .then((result) => {
        setLoading(false);
        if (result.status == 0) {
          setCityGroups(result.cityGroups);
          setPageCount(result.count / parseInt(perPage));
        }
      })
      .catch((error) => setLoading(false));
  };
  const handlePageClick = (e) => {
    setLoading(true);
    setOffset(e.selected + 1);
    var info = {
      cityGroup: {
        description: search.description.value,
      },
      pl: perPage,
      pn: e.selected + 1,
    };
    var raw = JSON.stringify(info);
    var url = "management/api/v1/citygroups/getCityGroups";
    FetchData(raw, url)
      .then((response) => response.json())
      .then((result) => {
        setLoading(false);
        if (result.status == 0) {
          setCityGroups(result.cityGroups);
          setPageCount(result.count / parseInt(perPage));
        }
      })
      .catch((error) => setLoading(false));
  };
  const addCity = (event) => {
    setCityForm(true);
    setCityGroup("");
    setEditCityGroup(false);
  };
  const cityGroupFormToggle = (event, value) => {
    if (!value) {
      setLoading(true);
      var info = {
        cityGroup: {
          description: search.description.value,
        },
        pl: perPage,
        pn: offset,
      };
      var raw = JSON.stringify(info);
      var url = "management/api/v1/citygroups/getCityGroups";
      FetchData(raw, url)
        .then((response) => response.json())
        .then((result) => {
          setLoading(false);
          if (result.status == 0) {
            setCityGroups(result.cityGroups);
            setPageCount(result.count / parseInt(perPage));
            setCityForm(value);
          }
        })
        .catch((error) => setLoading(false));
    } else {
      setCityForm(value);
    }
  };
  const showCityGroupFormToggle = (event, value) => {
    setShowCityForm(value);
  };
  const editCity = (event, id) => {
    const dscts = cityGroups.filter((d) => d.id == id);
    setCityGroupId(id);
    var info = {
      cityGroup: {
        id: id,
      },
    };
    var raw = JSON.stringify(info);
    var url = "management/api/v1/citygroups/hasDiscountCodeFinal";
    FetchData(raw, url)
      .then((response) => response.json())
      .then((result) => {
        if (result.message != "OK") {
          childRef.current.openModal();
        } else if (dscts != null && dscts.length != 0) {
          setEditCityGroup(true);
          setCityGroup(dscts[0]);
          setCityForm(true);
        }
      })
      .catch((error) => setLoading(false));
  };
  const editCityConfirm = (event) => {
    const dscts = cityGroups.filter((d) => d.id == cityGroupId);
    if (dscts != null && dscts.length != 0) {
      setEditCityGroup(true);
      setCityGroup(dscts[0]);
      setCityForm(true);
      childRef.current.closeModal();
    }
  };
  const afterCloseModal = (event) => {};
  const showCity = (event, id) => {
    const dscts = cityGroups.filter((d) => d.id == id);
    if (dscts != null && dscts.length != 0) {
      setEditCityGroup(false);
      setCityGroup(dscts[0]);
      setShowCityForm(true);
    }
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
          </div>
        </div>
      </div>
    </div>
  );
  const spinner = loading ? <Spinner /> : "";
  const permission = sessionStorage.getItem("permission");
  const cityList =
    cityGroups != null && cityGroups.length != 0
      ? cityGroups.map((d) => {
          return (
            <CityGroup
              showCityGroup={showCity}
              reloadGrid={searchFn}
              editCityGroup={editCity}
              cityGroup={d}
            />
          );
        })
      : "";
  const modalData = (
    <div>
      <div className="row justify-content-center p-5">
        با رکورد انتخاب شده کد تخفیف با وضعیت نهایی وجود دارد، آیا مایل هستید
        ادامه دهید؟
      </div>
      <div className="row justify-content-center p-3">
        <div className="col-6 text-center">
          <Button
            btnType="General"
            clicked={() => {
              childRef.current.closeModal();
            }}
          >
            خیر
          </Button>
        </div>
        <div className="col-6 text-center">
          <Button btnType="Success" clicked={editCityConfirm}>
            بله
          </Button>
        </div>
      </div>
    </div>
  );
  return (
    <div>
      {spinner}
      {!cityForm && !showCityForm ? (
        <Fade left when={!cityForm}>
          <Search form={form} />
          {permission != null && permission.includes("DISCOUNT_WRITE") ? (
            <div className="row justify-content-center mt-3 ml-3">
              <div className="GeoNameGeneralBtn">
                <div onClick={addCity} className="Add">
                  <Add className="GeoNameIcon" />
                </div>
              </div>
            </div>
          ) : (
            ""
          )}
          <div className="mt-3">{cityList}</div>
          {cityGroups != null && cityGroups.length != 0 ? (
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
          {!showCityForm ? (
            <Fade left when={cityForm}>
              <CityGroupForm
                editCityGroup={editCityGroup}
                cityGroup={cityGroup}
                cityGroupFormToggle={cityGroupFormToggle}
              />
            </Fade>
          ) : (
            <Fade left when={showCityForm}>
              <ShowCityForm
                cityGroup={cityGroup}
                showCityGroupFormToggle={showCityGroupFormToggle}
              />
            </Fade>
          )}
        </div>
      )}
      <LocalModal
        content={modalData}
        ref={childRef}
        closePermission={true}
        closeModal={(event) => afterCloseModal(event)}
      />
    </div>
  );
};
export default CityGroupData;
