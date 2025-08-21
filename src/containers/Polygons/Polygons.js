import Add from "@material-ui/icons/Add";
import React, { useEffect, useRef, useState } from "react";
import ReactPaginate from "react-paginate";
import Polygon from "../../components/Polygon/Polygon";
import PolygonForm from "../../components/Polygon/PolygonForm/PolygonForm";
import Button from "../../components/UI/Button/Button";
import Input from "../../components/UI/Input/Input";
import Modal from "../../components/UI/Modal/Modal";
import Search from "../../components/UI/Search/Search";
import Spinner from "../../components/UI/Spinner/Spinner";
import FetchData from "../../shared/fetchData";
import { checkValidity, updateObject } from "../../shared/utility";
import "./Polygons.css";

const Polygons = (props) => {
  const [polygons, setPolygons] = useState([]);
  const [points, setPoints] = useState([]);
  const [loading, setLoading] = useState(false);
  const [invalidForm, setInvalidForm] = useState(false);
  const [rerender, setRerender] = useState(false);
  const [page, setPage] = useState(1);
  const [total, setTotal] = useState(0);
  const [polygonId, setPolygonId] = useState("");
  const [invalidUnit, setInvalidUnit] = useState(false);
  const [units, setUnits] = useState([]);
  const [unit, setUnit] = useState();
  const [search, setSearch] = useState({
    polygonName: {
      elementType: "input",
      elementConfig: {
        type: "text",
        placeholder: "نام محدوده",
      },
      validation: {
        required: true,
      },
      errorMessage: "فیلد الزامی است",
      valid: true,
      value: "",
    },
    polygonCode: {
      elementType: "input",
      elementConfig: {
        type: "text",
        placeholder: "کد محدوده",
      },
      validation: {
        required: true,
      },
      errorMessage: "فیلد الزامی است",
      valid: true,
      value: "",
    },
    polygon: {
      elementType: "input",
      elementConfig: {
        type: "text",
        placeholder: "محدوده",
      },
      validation: {},
      valid: true,
      value: "",
    },
  });
  const [polygon, setPolygon] = useState({
    polygonName: {
      elementType: "input",
      elementConfig: {
        type: "text",
        placeholder: "نام",
      },
      validation: {
        required: true,
      },
      errorMessage: "فیلد الزامی است",
      valid: true,
      value: "",
    },
    polygonCode: {
      elementType: "input",
      elementConfig: {
        type: "text",
        placeholder: "کد",
      },
      validation: {
        required: true,
      },
      errorMessage: "فیلد الزامی است",
      valid: true,
      value: "",
    },
    polygon: {
      elementType: "input",
      elementConfig: {
        type: "textarea",
        placeholder: "محدوده",
      },
      validation: {},
      errorMessage: "فیلد الزامی است",
      valid: true,
      value: "",
    },
  });
  const [offset, setOffset] = useState(1);
  const [perPage, setPerPage] = useState(3);
  const [pageCount, setPageCount] = useState(0);
  const [changePolygons, setChangePolygons] = useState(false);

  const childRef = useRef();
  const stateRef = useRef();

  useEffect(() => {
    var raw = JSON.stringify({
      pickupPolygon: {},
      pl: perPage,
      pn: offset,
    });
    var url = "management/api/v1/pickuppolygons/getPickupPolygons";

    FetchData(raw, url)
      .then((response) => response.json())
      .then((result) => {
        setPageCount(result.count);
        setPolygons(result.pickupPolygons);
      })
      .catch((error) => setLoading(false));
    var raw = JSON.stringify({
      pickupPolygon: {},
      pl: perPage,
      pn: offset,
    });
    var url = "management/api/v1/units/getActiveUnits";

    FetchData(raw, url)
      .then((response) => response.json())
      .then((result) => {
        setUnits(result.units);
      })
      .catch((error) => setLoading(false));
  }, []);

  const handlePageClick = (e) => {
    setLoading(true);
    setOffset(e.selected + 1);
    const token = window.sessionStorage.getItem("token");
    var raw = JSON.stringify({
      pickupPolygon: {
        polygon: search.polygon.value,
        polygonName: search.polygonName.value,
        polygonCode: search.polygonCode.value,
      },
      pl: perPage,
      pn: e.selected + 1,
    });
    var url = "management/api/v1/pickuppolygons/getPickupPolygons";
    FetchData(raw, url)
      .then((response) => response.json())
      .then((result) => {
        setPageCount(result.count);
        setPolygons(result.pickupPolygons);
        setLoading(false);
      })
      .catch((error) => setLoading(false));
  };

  const addNewPolygon = (event) => {
    const updatedControls = updateObject(polygon, {
      ["polygon"]: updateObject(polygon["polygon"], {
        value: "",
        valid: true,
      }),
      ["polygonName"]: updateObject(polygon["polygonName"], {
        value: "",
        valid: true,
      }),
      ["polygonCode"]: updateObject(polygon["polygonCode"], {
        value: "",
        valid: true,
      }),
    });
    setPolygon(updatedControls);
    setPolygonId("");
    setPoints([]);
    childRef.current.openModal();
  };

  const inputChangedHandler = (event, controlName) => {
    if (controlName === "polygon") {
      const val = event.target.value;
      const vals = val.split(",");
      let cntr = 0;
      const plns = [];
      while (cntr < vals.length - 1) {
        plns.push({
          lat: vals[cntr + 1],
          lng: vals[cntr],
        });
        cntr = cntr + 2;
      }
      const plgn = polygon;
      plgn["polygon"].value = event.target.value.substring(
        0,
        event.target.value.length - 1
      );
      setPolygon(plgn);
      setPoints(plns);
      setRerender(!rerender);
    }
    const updatedControls = updateObject(polygon, {
      [controlName]: updateObject(polygon[controlName], {
        value: event.target.value,
        valid: checkValidity(
          event.target.value,
          polygon[controlName].validation
        ),
      }),
    });
    setPolygon(updatedControls);
  };

  const inputChangedHandlerSearch = (event, controlName) => {
    const updatedControls = updateObject(search, {
      [controlName]: updateObject(search[controlName], {
        value: event.target.value,
      }),
    });
    setSearch(updatedControls);
  };

  const searchFn = (event) => {
    setLoading(true);
    setOffset(1);
    const token = window.sessionStorage.getItem("token");
    var raw = JSON.stringify({
      pickupPolygon: {
        polygon: search.polygon.value,
        polygonName: search.polygonName.value,
        polygonCode: search.polygonCode.value,
      },
      pl: perPage,
      pn: "1",
    });
    var url = "management/api/v1/pickuppolygons/getPickupPolygons";
    FetchData(raw, url)
      .then((response) => response.json())
      .then((result) => {
        if (result.status == 0) {
          setPageCount(result.count);
          setPolygons(result.pickupPolygons);
          setLoading(false);
        }
      })
      .catch((error) => setLoading(false));
  };

  const refresh = (event) => {
    const token = window.sessionStorage.getItem("token");
    var raw = JSON.stringify({
      pickupPolygon: {},
      pl: perPage,
      pn: offset,
    });
    var url = "management/api/v1/pickuppolygons/getPickupPolygons";
    FetchData(raw, url)
      .then((response) => response.json())
      .then((result) => {
        if (result.status == 0) {
          const src = search;
          for (let key in src) {
            src[key].value = "";
          }
          setPageCount(result.count);
          setPolygons(result.pickupPolygons);
          setLoading(false);
          setSearch(src);
        }
      })
      .catch((error) => setLoading(false));
  };

  const editPolygon = (event, id) => {
    const plgns = polygons;
    let plg = plgns.filter((a) => a.id === id);
    if (plg.length != 0) {
      plg = plg[0];
      const plns = [];
      const plArray = plg.polygon.split(",");
      let cntr = 0;
      while (cntr < plArray.length - 1) {
        plns.push({
          lat: plArray[cntr + 1],
          lng: plArray[cntr],
        });
        cntr = cntr + 2;
      }
      setPoints(plns);
      const updatedControls = updateObject(polygon, {
        ["polygon"]: updateObject(polygon["polygon"], {
          value: plg.polygon,
          valid: true,
        }),
        ["polygonName"]: updateObject(polygon["polygonName"], {
          value: plg.polygonName,
          valid: true,
        }),
        ["polygonCode"]: updateObject(polygon["polygonCode"], {
          value: plg.polygonName,
          valid: true,
        }),
      });
      setPolygon(updatedControls);
      setPolygonId(id);
      childRef.current.openModal();
    }
  };

  const afterCloseModal = (event) => {};

  const polygonChangeState = (event, id) => {
    setPolygonId(id);
    stateRef.current.openModal();
  };

  const polygonChangeStateSubmit = (event) => {
    const token = window.sessionStorage.getItem("token");
    var raw = JSON.stringify({
      pickupPolygon: { id: polygonId },
    });
    var url = "management/api/v1/pickuppolygons/polygonChangeState";
    FetchData(raw, url)
      .then((response) => response.json())
      .then((result) => {
        if (result.status == 0) {
          stateRef.current.closeModal();
          var raw = JSON.stringify({
            pickupPolygon: {
              polygon: search.polygon.value,
              polygonName: search.polygonName.value,
              polygonCode: search.polygonCode.value,
            },
            pl: perPage,
            pn: offset,
          });
          var url = "management/api/v1/pickuppolygons/getPickupPolygons";
          FetchData(raw, url)
            .then((response) => response.json())
            .then((result) => {
              if (result.status == 0) {
                setPageCount(result.count);
                setPolygons(result.pickupPolygons);
              }
            })
            .catch((error) => setLoading(false));
        }
      })
      .catch((error) => setLoading(false));
  };

  const polygonSubmit = (event, polygons) => {
    let polygonText = "";
    const newPoints = [];
    points.map((p) => {
      newPoints.push({
        lat: p.lng,
        lng: p.lat,
      });
    });
    newPoints.map((p) => {
      for (let key in p) {
        polygonText = polygonText + p[key] + ",";
      }
    });

    var raw = "";
    var url = "";
    let valid = true;
    const plgn = polygon;
    if (unit == "" || unit == null) {
      setInvalidUnit(true);
      let valid = false;
    }
    let polygonsString = polygonText;
    for (let key in plgn) {
      if (!checkValidity(plgn[key].value, plgn[key].validation)) {
        plgn[key].valid = false;
        valid = false;
      }
    }
    if (valid) {
      polygonsString =
        polygonsString +
        (polygonsString.split(",")[0] + "," + polygonsString.split(",")[1]);

      if (polygonId != "") {
        raw = JSON.stringify({
          pickupPolygon: {
            id: polygonId,
            polygon: polygonsString,
            polygonName: polygon.polygonName.value,
            polygonCode: polygon.polygonCode.value,
          },
        });
        url = "management/api/v1/pickuppolygons/updatePickupPolygon";
      } else {
        raw = JSON.stringify({
          pickupPolygon: {
            polygon: polygonsString,
            polygonName: polygon.polygonName.value,
            polygonCode: polygon.polygonCode.value,
            unitId: unit?.value,
          },
        });
        url = "management/api/v1/pickuppolygons/insertPickupPolygon";
      }
      FetchData(raw, url)
        .then((response) => response.json())
        .then((result) => {
          if (result.status == 0) {
            childRef.current.closeModal();
            var raw = JSON.stringify({
              pickupPolygon: {
                polygon: search.polygon.value,
                polygonName: search.polygonName.value,
                polygonCode: search.polygonCode.value,
                unitId: unit?.value,
              },
              pl: perPage,
              pn: offset,
            });
            var url = "management/api/v1/pickuppolygons/getPickupPolygons";
            FetchData(raw, url)
              .then((response) => response.json())
              .then((result) => {
                if (result.status == 0) {
                  setPolygons(result.pickupPolygons);
                  setTotal(result.count);
                  setLoading(false);
                  childRef.current.closeModal();
                }
              })
              .catch((error) => setLoading(false));
          }
        })
        .catch((error) => setLoading(false));
    } else {
      setPolygon(plgn);
      setInvalidForm(true);
      setTimeout(() => {
        setInvalidForm(false);
      }, 500);
    }
  };

  const polygonsList = () => {
    if (!!polygons) {
      polygons.map((p) => {
        return (
          <Polygon
            polygonChangeState={polygonChangeState}
            editPolygon={editPolygon}
            info={p}
          />
        );
      });
    }
  };

  const changePoints = (points) => {
    setPoints(points);
    const plgn = polygon;
    let polygonText = "";
    points.map((p) => {
      let lng = "";
      let lat = "";
      for (let key in p) {
        lat = p["lat"];
        lng = p["lng"];
      }
      polygonText = polygonText + lng + "," + lat + ",";
    });
    plgn["polygon"].value = polygonText.substring(0, polygonText.length - 1);
    setPolygon(plgn);
    if (invalidForm) {
      setInvalidForm(false);
    } else {
      setInvalidForm(true);
    }
  };

  const formElementsArrayS = [];
  for (let key in search) {
    formElementsArrayS.push({
      id: key,
      config: search[key],
    });
  }
  let formS = formElementsArrayS.map((formElement) => {
    let className = "4 mt-3";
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
        changed={(event) => inputChangedHandlerSearch(event, formElement.id)}
      />
    );
  });

  formS = (
    <div>
      <div className="row pl-4" dir="ltr" style={{ height: "20px" }}>
        <Button btnType="Refresh" clicked={refresh}></Button>
      </div>
      <div className="row small-tpxyr-srch">{formS}</div>
      <div className="row pl-3 mt-3" dir="ltr">
        <Button btnType="Search" clicked={searchFn}>
          جستجو
        </Button>
      </div>
    </div>
  );
  const add = (
    <div className="plgn-add-btn">
      <div onClick={addNewPolygon} className="Add">
        <Add className="add-plgn-btn" />
      </div>
    </div>
  );
  const polygonInfo = invalidForm ? (
    <div className="plgn-modal">
      <PolygonForm
        polygonSubmit={polygonSubmit}
        id={polygonId}
        polygon={polygon}
        points={points}
        setPolygons={changePoints}
        inputChangedHandler={inputChangedHandler}
        units={units}
        unit={unit}
        unitChange={(option) => {
          setUnit(option);
          if (!!option) {
            setInvalidUnit(false);
          }
        }}
        invalidUnit={invalidUnit}
      />
    </div>
  ) : (
    <div className="plgn-modal">
      <PolygonForm
        polygonSubmit={polygonSubmit}
        id={polygonId}
        polygon={polygon}
        points={points}
        setPolygons={changePoints}
        inputChangedHandler={inputChangedHandler}
        units={units}
        unit={unit}
        unitChange={(option) => {
          setUnit(option);
          if (!!option) {
            setInvalidUnit(false);
          }
        }}
        invalidUnit={invalidUnit}
      />
    </div>
  );
  const stateInfo = (
    <div>
      <div className="row justify-content-center">
        آیا از تغییر وضعیت مطمئن هستید؟
      </div>
      <div className="row justify-content-center mt-3">
        <Button btnType="Success" clicked={polygonChangeStateSubmit}>
          بله
        </Button>
      </div>
    </div>
  );
  const spinner = loading ? <Spinner /> : "";
  return (
    <div>
      {spinner}
      <Search form={formS} />
      <div className="row justify-content-center mt-3">{add}</div>
      <div>
        {/* {polygonsList} */}
        {!!polygons
          ? polygons.map((p) => {
              return (
                <Polygon
                  polygonChangeState={polygonChangeState}
                  editPolygon={editPolygon}
                  info={p}
                />
              );
            })
          : ""}
        {polygons != null && polygons.length != 0 ? (
          <div className="row justify-content-center">
            <ReactPaginate
              previousLabel={"→قبلی"}
              nextLabel={"بعدی←"}
              breakLabel={"..."}
              breakClassName={"break-me"}
              pageCount={pageCount}
              marginPagesDisplayed={2}
              pageRangeDisplayed={5}
              onPageChange={handlePageClick}
              containerClassName="pagination"
              subContainerClassName={"pages pagination"}
              forcePage={offset >= 0 ? offset - 1 : offset}
              activeClassName={"active"}
            />
          </div>
        ) : (
          ""
        )}
      </div>
      <Modal
        content={polygonInfo}
        ref={childRef}
        closePermission={true}
        closeModal={(event) => afterCloseModal(event)}
      />
      <Modal
        content={stateInfo}
        ref={stateRef}
        closePermission={true}
        closeModal={(event) => afterCloseModal(event)}
      />
    </div>
  );
};

export default Polygons;
