import Add from "@material-ui/icons/Add";
import React from "react";
import { useRef } from "react";
import ReactPaginate from "react-paginate";
import Fade from "react-reveal/Fade";
import ParcelTypeGroup from "../../components/ParcelTypeGroup/ParcelTypeGroup";
import ShowParcelTypeForm from "../../components/ParcelTypeGroup/ShowParcelTypeForm";
import ParcelTypeGroupForm from "../../components/ParcelTypeGroupForm/ParcelTypeGroupForm";
import Button from "../../components/UI/Button/Button";
import Input from "../../components/UI/Input/Input";
import LocalModal from "../../components/UI/Modal/Modal";
import Search from "../../components/UI/Search/Search";
import Spinner from "../../components/UI/Spinner/Spinner";
import FetchData from "../../shared/fetchData";
import { checkValidity, updateObject } from "../../shared/utility";

const ParcelTypeGroupData = (props) => {
  const [loading, setLoading] = React.useState(false);
  const [parcelTypeForm, setParcelTypeForm] = React.useState(false);
  const [showParcelTypeForm, setShowParcelTypeForm] = React.useState(false);
  const [editParcelTypeGroup, setEditParcelTypeGroup] = React.useState(false);
  const [offset, setOffset] = React.useState(1);
  const [perPage, setPerPage] = React.useState(3);
  const [pageCount, setPageCount] = React.useState(0);
  const [parcelTypeGroups, setParcelTypeGroups] = React.useState([]);
  const [parcelTypeGroup, setParcelTypeGroup] = React.useState("");
  const [parcelTypeGroupId, setParcelTypeGroupId] = React.useState("");
  const [search, setSearch] = React.useState({
    description: {
      elementType: "input",
      elementConfig: {
        type: "text",
        placeholder: "شرح گروه بندی کالا",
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
    var url = "management/api/v1/parceltypegroups/getParcelTypeGroups";
    FetchData(raw, url)
      .then((response) => response.json())
      .then((result) => {
        setLoading(false);
        if (result.status == 0) {
          setParcelTypeGroups(result.parcelTypeGroups);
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
  const afterCloseModal = (event) => {};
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
    var url = "management/api/v1/parceltypegroups/getParcelTypeGroups";
    FetchData(raw, url)
      .then((response) => response.json())
      .then((result) => {
        setLoading(false);
        if (result.status == 0) {
          setParcelTypeGroups(result.parcelTypeGroups);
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
      parcelTypeGroup: {
        description: search.description.value,
      },
      pl: perPage,
      pn: "1",
    };
    var raw = JSON.stringify(info);
    var url = "management/api/v1/parceltypegroups/getParcelTypeGroups";
    FetchData(raw, url)
      .then((response) => response.json())
      .then((result) => {
        setLoading(false);
        if (result.status == 0) {
          setParcelTypeGroups(result.parcelTypeGroups);
          setPageCount(result.count / parseInt(perPage));
        }
      })
      .catch((error) => setLoading(false));
  };
  const handlePageClick = (e) => {
    setLoading(true);
    setOffset(e.selected + 1);
    var info = {
      parcelTypeGroup: {
        description: search.description.value,
      },
      pl: perPage,
      pn: e.selected + 1,
    };
    var raw = JSON.stringify(info);
    var url = "management/api/v1/parceltypegroups/getParcelTypeGroups";
    FetchData(raw, url)
      .then((response) => response.json())
      .then((result) => {
        setLoading(false);
        if (result.status == 0) {
          setParcelTypeGroups(result.parcelTypeGroups);
          setPageCount(result.count / parseInt(perPage));
        }
      })
      .catch((error) => setLoading(false));
  };
  const addParcelType = (event) => {
    setParcelTypeForm(true);
    setParcelTypeGroup("");
    setEditParcelTypeGroup(false);
  };
  const parcelTypeGroupFormToggle = (event, value) => {
    if (!value) {
      setLoading(true);
      var info = {
        parcelTypeGroup: {
          description: search.description.value,
        },
        pl: perPage,
        pn: offset,
      };
      var raw = JSON.stringify(info);
      var url = "management/api/v1/parceltypegroups/getParcelTypeGroups";
      FetchData(raw, url)
        .then((response) => response.json())
        .then((result) => {
          setLoading(false);
          if (result.status == 0) {
            setParcelTypeGroups(result.parcelTypeGroups);
            setPageCount(result.count / parseInt(perPage));
            setParcelTypeForm(value);
          }
        })
        .catch((error) => setLoading(false));
    } else {
      setParcelTypeForm(value);
    }
  };
  const showParcelTypeGroupFormToggle = (event, value) => {
    setShowParcelTypeForm(value);
  };
  const editParcelType = (event, id) => {
    setParcelTypeGroupId(id);
    const dscts = parcelTypeGroups.filter((d) => d.id == id);

    var info = {
      parcelTypeGroup: {
        id: id,
      },
    };
    var raw = JSON.stringify(info);
    var url = "management/api/v1/parceltypegroups/hasDiscountCodeFinal";
    FetchData(raw, url)
      .then((response) => response.json())
      .then((result) => {
        if (result.message != "OK") {
          childRef.current.openModal();
        } else if (dscts != null && dscts.length != 0) {
          setEditParcelTypeGroup(true);
          setParcelTypeGroup(dscts[0]);
          setParcelTypeForm(true);
        }
      });
  };
  const editParcelTypeConfirm = (event) => {
    const dscts = parcelTypeGroups.filter((d) => d.id == parcelTypeGroupId);
    if (dscts != null && dscts.length != 0) {
      setEditParcelTypeGroup(true);
      setParcelTypeGroup(dscts[0]);
      setParcelTypeForm(true);
      childRef.current.closeModal();
    }
  };
  const showParcelType = (event, id) => {
    const dscts = parcelTypeGroups.filter((d) => d.id == id);
    if (dscts != null && dscts.length != 0) {
      setEditParcelTypeGroup(false);
      setParcelTypeGroup(dscts[0]);
      setShowParcelTypeForm(true);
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
  const parcelTypeList =
    parcelTypeGroups != null && parcelTypeGroups.length != 0
      ? parcelTypeGroups.map((d) => {
          return (
            <ParcelTypeGroup
              showParcelType={showParcelType}
              reloadGrid={searchFn}
              editParcelType={editParcelType}
              parcelType={d}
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
          <Button btnType="Success" clicked={editParcelTypeConfirm}>
            بله
          </Button>
        </div>
      </div>
    </div>
  );
  return (
    <div>
      {spinner}
      {!parcelTypeForm && !showParcelTypeForm ? (
        <Fade left when={!parcelTypeForm}>
          <Search form={form} />
          {permission != null && permission.includes("DISCOUNT_WRITE") ? (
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
          {parcelTypeGroups != null && parcelTypeGroups.length != 0 ? (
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
          {!showParcelTypeForm ? (
            <Fade left when={parcelTypeForm}>
              <ParcelTypeGroupForm
                editParcelTypeGroup={editParcelTypeGroup}
                parcelTypeGroup={parcelTypeGroup}
                parcelTypeGroupFormToggle={parcelTypeGroupFormToggle}
              />
            </Fade>
          ) : (
            <Fade left when={showParcelTypeForm}>
              <ShowParcelTypeForm
                parcelTypeGroup={parcelTypeGroup}
                showParcelTypeGroupFormToggle={showParcelTypeGroupFormToggle}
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
export default ParcelTypeGroupData;
