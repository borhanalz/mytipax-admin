import React from "react";
import "./InquiryForm.css";
import { Row, Col } from "reactstrap";
import FetchData from "../../shared/fetchData";
import { checkValidity } from "../../shared/utility";
import Parcel from "../../components/Order/Parcel/Parcel";
import Select from "../UI/Select/Select";
// import Select from '../UI/Select/Select'
import Stepper from "../UI/ProgressBar/Stepper";
import Button from "../UI/Button/Button";
import { updateObject } from "../../shared/utility";
import { Redirect } from "react-router-dom";
import Spinner from "../UI/Spinner/Spinner";
import Modal from "../UI/Modal/Modal";
import Alert from "../UI/Alert/Alert";
import FavouriteParcels from "../Order/FavouriteParcels/FavouriteParcels";
import Input from "../UI/Input/Input";
import ReportProblem from "@material-ui/icons/ReportProblem";

const InquiryForm = (props) => {
  const [parcel, setParcel] = React.useState([
    {
      index: {
        id: 0,
        show: false,
      },
      parcelType: {
        value: "PACKAGE",
        show: false,
      },
      count: {
        elementConfig: {
          type: "text",
          placeholder: "تعداد",
        },
        value: "",
        valid: true,
        validation: {
          required: true,
        },
        errorMessage: "فیلد اجباری",
        max: 30,
        parcel: true,
        envelope: true,
        show: true,
      },
      weight: {
        elementConfig: {
          type: "number",
          placeholder: "وزن",
          unit: "kg",
          step: "0.01",
        },
        value: "",
        valid: true,
        validation: {
          required: true,
          max: "",
        },
        errorMessage: "فیلد اجباری",
        max: "",
        parcel: true,
        envelope: true,
        show: true,
      },
      value: {
        elementConfig: {
          type: "text",
          placeholder: "ارزش",
          unit: "تومان",
        },
        value: "",
        valid: true,
        validation: {
          required: true,
        },
        errorMessage: "فیلد اجباری",
        max: "",
        parcel: true,
        envelope: true,
        show: true,
      },
      length: {
        elementConfig: {
          type: "text",
          placeholder: "طول",
          unit: "cm",
        },
        value: "",
        valid: true,
        validation: {
          required: true,
        },
        errorMessage: "فیلد اجباری",
        max: "",
        parcel: true,
        envelope: false,
        show: true,
      },
      width: {
        elementConfig: {
          type: "text",
          placeholder: "عرض",
          unit: "cm",
        },
        value: "",
        valid: true,
        validation: {
          required: true,
        },
        errorMessage: "فیلد اجباری",
        max: "",
        parcel: true,
        envelope: false,
        show: true,
      },
      height: {
        elementConfig: {
          type: "text",
          placeholder: "ارتفاع",
          unit: "cm",
        },
        value: "",
        valid: true,
        validation: {
          required: true,
        },
        errorMessage: "فیلد اجباری",
        max: "",
        parcel: true,
        envelope: false,
        show: true,
      },
      packageType: {
        value: {
          value: "42d88537-a5d5-4cbf-b21f-d92cfd466637",
          label: "نیازی به بسته بندی ندارم",
        },
        valid: true,
        elementConfig: {
          placeholder: "نوع بسته بندی",
        },
        validation: {
          required: true,
        },
        errorMessage: "فیلد اجباری",
      },
      parcelTypeType: {
        value: "",
        valid: true,
        elementConfig: {
          placeholder: "نوع مرسوله",
        },
        validation: {
          required: true,
        },
        errorMessage: "فیلد اجباری",
      },
    },
  ]);
  const [favouriteParcels, setFavouriteParcels] = React.useState([]);
  const [orderInfo, setOrderInfo] = React.useState([]);
  const [favouriteParcelsModal, setFavouriteParcelsModal] = React.useState([]);
  const [originCities, setOriginCities] = React.useState([]);
  const [destinationCities, setDestinationCities] = React.useState([]);
  const [packageTypes, setPackageTypes] = React.useState([]);
  const [orderId, setOrderId] = React.useState(null);
  const [parcelTypes, setParcelTypes] = React.useState(["PACKAGE", "ENVELOPE"]);
  const [parcelTypeTypes, setParcelTypeTypes] = React.useState([]);
  const [parcelTypeType, setParcelTypeType] = React.useState("");
  const [origin, setOrigin] = React.useState(null);
  const [destination, setDestination] = React.useState(null);
  const [showOptions, setShowOptions] = React.useState(false);
  const [loading, setLoading] = React.useState(false);
  const [parcelName, setParcelName] = React.useState("");
  const [showButtonAlert, setShowButtonAlert] = React.useState(false);
  const [page, setPage] = React.useState(1);
  const [invalidOrigin, setInvalidOrigin] = React.useState(false);
  const [invalidDestination, setInvalidDestination] = React.useState(false);
  const [rerender, setRerender] = React.useState(false);
  const [errorContent, setErrorContent] = React.useState("");
  const [voiceOrderId, setVoiceOrderId] = React.useState("");
  const [searchParcel, setSearchParcel] = React.useState({
    text: {
      elementConfig: {
        type: "text",
        placeholder: "مرسوله خود را جستجو کنید",
      },
      value: "",
      valid: true,
      validation: "required",
    },
  });

  const childRef = React.useRef();
  const favPrcls = React.useRef();
  const error = React.useRef();

  const putParcels = (parcels, packagesTypes, parcelTypeTypes) => {
    let parcelList = [];
    for (let key in parcels) {
      const p = parcels[key];
      const pType = p.parcelType;
      const packageT = packagesTypes.filter(
        (pa) => pa.jetId === p.packageJetId
      );
      const parcelT = parcelTypeTypes.filter(
        (pa) => pa.id === p.parcelTypeTypeId
      );
      parcelList.push({
        index: {
          id: key,
          show: false,
        },
        parcelType: {
          value: p.parcelType,
          show: false,
        },
        count: {
          elementConfig: {
            type: "text",
            placeholder: "تعداد",
          },
          value: p.count,
          valid: true,
          validation: {
            required: true,
          },
          errorMessage: "فیلد اجباری",
          max: "",
          parcel: true,
          envelope: true,
          show: true,
        },
        weight: {
          elementConfig: {
            type: "number",
            placeholder: "وزن",
            unit: "kg",
            step: "0.01",
          },
          value: p.weight,
          valid: true,
          validation: {
            required: true,
          },
          errorMessage: "فیلد اجباری",
          max: "",
          parcel: true,
          envelope: true,
          show: true,
        },
        value: {
          elementConfig: {
            type: "text",
            placeholder: "ارزش",
            unit: "تومان",
          },
          value: p.value.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ","),
          valid: true,
          validation: {
            required: true,
          },
          errorMessage: "فیلد اجباری",
          max: "",
          parcel: true,
          envelope: true,
          show: true,
        },
        length: {
          elementConfig: {
            type: "text",
            placeholder: "طول",
            unit: "cm",
          },
          value: p.length,
          valid: true,
          validation: {
            required: true,
          },
          errorMessage: "فیلد اجباری",
          max: "",
          parcel: true,
          envelope: false,
          show: pType === "PACKAGE" ? true : false,
        },
        width: {
          elementConfig: {
            type: "text",
            placeholder: "عرض",
            unit: "cm",
          },
          value: p.width,
          valid: true,
          validation: {
            required: true,
          },
          errorMessage: "فیلد اجباری",
          max: "",
          parcel: true,
          envelope: false,
          show: pType === "PACKAGE" ? true : false,
        },
        height: {
          elementConfig: {
            type: "text",
            placeholder: "ارتفاع",
            unit: "cm",
          },
          value: p.height,
          valid: true,
          validation: {
            required: true,
          },
          errorMessage: "فیلد اجباری",
          max: "",
          parcel: true,
          envelope: false,
          show: pType === "PACKAGE" ? true : false,
        },
        packageType: {
          value:
            packageT != null && packageT.length != 0
              ? { value: packageT[0].jetId, label: packageT[0].caption }
              : "",
          valid: true,
          elementConfig: {
            placeholder: "نوع بسته بندی",
          },
          validation: {
            required: true,
          },
          errorMessage: "فیلد اجباری",
        },
        parcelTypeType: {
          value:
            parcelT != null && parcelT.length != 0
              ? { value: parcelT[0].id, label: parcelT[0].description }
              : "",
          valid: true,
          elementConfig: {
            placeholder: "نوع مرسوله",
          },
          validation: {
            required: true,
          },
          errorMessage: "فیلد اجباری",
        },
      });
    }
    setParcel(parcelList);
  };

  React.useEffect(() => {
    setLoading(true);
    const voiceOrderIdURL = new URLSearchParams(window.location.search).get(
      "voiceOrderId"
    );
    setVoiceOrderId(voiceOrderIdURL);
    const favParcelId = new URLSearchParams(window.location.search).get(
      "favParcelId"
    );
    const orderURL = new URLSearchParams(window.location.search).get("order");
    var fpRaw = JSON.stringify({
      pl: 4 * 1,
      pn: "1",
      voiceOrderId: voiceOrderIdURL,
    });
    var fpUrl = "api/v1/parcels/getFavouriteParcels";
    FetchData(fpRaw, fpUrl)
      .then((response) => response.json())
      .then((result) => {
        let prcs = [];
        for (let key in result.favouriteParcels) {
          prcs.push(result.favouriteParcels[key]);
        }
        setFavouriteParcels(prcs);
        setFavouriteParcelsModal(prcs);
      })
      .catch((error) => setLoading(false));
    var ptRaw = JSON.stringify({
      pl: 100000,
      pn: "1",
      voiceOrderId: voiceOrderId,
    });
    var ptUrl = "api/v1/configurations/getParcelTypes";
    FetchData(ptRaw, ptUrl)
      .then((response) => response.json())
      .then((ptResult) => {
        setParcelTypeTypes(ptResult.parcelTypes);

        let origins = [];
        let destinations = [];
        var raw = JSON.stringify({ parentId: "1", type: "AC" });
        var originUrl = "api/v1/geonames/getOriginCities";
        FetchData(raw, originUrl)
          .then((response) => response.json())
          .then((result) => {
            var pRaw = JSON.stringify({});
            var pUrl = "api/v1/configurations/getPackageTypes";
            FetchData(pRaw, pUrl)
              .then((response) => response.json())
              .then((resultP) => {
                setPackageTypes(resultP.packageTypes);
                const pType = resultP.packageTypes.filter(
                  (p) => p.isDefault === "1"
                );

                origins = result.geoNames;
                setOriginCities(result.geoNames);
                const search = props.location.search;
                const org =
                  new URLSearchParams(window.location.search).get("order") !=
                  null
                    ? JSON.parse(
                        new URLSearchParams(window.location.search).get("order")
                      ).originCity.value
                    : null;
                if (org !== null) {
                  let originCities = result.geoNames;
                  const originValue = originCities.filter((o) => o.id === org);
                  const origin = {
                    value: originValue[0].id,
                    label: originValue[0].description,
                  };
                  setOrigin(origin);
                }

                var destinationUrl = "api/v1/geonames/getDestinationCities";
                FetchData(raw, destinationUrl)
                  .then((response) => response.json())
                  .then((result) => {
                    setLoading(false);
                    destinations = result.geoNames;
                    setDestinationCities(result.geoNames);
                    const search = props.location.search;
                    const dest =
                      new URLSearchParams(window.location.search).get(
                        "order"
                      ) != null
                        ? JSON.parse(
                            new URLSearchParams(window.location.search).get(
                              "order"
                            )
                          ).destinationCity.value
                        : null;
                    if (dest !== null) {
                      let destinationCities = result.geoNames;
                      const destinationValue = destinationCities.filter(
                        (d) => d.id === dest
                      );
                      const destination = {
                        value: destinationValue[0].id,
                        label: destinationValue[0].description,
                      };
                      setDestination(destination);
                    }
                    if (
                      orderURL !== null &&
                      orderURL !== "" &&
                      JSON.parse(orderURL).parcels != null
                    ) {
                      putParcels(
                        JSON.parse(orderURL).parcels,
                        resultP.packageTypes,
                        ptResult.parcelTypes
                      );
                      setVoiceOrderId(JSON.parse(orderURL).voiceOrderId);
                      let origin = "";
                      const org = result.order.originCity;
                      if (org != null) {
                        let originCities = origins;
                        const originValue = originCities.filter(
                          (o) => o.id === org
                        );
                        origin = {
                          value: originValue[0].id,
                          label: originValue[0].description,
                        };
                      }
                      let destination = "";
                      const dest = result.order.destinationCity;
                      if (dest != null) {
                        let destinationCities = destinations;
                        const destinationValue = destinationCities.filter(
                          (o) => o.id === dest
                        );
                        destination = {
                          value: destinationValue[0].id,
                          label: destinationValue[0].description,
                        };
                      }
                      setOrigin(origin);
                      setDestination(destination);
                    }
                    if (favParcelId !== null && favParcelId !== "") {
                      var raw = JSON.stringify({
                        favouriteParcel: { id: favParcelId },
                        voiceOrderId: voiceOrderIdURL,
                      });
                      var inquiryUrl = "api/v1/parcels/getFavouriteParcelInfo";
                      FetchData(raw, inquiryUrl)
                        .then((response) => response.json())
                        .then((result) => {
                          const parcels = result.favouriteParcel.parcels;

                          putParcels(
                            result.favouriteParcel.parcels,
                            resultP.packageTypes,
                            ptResult.parcelTypes
                          );
                        })
                        .catch((error) => setLoading(false));
                    } else {
                      const prc = parcel;
                      if (pType != null && pType.length != 0) {
                        prc[0].packageType.value = {
                          value: pType[0].jetId,
                          label: pType[0].caption,
                        };
                      }
                      const pTypeType = ptResult.parcelTypes.filter(
                        (p) => p.packageSupport == "1" && p.isDefault == "1"
                      )[0];
                      if (pTypeType != null) {
                        prc[0].parcelTypeType.value = {
                          value: pTypeType.id,
                          label: pTypeType.description,
                        };
                      }
                      if (
                        (pType != null && pType.length != 0) ||
                        pTypeType != null
                      ) {
                        setParcel(prc);
                        setRerender(!rerender);
                      }
                    }
                  })

                  .catch((error) => setLoading(false));
              })

              .catch((error) => setLoading(false));
          })
          .catch((error) => setLoading(false));
      })
      .catch((error) => setLoading(false));
    var pRaw = JSON.stringify({});
    var pUrl = "api/v1/configurations/getPackageTypes";
    FetchData(pRaw, pUrl)
      .then((response) => response.json())
      .then((result) => {
        setPackageTypes(result.packageTypes);
      })
      .catch((error) => setLoading(false));
    setLoading(false);
  }, []);

  const originChange = (selectedOption) => {
    setOrigin(selectedOption);
    setInvalidOrigin(false);
  };

  const destinationChange = (selectedOption) => {
    setDestination(selectedOption);
    setInvalidDestination(false);
  };

  const inputchangeHandler = (event, id, name) => {
    let val =
      name == "value"
        ? event.target.value.toString().replace(/[^0-9]/g, "")
        : event.target.value;
    let value =
      name == "value"
        ? val.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",")
        : val;
    const index = id.id;
    const parcels = [...parcel];
    let prcl = parcels.filter((pr) => pr.index.id === index)[0];
    let pTypeType = null;
    if (prcl.parcelTypeType.value != "") {
      pTypeType = parcelTypeTypes.filter(
        (p) => p.id == prcl.parcelTypeType.value.value
      );
    }
    const updatedControls = updateObject(prcl, {
      [name]: updateObject(prcl[name], {
        value: value,
        valid: checkValidity(event.target.value, prcl[name].validation),
      }),
    });
    if (name == "value") {
      if (pTypeType != null && pTypeType.length != 0) {
        if (pTypeType[0].maxValue == pTypeType[0].minValue) {
          updatedControls[name].value = pTypeType[0].minValue;
          return false;
        }
      }
    }
    if (name === "weight") {
      updatedControls[name].validation.max =
        prcl.parcelType.value === "ENVELOPE"
          ? pTypeType != null && pTypeType.length != 0
            ? parseInt(pTypeType[0].maxWeight)
            : 2
          : pTypeType != null && pTypeType.length != 0
          ? parseInt(pTypeType[0].maxWeight)
          : 60;
      updatedControls[name].errorMessage =
        prcl.parcelType.value === "ENVELOPE"
          ? "وزن حداکثر " +
            (pTypeType != null && pTypeType.length != 0
              ? pTypeType[0].maxWeight
              : 2) +
            " کیلو گرم برای هر پاکت"
          : "وزن حداکثر " +
            (pTypeType != null && pTypeType.length != 0
              ? pTypeType[0].maxWeight
              : 60) +
            " کیلو گرم برای هر بسته";
      if (prcl.parcelType.value === "ENVELOPE") {
        updatedControls[name].valid =
          event.target.value >
          (pTypeType != null && pTypeType.length != 0
            ? parseInt(pTypeType[0].maxWeight)
            : 2)
            ? false
            : true;
      } else {
        updatedControls[name].valid =
          event.target.value >
          (pTypeType != null && pTypeType.length != 0
            ? parseInt(pTypeType[0].maxWeight)
            : 60)
            ? false
            : true;
      }
    }
    if (name === "value") {
      updatedControls[name].validation.max =
        prcl.parcelType.value === "ENVELOPE"
          ? pTypeType != null && pTypeType.length != 0
            ? parseInt(pTypeType[0].maxValue)
            : 100000
          : pTypeType != null && pTypeType.length != 0
          ? parseInt(pTypeType[0].maxValue)
          : 40000000;
      updatedControls[name].validation.min =
        prcl.parcelType.value === "ENVELOPE"
          ? pTypeType != null && pTypeType.length != 0
            ? parseInt(pTypeType[0].minValue)
            : 0
          : pTypeType != null && pTypeType.length != 0
          ? parseInt(pTypeType[0].minValue)
          : 0;
      updatedControls[name].errorMessage =
        prcl.parcelType.value === "ENVELOPE"
          ? "ارزش مرسوله برای پاکت بين" +
            (pTypeType != null && pTypeType.length != 0
              ? pTypeType[0].minValue
                  .toString()
                  .replace(/\B(?=(\d{3})+(?!\d))/g, ",")
              : "100,000") +
            "تومان و" +
            (pTypeType != null && pTypeType.length != 0
              ? pTypeType[0].maxValue
                  .toString()
                  .replace(/\B(?=(\d{3})+(?!\d))/g, ",")
              : "100,000") +
            " تومان میباشد"
          : "ارزش مرسوله برای هر بسته بين" +
            (pTypeType != null && pTypeType.length != 0
              ? pTypeType[0].minValue
                  .toString()
                  .replace(/\B(?=(\d{3})+(?!\d))/g, ",")
              : "100,000") +
            "تومان و" +
            (pTypeType != null && pTypeType.length != 0
              ? pTypeType[0].maxValue
                  .toString()
                  .replace(/\B(?=(\d{3})+(?!\d))/g, ",")
              : "40,000,000") +
            " تومان می باشد";
      if (prcl.parcelType.value === "ENVELOPE") {
        updatedControls[name].valid =
          (event.target.value != "" &&
            event.target.value != null &&
            parseInt(event.target.value.toString().replace(/[^0-9]/g, "")) >
              (pTypeType != null && pTypeType.length != 0
                ? pTypeType[0].maxValue
                : 100000)) ||
          (event.target.value != "" &&
            event.target.value != null &&
            parseInt(event.target.value.toString().replace(/[^0-9]/g, "")) <
              (pTypeType != null && pTypeType.length != 0
                ? pTypeType[0].minValue
                : 100000))
            ? false
            : true;
      } else {
        updatedControls[name].valid =
          (event.target.value != "" &&
            event.target.value != null &&
            parseInt(event.target.value.toString().replace(/[^0-9]/g, "")) >
              (pTypeType != null && pTypeType.length != 0
                ? pTypeType[0].maxValue
                : 40000000)) ||
          (event.target.value != "" &&
            event.target.value != null &&
            parseInt(event.target.value.toString().replace(/[^0-9]/g, "")) <
              (pTypeType != null && pTypeType.length != 0
                ? pTypeType[0].minValue
                : 40000000))
            ? false
            : true;
      }
    }

    if (name === "length") {
      updatedControls[name].validation.max =
        pTypeType != null && pTypeType.length != 0
          ? parseInt(pTypeType[0].maxLength)
          : 100;
      updatedControls[name].errorMessage =
        "حداکثر طول مرسوله" + pTypeType[0].maxLength + "مي باشد";
      updatedControls[name].valid =
        event.target.value > parseInt(pTypeType[0].maxLength) ? false : true;
    }
    if (name === "width") {
      updatedControls[name].validation.max =
        pTypeType != null && pTypeType.length != 0
          ? parseInt(pTypeType[0].maxWidth)
          : 100;
      updatedControls[name].errorMessage =
        "حداکثر عرض مرسوله" + pTypeType[0].maxWidth + "مي باشد";
      updatedControls[name].valid =
        event.target.value > parseInt(pTypeType[0].maxWidth) ? false : true;
    }
    if (name === "height") {
      updatedControls[name].validation.max =
        pTypeType != null && pTypeType.length != 0
          ? parseInt(pTypeType[0].maxHeight)
          : 100;
      updatedControls[name].errorMessage =
        "حداکثر ارتفاع مرسوله" + pTypeType[0].maxHeight + "مي باشد";
      updatedControls[name].valid =
        event.target.value > parseInt(pTypeType[0].maxHeight) ? false : true;
    }
    parcels[index] = updatedControls;
    setParcel(parcels);
  };

  const packageTypeChangeHandler = (id, selectedOption) => {
    const parcels = [...parcel];
    let prcl = parcels.filter((p) => p.index.id === id)[0];
    const updatedControls = updateObject(prcl, {
      ["packageType"]: updateObject(prcl["packageType"], {
        value: selectedOption,
      }),
    });
    parcels[id] = updatedControls;
    setParcel(parcels);
  };
  const parcelTypeTypeChangeHandler = (id, selectedOption) => {
    const parcels = [...parcel];
    let prcl = parcels.filter((p) => p.index.id === id)[0];
    const updatedControls = updateObject(prcl, {
      ["parcelTypeType"]: updateObject(prcl["parcelTypeType"], {
        value: selectedOption,
      }),
    });
    parcels[id] = updatedControls;
    setParcel(parcels);
  };

  const changeParcelType = (event, id, name) => {
    let pTT = null;
    if (name == "ENVELOPE") {
      pTT = parcelTypeTypes.filter(
        (p) => p.packageSupport === "0" && p.isDefault === "1"
      );
    } else {
      pTT = parcelTypeTypes.filter(
        (p) => p.packageSupport === "1" && p.isDefault === "1"
      );
    }
    const index = id;
    const parcels = [...parcel];
    let prcl = parcels.filter((pr) => pr.index.id === index)[0];
    const updatedControls = updateObject(prcl, {
      ["parcelType"]: updateObject(prcl["parcelType"], {
        value: name,
        valid: true,
      }),
      ["length"]: updateObject(prcl["length"], {
        show: name === "ENVELOPE" ? false : true,
        value: "",
        valid: true,
      }),
      ["width"]: updateObject(prcl["width"], {
        show: name === "ENVELOPE" ? false : true,
        value: "",
        valid: true,
      }),
      ["height"]: updateObject(prcl["height"], {
        show: name === "ENVELOPE" ? false : true,
        value: "",
        valid: true,
      }),
      ["count"]: updateObject(prcl["count"], {
        value: "",
        valid: true,
      }),
      ["weight"]: updateObject(prcl["weight"], {
        value: "",
        valid: true,
      }),
      ["value"]: updateObject(prcl["value"], {
        value: name === "ENVELOPE" ? "100,000" : "",
        valid: true,
      }),
      ["parcelTypeType"]: updateObject(prcl["parcelTypeType"], {
        value:
          pTT != null && pTT.length != 0
            ? { value: pTT[0].id, label: pTT[0].description }
            : "",
        valid: true,
      }),
    });
    updatedControls["weight"].validation.max = name === "ENVELOPE" ? 2 : 60;
    if (
      updatedControls["weight"].value !== null &&
      updatedControls["weight"].value !== ""
    ) {
      updatedControls["weight"].errorMessage =
        name === "ENVELOPE"
          ? "وزن حداکثر 2 کیلو گرم برای هر پاکت"
          : "وزن حداکثر ۳۰ کیلو گرم برای هر بسته";
    }
    parcels[index] = updatedControls;
    setParcel(parcels);
  };

  const copyParcelHandler = (event, id) => {
    let lastIndex = 0;
    const prcl = parcel;
    prcl.map((p) => {
      if (p.index.id > lastIndex) {
        lastIndex = p.index.id;
      }
    });
    const updatedControls = updateObject(prcl, {
      [id]: updateObject(prcl[id], {
        index: {
          id: parseInt(lastIndex) + 1,
          show: false,
        },
      }),
    });
    const parcels = [...parcel, updatedControls[id]];
    setParcel(parcels);
  };

  const removeParcelHandler = (event, id) => {
    const items = parcel.filter((p) => p.index.id !== id);
    items.map((p) => {
      if (p.index.id > id) {
        p.index.id = p.index.id - 1;
      }
    });
    setParcel(items);
  };

  const inquiry = (event) => {
    const prcl = [...parcel];
    let parcelsInfo = [];
    let inquiryInfo = [];
    let validForm = true;
    if (origin === null || origin === "") {
      validForm = false;
      setInvalidOrigin(true);
    }
    if (destination === null || destination === "") {
      validForm = false;
      setInvalidDestination(true);
    }
    const parcelList = prcl.map((pr) => {
      for (let key in pr) {
        if (key === "value") {
          if (
            parseInt(pr[key].value.toString().replace(/[^0-9]/g, "")) < 100000
          ) {
            validForm = false;
            const content = (
              <div className="ord-error-cntnr mt-3">
                <div className="row justify-content-center">
                  <div className="col-2 p-1 text-center">
                    <ReportProblem className="ord-error-icon" />
                  </div>
                  <div className="p-4 col-10">
                    <div className="ord-error-text">
                      ارزش مرسوله باید بیشتر از صد هزار تومان باشد
                    </div>
                  </div>
                </div>
              </div>
            );
            setErrorContent(content);
            error.current.openModal();
          }
        }
        if (pr[key].show === true) {
          if (pr[key].value === "") {
            validForm = false;
            pr[key].valid = false;
          }
        }
      }
      setParcel(prcl);
      let packageJetId = "42d88537-a5d5-4cbf-b21f-d92cfd466637";
      if (
        pr["packageType"].value.value !== null &&
        pr["packageType"].value.value !== ""
      ) {
        packageJetId = pr["packageType"].value.value;
      }
      if (validForm) {
        parcelsInfo.push({
          count: pr["count"].value,
          height: pr["height"].value,
          length: pr["length"].value,
          needPacking: "1",
          packageJetId: packageJetId,
          packageJetId: pr["packageType"].value.value,
          parcelTypeTypeId: pr["parcelTypeType"].value.value,
          parcelType: pr["parcelType"].value,
          value: pr["value"].value.toString().replace(/[^0-9]/g, ""),
          weight: pr["weight"].value,
          width: pr["width"].value,
        });
      }
    });
    if (validForm) {
      inquiryInfo = {
        order: {
          originCity: origin.value,
          destinationCity: destination.value,
          parcels: parcelsInfo,
        },
      };

      const orderInfo = {
        originCity: origin,
        destinationCity: destination,
        parcels: parcelsInfo,
      };
      var raw = JSON.stringify(inquiryInfo);
      var inquiryUrl = "api/v1/orders/inquiry";
      setLoading(true);
      FetchData(raw, inquiryUrl)
        .then((response) => response.json())
        .then((result) => {
          if (result.status != 0 && result.message == "INVALID_INPUT") {
            const content = (
              <div className="ord-error-cntnr mt-3">
                <div className="row justify-content-center">
                  <div className="col-2 p-1 text-center">
                    <ReportProblem className="ord-error-icon" />
                  </div>
                  <div className="p-4 col-10">
                    <div className="ord-error-text">
                      مقادیر وارد شده صحیح نیست
                    </div>
                  </div>
                </div>
              </div>
            );
            setLoading(false);
            setErrorContent(content);
            error.current.openModal();
          } else if (
            result.order.options == null ||
            result.order.options.length == 0
          ) {
            const content = (
              <div className="ord-error-cntnr mt-3">
                <div className="row justify-content-center">
                  <div className="col-2 p-1 text-center">
                    <ReportProblem className="ord-error-icon" />
                  </div>
                  <div className="p-4 col-10">
                    <div className="ord-error-text">
                      در حال حاضر متناسب با سفارش شما هیچ سرویسی یافت نشد!
                    </div>
                  </div>
                </div>
              </div>
            );
            setLoading(false);
            setErrorContent(content);
            error.current.openModal();
          } else {
            orderInfo.id = result.order.id;
            orderInfo.options = result.order.options;
            orderInfo.voiceOrderId = voiceOrderId;
            setOrderInfo(orderInfo);
            setOrderId(result.order.id);
            setShowOptions(true);
            setLoading(false);
          }
        })
        .catch((error) => setLoading(false));
    }
  };

  const addParcelsToFav = (event) => {
    setShowButtonAlert(false);
    const prcl = [...parcel];
    let valid = true;
    prcl.map((pr) => {
      for (let key in pr) {
        if (pr[key].show === true) {
          if (pr[key].value === "") {
            valid = false;
            pr[key].valid = false;
          }
        }
      }
    });
    if (valid) {
      childRef.current.openModal();
    } else {
      setParcel(prcl);
      setShowButtonAlert(true);
    }
  };
  const afterCloseModal = (event) => {};

  const changeParcelNameHandler = (event) => {
    setParcelName(event.target.value);
  };

  const saveParcels = (event) => {
    const parcelsInfo = [];
    if (parcelName != "") {
      const prcl = [...parcel];
      let packageJetId = "";
      const parcelList = prcl.map((pr) => {
        if (
          pr["packageType"].value.value !== null &&
          pr["packageType"].value.value !== ""
        ) {
          packageJetId = pr["packageType"].value.value;
        }

        parcelsInfo.push({
          count: pr["count"].value,
          height: pr["height"].value,
          length: pr["length"].value,
          needPacking: "1",
          packageJetId: packageJetId,
          packageJetId: pr["packageType"].value.value,
          parcelType: pr["parcelType"].value,
          value: pr["value"].value.toString().replace(/[^0-9]/g, ""),
          weight: pr["weight"].value,
          width: pr["width"].value,
          parcelTypeTypeId: pr["parcelTypeType"].value.value,
        });
      });
      var raw = JSON.stringify({
        favouriteParcel: { displayName: parcelName, parcels: parcelsInfo },
        voiceOrderId: voiceOrderId,
      });
      var url = "api/v1/parcels/insertFavouriteParcel";
      FetchData(raw, url)
        .then((response) => response.json())
        .then((result) => {
          if (result.status == 0) {
            childRef.current.closeModal();
            var fpRaw = JSON.stringify({
              pl: 4 * 1,
              pn: "1",
              voiceOrderId: voiceOrderId,
            });
            var fpUrl = "api/v1/parcels/getFavouriteParcels";
            FetchData(fpRaw, fpUrl)
              .then((response) => response.json())
              .then((result) => {
                let prcs = [];
                for (let key in result.favouriteParcels) {
                  prcs.push(result.favouriteParcels[key]);
                }
                setFavouriteParcels(prcs);
                setFavouriteParcelsModal(prcs);
              })
              .catch((error) => setLoading(false));
          } else if (result.status != 0 && result.message == "INVALID_INPUT") {
            childRef.current.closeModal();
            const content = (
              <div className="ord-error-cntnr mt-3">
                <div className="row justify-content-center">
                  <div className="col-2 p-1 text-center">
                    <ReportProblem className="ord-error-icon" />
                  </div>
                  <div className="p-4 col-10">
                    <div className="ord-error-text">
                      مقادیر وارد شده صحیح نیست
                    </div>
                  </div>
                </div>
              </div>
            );
            setLoading(false);
            setErrorContent(content);
            error.current.openModal();
          }
        })
        .catch((error) => setLoading(false));
    }
  };
  const hideAlert = (event) => {
    setShowButtonAlert(false);
  };
  const chooseParcel = (id) => {
    var raw = JSON.stringify({
      favouriteParcel: { id: id },
      voiceOrderId: voiceOrderId,
    });
    var url = "api/v1/parcels/getFavouriteParcelInfo";
    FetchData(raw, url)
      .then((response) => response.json())
      .then((result) => {
        const parcels = result.favouriteParcel.parcels;
        putParcels(result.favouriteParcel.parcels);
        favPrcls.current.closeModal();
      })
      .catch((error) => setLoading(false));
  };

  const showAllFavParcels = () => {
    favPrcls.current.openModal();
  };

  const inputSearchParcelHandler = (event, name) => {
    let srchParcel = searchParcel;
    srchParcel[name].value = event.target.value;
    setSearchParcel(srchParcel);
    var raw = JSON.stringify({
      favouriteParcel: { displayName: event.target.value },
      voiceOrderId: voiceOrderId,
    });
    var url = "api/v1/parcels/getFavouriteParcels";
    FetchData(raw, url)
      .then((response) => response.json())
      .then((result) => {
        setFavouriteParcelsModal(result.favouriteParcels);
      });
  };
  const alert =
    showButtonAlert == true ? (
      <div className="row justify-content-center">
        <div className="col-6">
          <Alert
            afterShow={hideAlert}
            variant="danger"
            class="mt-3"
            text={errorContent}
          />
        </div>
      </div>
    ) : (
      ""
    );
  // parcel
  let prcl = "";
  let parcelType = "";
  // originCities
  let origins = [];
  let originList = [...originCities];
  if (originList != null && originList != undefined) {
    originList.map((origin) => {
      origins.push({
        value: origin.id,
        label: origin.description,
      });
    });
  }
  // destinationCities
  let destinations = [];
  let destinationList = [...destinationCities];
  if (destinationList != null && destinationList != undefined) {
    destinationList.map((destination) => {
      destinations.push({
        value: destination.id,
        label: destination.description,
      });
    });
  }
  const parcelNameContent = (
    <div className="InquiryModal">
      <div className="row justify-content-center">
        لطفا نام دلخواه برای مرسوله خود وارد کنید
      </div>
      <div className="row justify-content-center mt-4">
        <input
          className="ParcelName"
          value={parcelName}
          onChange={changeParcelNameHandler}
        />
      </div>
      <div className="row justify-content-center mt-4">
        <Button btnType="Success" clicked={saveParcels}>
          ثبت
        </Button>
      </div>
    </div>
  );
  let parcels = [...parcel];
  prcl = parcels.map((p) => {
    for (let key in p) {
      if (p[key].parcel === true) {
        return (
          <div className="row justify-content-center mt-4">
            <div className="InqFormParcelCntnr">
              <Parcel
                key={key}
                inputchange={inputchangeHandler}
                parcelTypeChange={changeParcelType}
                copyParcel={copyParcelHandler}
                removeParcel={removeParcelHandler}
                index={p.index}
                parcelInfo={p}
                packageType={p.packageType.value}
                packageTypes={packageTypes}
                parcelTypeType={p.parcelTypeType.value}
                parcelTypeTypes={parcelTypeTypes}
                packageTypeChange={packageTypeChangeHandler}
                parcelTypeTypeChange={parcelTypeTypeChangeHandler}
              />
            </div>
          </div>
        );
      }
    }
  });

  let favParcels = "";
  if (favouriteParcels != null && favouriteParcels.length != 0) {
    let parcels = [...favouriteParcels.slice(0, 3)];
    favParcels = parcels.map((s) => {
      const sId = s.id;
      return (
        <FavouriteParcels
          key={sId}
          clicked={(sId) => chooseParcel(s.id)}
          index={sId}
          info={s}
        />
      );
    });
  }
  if (favouriteParcels != null && favouriteParcels.length != 0) {
    favParcels = (
      <div>
        <div className="desk-fav-prcls" style={{ display: "flex" }}>
          <div onClick={showAllFavParcels} className="MoreCntnr">
            <div className="More">بیشتر</div>
          </div>
          {favParcels}
        </div>
        <div className="small-fav-prcls" style={{ display: "flex" }}>
          <div onClick={showAllFavParcels} className="MoreCntnr">
            <div className="More">مرسوله منتخب</div>
          </div>
        </div>
      </div>
    );
  }
  let prcls = favouriteParcelsModal.map((c) => {
    let cId = c.id;
    let pCount = 0;
    let eCount = 0;
    let prcl = c.parcels.map((p) => {
      if (p.parcelType == "PACKAGE") {
        pCount += parseInt(p.count);
      } else if (p.parcelType == "ENVELOPE") {
        eCount += parseInt(p.count);
      }
    });
    let prclText = "";
    if (pCount != 0 && eCount != 0) {
      prclText = pCount + "بسته" + "," + eCount + "پاکت";
    } else if (pCount != 0) {
      prclText = pCount + "بسته";
    } else if (eCount != 0) {
      prclText = eCount + "پاکت";
    }
    return (
      <div className="row justify-content-center p-4" key={c.id}>
        <div
          className="AllParcels"
          onClick={(event, cId) => chooseParcel(c.id)}
        >
          <div className="col-5">{c.displayName}</div>
          <div className="col-7">{prclText}</div>
        </div>
      </div>
    );
  });
  const cSearchElementsArray = [];
  for (let key in searchParcel) {
    cSearchElementsArray.push({
      id: key,
      config: searchParcel[key],
    });
  }
  let form = cSearchElementsArray.map((formElement) => {
    return (
      <div className="row justify-content-center p-4">
        <Input
          key={formElement.id}
          elementType={formElement.config.elementType}
          elementConfig={formElement.config.elementConfig}
          value={formElement.config.value}
          invalid={!formElement.config.valid}
          shouldValidate={formElement.config.validation}
          placeholder={formElement.config.placeholder}
          errorMessage={formElement.config.errorMessage}
          col="12"
          changed={(event) => inputSearchParcelHandler(event, formElement.id)}
        />
      </div>
    );
  });
  const favouritePrcls = (
    <div className="InquiryModal">
      {form}
      {prcls}
    </div>
  );
  let selectedOrgClass =
    invalidOrigin == false ? "SelectBox" : "InvalidSelectBox";
  let selectedDestClass =
    invalidDestination == false ? "SelectBox" : "InvalidSelectBox";
  let content = (
    <div className="row justify-content-center mb-3">
      <div className="InquiryCities">
        <div className="row justify-content-center">
          <div className="InqOrgDest">
            <div>
              <Row>
                <Col xs="6 pl-5 small-org-inq-city" dir="ltr">
                  <div className="SelectCol">
                    <div className="col-md-12 mt-3 mb-3">
                      <Select
                        name="form-field-name"
                        value={origin}
                        placeholder="شهر مبدا"
                        options={origins}
                        onChange={originChange}
                        className={selectedOrgClass}
                        col="6"
                      />
                    </div>
                  </div>
                </Col>
                <Col xs="6 pr-5 small-dest-inq-city">
                  <div className="SelectCol">
                    <div className="col-md-12 mt-3 mb-3">
                      <Select
                        name="form-field-name"
                        value={destination}
                        placeholder="شهر مقصد"
                        options={destinations}
                        onChange={destinationChange}
                        className={selectedDestClass}
                        col="6"
                      />
                    </div>
                  </div>
                </Col>
              </Row>
            </div>
          </div>
        </div>
      </div>
      <div className="InquiryForm">
        <div>
          <div className="row pl-4 pt-2" dir="ltr">
            {favParcels}
          </div>
          {prcl}

          <div className="row mt-4 justify-content-center">
            {voiceOrderId != null && voiceOrderId != "" ? (
              <div className="small-prcl-btns col-8">
                <div className="row">
                  <div className="col-6 text-center">
                    <Button
                      className="small-fav-prcls-btn"
                      btnType="General"
                      clicked={addParcelsToFav}
                    >
                      ذخیره مرسوله
                    </Button>
                  </div>
                  <div className="col-6 text-center">
                    <Button
                      className="small-fav-prcls-btn"
                      btnType="Success"
                      clicked={inquiry}
                    >
                      استعلام
                    </Button>
                  </div>
                </div>
              </div>
            ) : (
              <Button btnType="Success" clicked={inquiry}>
                استعلام
              </Button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
  let options = "";
  if (showOptions === true && orderId !== null) {
    const path =
      "OPTIONS" + "?order=" + JSON.stringify(orderInfo) + "&orderId=" + orderId;
    options = <Redirect to={path} component={InquiryForm} />;
  }
  let spinner = loading ? <Spinner /> : "";
  return (
    <div>
      {spinner}
      {content}
      {options}
      {alert}
      <Modal
        content={parcelNameContent}
        ref={childRef}
        closePermission={true}
        closeModal={(event) => afterCloseModal(event)}
      />
      <Modal
        content={favouritePrcls}
        ref={favPrcls}
        closePermission={true}
        closeModal={(event) => afterCloseModal(event)}
      />
      <Modal
        content={errorContent}
        ref={error}
        closePermission={true}
        closeModal={(event) => afterCloseModal(event)}
      />
    </div>
  );
};

export default InquiryForm;
