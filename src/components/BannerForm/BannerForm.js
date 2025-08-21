import React from "react";
import FetchData from "../../shared/fetchData";
import { checkValidity, updateObject } from "../../shared/utility";
import Button from "../UI/Button/Button";
import ContentForm from "../UI/ContentForm/ContentForm";
import DatePicker from "../UI/DatePicker/DatePicker";
import Input from "../UI/Input/Input";
import Modal from "../UI/Modal/Modal";
import Select from "../UI/Select/Select";
import "./BannerForm.css";

const BannerForm = (props) => {
  const [banner, setBanner] = React.useState(
    !!props.isMain && props.isMain
      ? {
          description: {
            elementType: "input",
            elementConfig: {
              type: "text",
              placeholder: "شرح بنر",
            },
            validation: {
              required: true,
            },
            errorMessage: "فیلد اجباری",
            valid: true,
            value: "",
          },
          discountCode: {
            elementType: "input",
            elementConfig: {
              type: "text",
              placeholder: "کد تخفیف",
            },
            validation: {},
            errorMessage: "فیلد اجباری",
            valid: true,
            value: "",
          },
          bannerLink: {
            elementType: "input",
            elementConfig: {
              type: "text",
              placeholder: "لینک بنر",
            },
            validation: {},
            errorMessage: "فیلد اجباری",
            valid: true,
            value: "",
          },
        }
      : {
          description: {
            elementType: "input",
            elementConfig: {
              type: "text",
              placeholder: "شرح بنر",
            },
            validation: {
              required: true,
            },
            errorMessage: "فیلد اجباری",
            valid: true,
            value: "",
          },
          discountCode: {
            elementType: "input",
            elementConfig: {
              type: "text",
              placeholder: "کد تخفیف",
            },
            validation: {},
            errorMessage: "فیلد اجباری",
            valid: true,
            value: "",
          },
        }
  );
  const [loading, setLoading] = React.useState(false);
  const [edit, setEdit] = React.useState(false);
  const [isValid, setIsValid] = React.useState(true);
  const [rerender, setRerender] = React.useState(false);
  const [errorContent, setErrorContent] = React.useState("");
  const [origins, setOrigins] = React.useState([]);
  const [origin, setOrigin] = React.useState("");
  const [fromDate, setFromDate] = React.useState("");
  const [toDate, setToDate] = React.useState("");
  const [destinations, setDestinations] = React.useState([]);
  const [destination, setDestination] = React.useState("");
  const [documentsValid, setDocumentsValid] = React.useState("");
  const [document, setDocument] = React.useState("");
  const [web, setWeb] = React.useState(false);
  const [application, setApplication] = React.useState(false);

  const childRef = React.useRef();
  React.useEffect(() => {
    setEdit(props.editBanner);
    var raw = JSON.stringify({ parentId: "1", type: "AC" });
    var originUrl = "api/v1/geonames/getOriginCities";
    FetchData(raw, originUrl)
      .then((res) => res.json())
      .then((rslt) => {
        if (rslt.status == "0") {
          setOrigins(rslt.geoNames);
          var raw = JSON.stringify({
            parentId: "1",
            type: "AC",
          });
          var destinationUrl = "api/v1/geonames/getDestinationCities";
          FetchData(raw, destinationUrl)
            .then((res) => res.json())
            .then((dRslt) => {
              if (dRslt.status == "0") {
                setDestinations(dRslt.geoNames);
                setLoading(false);
                if (props.editBanner != null && props.editBanner) {
                  const bn = banner;
                  bn.discountCode.value = props.banner.discountCode;
                  bn.description.value = props.banner.description;
                  if (props.isMain != null && props.isMain && !!bn.bannerLink) {
                    bn.bannerLink.value = props.banner.bannerLink;
                  }
                  setApplication(
                    !!props.banner.application &&
                      props.banner.application == "1"
                      ? true
                      : false
                  );
                  setWeb(
                    !!props.banner.web && props.banner.web == "1" ? true : false
                  );
                  setBanner(bn);
                  setFromDate(props.banner.fromDate);
                  setToDate(props.banner.toDate);
                  const org = rslt.geoNames.filter(
                    (g) => g.id === props.banner.originCityId
                  );
                  const dest = dRslt.geoNames.filter(
                    (g) => g.id === props.banner.destinationCityId
                  );
                  if (org != null && org.length != 0) {
                    setOrigin({
                      value: org[0].id,
                      label: org[0].description,
                    });
                  }
                  if (dest != null && dest.length != 0) {
                    setDestination({
                      value: dest[0].id,
                      label: dest[0].description,
                    });
                  }
                  var raw = JSON.stringify({
                    document: { id: props.banner.docId },
                  });
                  var url = "management/api/v1/documents/getDocumentInfo";
                  FetchData(raw, url)
                    .then((response) => response.json())
                    .then((result) => {
                      setLoading(false);
                      if (result.status == 0) {
                        if (result.document != null) {
                          const doc = result.document;
                          doc.content =
                            "data:image/png;base64," + result.document.content;
                          setDocument(doc);
                        }
                      }
                    })
                    .catch((error) => setLoading(false));
                }
              }
            })
            .catch((error) => setLoading(false));
        }
      })
      .catch((error) => setLoading(false));
  }, []);
  const inputChangedHandler = (event, controlName) => {
    const updatedControls = updateObject(banner, {
      [controlName]: updateObject(banner[controlName], {
        value: event.target.value,
        valid: true,
      }),
    });
    setBanner(updatedControls);
  };

  const insertBanner = (event) => {
    let valid = true;
    setIsValid(true);
    const dsct = banner;
    if (document == null || document == "") {
      valid = false;
      setIsValid(false);
    }
    for (let key in dsct) {
      if (!checkValidity(dsct[key].value, dsct[key].validation)) {
        valid = false;
        dsct[key].valid = false;
      } else {
        dsct[key].valid = true;
      }
    }
    if (!valid) {
      setBanner(dsct);
      setIsValid(false);
      setRerender(!rerender);
    } else {
      setLoading(true);
      var info = {
        banner: {
          isMain: !!props.isMain && props.isMain ? "1" : "0",
          bannerLink:
            !!props.isMain && props.isMain ? banner.bannerLink.value : "",
          id: edit ? props.banner.id : "",
          description: banner.description.value,
          discountCode: banner.discountCode.value,
          originCityId: origin != "" && origin != null ? origin.value : "",
          web: web ? "1" : "0",
          application: application ? "1" : "0",
          destinationCityId:
            destination != "" && destination != null ? destination.value : "",
          fromDate: fromDate,
          toDate: toDate,
          document: document,
        },
      };
      var raw = JSON.stringify(info);
      var url = edit
        ? "management/api/v1/banners/updateBanner"
        : "management/api/v1/banners/insertBanner";
      FetchData(raw, url)
        .then((response) => response.json())
        .then((result) => {
          setLoading(false);
          if (result.status == 0) {
            props.bannerFormToggle(event, false);
          } else {
            childRef.current.openModal();
            setErrorContent(result.message);
          }
        })
        .catch((error) => setLoading(false));
    }
  };
  const afterCloseModal = (event) => {};

  const originChange = (selectedOption) => {
    setOrigin(selectedOption);
  };

  const destinationChange = (selectedOption) => {
    setDestination(selectedOption);
  };

  const changeFromDate = (unix, formatted) => {
    setFromDate(formatted);
  };
  const changeToDate = (unix, formatted) => {
    setToDate(formatted);
  };

  const onFileChange = async (event, fileName, convasId) => {
    let fileTypeStr = event.target.files[0].name.split(".");
    let fileType = "";
    if (fileTypeStr.length !== 0) fileType = fileTypeStr[1];
    const file = event.target.files[0];
    const base64File = await toBase64(file);
    const token = sessionStorage.getItem("token");
    var doc = {
      content: base64File,
      fileName: fileName,
      fileType: fileType,
    };
    setDocument(doc);
  };

  const toBase64 = (file) =>
    new Promise((resolve, reject) => {
      //Check File is not Empty
      if (file.size > 0) {
        // Select the very first file from list
        var fileToLoad = file;
        // FileReader function for read the file.
        var fileReader = new FileReader();
        var base64;
        // Onload of file read the file content
        fileReader.onload = function (fileLoadedEvent) {
          base64 = fileLoadedEvent.target.result;
          // Print data in console
          resolve(base64);
        };
        // Convert data to base64
        fileReader.readAsDataURL(fileToLoad);
      }
    });

  const formElementsArray = [];
  for (let key in banner) {
    formElementsArray.push({
      id: key,
      config: banner[key],
    });
  }
  let form = formElementsArray.map((formElement) => {
    let className = "6 mt-3";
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
        changed={(event) => inputChangedHandler(event, formElement.id)}
      />
    );
  });
  // originCities
  let originList = [];
  origins.map((origin) => {
    originList.push({
      value: origin.id,
      label: origin.description,
    });
  });
  // destinationCities
  let destinationList = [];
  destinations.map((destination) => {
    destinationList.push({
      value: destination.id,
      label: destination.description,
    });
  });
  return (
    <div className="row justify-content-center mt-3">
      <div className="discount-form">
        <ContentForm>
          <div className="row pl-4 pr-4">
            {form}
            <DatePicker
              className={
                !isValid && (fromDate == null || fromDate == "")
                  ? "invalid-date"
                  : ""
              }
              col="6 mt-3"
              search={true}
              value={fromDate}
              placeHolder="تاريخ نمايش از"
              change={changeFromDate}
            />
            <DatePicker
              className={
                !isValid && (toDate == null || toDate == "")
                  ? "invalid-date"
                  : ""
              }
              col="6 mt-3"
              search={true}
              value={toDate}
              placeHolder="تاريخ نمايش تا"
              change={changeToDate}
            />
            <Select
              name="form-field-name"
              value={origin}
              placeholder="شهر مبدا"
              options={originList}
              onChange={originChange}
              col="6 mt-3"
            />
            <Select
              name="form-field-name"
              value={destination}
              placeholder="شهر مقصد"
              options={destinationList}
              onChange={destinationChange}
              col="6 mt-3"
            />
            <div class="row pl-4 pr-4 mt-3 w-100">
              <div className="col-6">
                <label className="container role-text">
                  وب
                  <input
                    type="checkbox"
                    onChange={(event) => setWeb(!web)}
                    checked={web}
                    value={web}
                    id="flexCheckDefault"
                  />
                  <span className="checkmark"></span>
                </label>
              </div>
              <div className="col-6">
                <label className="container role-text">
                  اپلیکیشن
                  <input
                    type="checkbox"
                    onChange={(event) => setApplication(!application)}
                    checked={application}
                    value={application}
                    id="flexCheckDefault"
                  />
                  <span className="checkmark"></span>
                </label>
              </div>
            </div>
            <div class="row pl-4 pr-4 mt-3 w-100">
              <div className="col-6">
                <input
                  id="attach_1"
                  class="attach-input"
                  type="file"
                  onChange={(event) =>
                    onFileChange(event, "DOCUMENT_1", "convas_1")
                  }
                />
              </div>
            </div>
            <div class="row justify-content-center w-100 mt-3 pl-4 pr-4">
              {document != null && document != "" ? (
                <img src={document.content} height="180" />
              ) : (
                ""
              )}
            </div>
          </div>
          <div className="row pl-4 pr-4 mt-4">
            <div className="col-6 text-center">
              <Button
                btnType="General"
                clicked={(event) => props.bannerFormToggle(event, false)}
              >
                برگشت
              </Button>
            </div>
            <div className="col-6 text-center">
              <Button btnType="Success" clicked={insertBanner}>
                ثبت
              </Button>
            </div>
          </div>
        </ContentForm>
      </div>
      <Modal
        content={errorContent}
        ref={childRef}
        closePermission={true}
        closeModal={(event) => afterCloseModal(event)}
      />
    </div>
  );
};

export default BannerForm;
