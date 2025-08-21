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
import BannerForm from "../../components/BannerForm/BannerForm";
import Banner from "../../components/Banner/Banner";
import * as FileSaver from "file-saver";
import * as XLSX from "xlsx";
const MainBanners = (props) => {
  const [loading, setLoading] = React.useState(false);
  const [bannerForm, setBannerForm] = React.useState(false);
  const [editBanner, setEditBanner] = React.useState(false);
  const [offset, setOffset] = React.useState(1);
  const [perPage, setPerPage] = React.useState(3);
  const [pageCount, setPageCount] = React.useState(0);
  const [banners, setBanners] = React.useState([]);
  const [banner, setBanner] = React.useState("");
  const [search, setSearch] = React.useState({
    description: {
      elementType: "input",
      elementConfig: {
        type: "text",
        placeholder: "شرح بنر",
      },
      valid: true,
      value: "",
    },
    discountCode: {
      elementType: "input",
      elementConfig: {
        type: "text",
        placeholder: "کد تخفیف",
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
    var url = "management/api/v1/banners/getMainBanners";
    FetchData(raw, url)
      .then((response) => response.json())
      .then((result) => {
        setLoading(false);
        if (result.status == 0) {
          setBanners(result.banners);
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
    var url = "management/api/v1/banners/getMainBanners";
    FetchData(raw, url)
      .then((response) => response.json())
      .then((result) => {
        setLoading(false);
        if (result.status == 0) {
          setBanners(result.banners);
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
      banner: {
        discountCode: search.discountCode.value,
        description: search.description.value,
      },
      pl: perPage,
      pn: "1",
    };
    var raw = JSON.stringify(info);
    var url = "management/api/v1/banners/getMainBanners";
    FetchData(raw, url)
      .then((response) => response.json())
      .then((result) => {
        setLoading(false);
        if (result.status == 0) {
          setBanners(result.banners);
          setPageCount(result.count / parseInt(perPage));
        }
      })
      .catch((error) => setLoading(false));
  };
  const handlePageClick = (e) => {
    setLoading(true);
    setOffset(e.selected + 1);
    var info = {
      banner: {
        discountCode: search.discountCode.value,
        description: search.description.value,
      },
      pl: perPage,
      pn: e.selected + 1,
    };
    var raw = JSON.stringify(info);
    var url = "management/api/v1/banners/getMainBanners";
    FetchData(raw, url)
      .then((response) => response.json())
      .then((result) => {
        setLoading(false);
        if (result.status == 0) {
          setBanners(result.banners);
          setPageCount(result.count / parseInt(perPage));
        }
      })
      .catch((error) => setLoading(false));
  };
  const addBanner = (event) => {
    setBannerForm(true);
    setBanner("");
    setEditBanner(false);
  };
  const bannerFormToggle = (event, value) => {
    if (!value) {
      setLoading(true);
      var info = {
        banner: {
          discountCode: search.discountCode.value,
          description: search.description.value,
        },
        pl: perPage,
        pn: offset,
      };
      var raw = JSON.stringify(info);
      var url = "management/api/v1/banners/getMainBanners";
      FetchData(raw, url)
        .then((response) => response.json())
        .then((result) => {
          setLoading(false);
          if (result.status == 0) {
            setBanners(result.banners);
            setPageCount(result.count / parseInt(perPage));
            setBannerForm(value);
          }
        })
        .catch((error) => setLoading(false));
    } else {
      setBannerForm(value);
    }
  };
  const editBannerFn = (event, id) => {
    const dscts = banners.filter((d) => d.id == id);
    setEditBanner(true);
    setBanner(dscts[0]);
    setBannerForm(true);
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
  const bannerList =
    banners != null && banners.length != 0
      ? banners.map((d) => {
          return (
            <Banner
              reloadGrid={searchFn}
              editBanner={editBannerFn}
              banner={d}
            />
          );
        })
      : "";
  return (
    <div>
      {spinner}
      {!bannerForm ? (
        <Fade left when={!bannerForm}>
          <Search form={form} />
          {permission != null && permission.includes("BANNER_WRITE") ? (
            <div className="row justify-content-center mt-3 ml-3">
              <div className="GeoNameGeneralBtn">
                <div onClick={addBanner} className="Add">
                  <Add className="GeoNameIcon" />
                </div>
              </div>
            </div>
          ) : (
            ""
          )}
          <div className="mt-3">{bannerList}</div>
          {banners != null && banners.length != 0 ? (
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
        <Fade left when={bannerForm}>
          <BannerForm
            isMain={true}
            editBanner={editBanner}
            banner={banner}
            bannerFormToggle={bannerFormToggle}
          />
        </Fade>
      )}
    </div>
  );
};
export default MainBanners;
