import React, { useEffect, useRef, useState } from "react";
import Map from "../../UI/Map/Map";
import Input from "../../UI/Input/Input";
import { Row, Col } from "reactstrap";
import Button from "../../UI/Button/Button";
import "./Receiver.css";
import FetchData from "../../../shared/fetchData";
import HeaderForm from "../../UI/HeaderForm/HeaderForm";
import ContentForm from "../../UI/ContentForm/ContentForm";
import { checkValidity } from "../../../shared/utility";
import Modal from "../../UI/Modal/Modal";
import Select from "../../UI/Select/Select";
import Contact from "../Contacts/Contact/Contact";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faPhone, faUser } from "@fortawesome/free-solid-svg-icons";
import { Redirect } from "react-router-dom";
import ReportProblem from "@material-ui/icons/ReportProblem";
import Spinner from "../../UI/Spinner/Spinner";
import InfoIcon from "@mui/icons-material/Info";
import FormGroup from "@mui/material/FormGroup";
import FormControlLabel from "@mui/material/FormControlLabel";
import Checkbox from "@mui/material/Checkbox";
import Tooltip from "../../UI/Tooltip/Tooltip";
import Locker from "./Locker/Locker";
import Fade from "react-reveal/Fade";
import LockerMap from "./Locker/LockerMap/LockerMap";

const Receiver = (props) => {
  const [order, setOrder] = useState([]);
  const [destinationCities, setDestinationCities] = useState([]);
  const [destinations, setDestinations] = useState([]);
  const [destination, setDestination] = useState("");
  const [loading, setLoading] = useState(false);
  const [invalidForm, setInvalidForm] = useState(false);
  const [showMap, setShowMap] = useState(true);
  const [showInfo, setShowInfo] = useState(false);
  const [withoutLocation, setWithoutLocation] = useState(false);
  const [changed, setChanged] = useState(false);
  const [insertedOrder, setInsertedOrder] = useState(false);
  const [parcel, setParcel] = React.useState([]);
  const [orderInfo, setOrderInfo] = React.useState([]);
  const [contacts, setContacts] = React.useState([]);
  const [contactsModal, setContactsModal] = React.useState([]);
  const [contactName, setContactName] = React.useState("");
  const [modalContent, setModalContent] = React.useState("");
  const [latitude, setLatitude] = React.useState(35.757563);
  const [longitude, setLongitude] = React.useState(51.409974);
  const [zoom, setZoom] = React.useState("14");
  const [voiceOrderId, setVoiceOrderId] = React.useState("");
  const [lockerSupport, setLockerSupport] = React.useState("0");
  const [lockerOrder, setLockerOrder] = useState(false);
  const [showKioskMap, setShowKioskMap] = useState(false);
  const [lockerPermission, setLockerPermission] = useState(false);
  const [locker, setLocker] = React.useState("");
  const [lockers, setLockers] = React.useState([]);
  const [searchContact, setSearchContact] = React.useState({
    text: {
      elementConfig: {
        type: "text",
        placeholder: "مخاطب خود را جستجو کنید",
      },
      value: "",
      valid: true,
      validation: "required",
    },
  });
  const [receiver, setReceiver] = React.useState({
    name: {
      elementConfig: {
        type: "text",
        placeholder: "نام",
      },
      value: "",
      valid: true,
      validation: {
        required: true,
      },
      errorMessage: "فیلد اجباری",
    },
    lastName: {
      elementConfig: {
        type: "text",
        placeholder: "نام خانوادگی",
      },
      value: "",
      valid: true,
      validation: {
        required: true,
      },
      errorMessage: "فیلد اجباری",
    },
    cellNumber: {
      elementConfig: {
        type: "text",
        placeholder: "تلفن همراه",
      },
      value: "",
      valid: true,
      validation: {
        required: true,
      },
      errorMessage: "فیلد اجباری",
    },
    nationalId: {
      elementConfig: {
        type: "text",
        placeholder: "کد ملی",
      },
      value: "",
      valid: true,
      validation: {
        // required: true
      },
      errorMessage: "فیلد اجباری",
    },
    address: {
      elementConfig: {
        type: "textarea",
        readOnly: true,
        placeholder: "آدرس",
      },
      value: "",
      valid: true,
      validation: {
        required: true,
      },
      errorMessage: "فیلد اجباری",
    },
    addressDetail: {
      elementConfig: {
        type: "textarea",
        placeholder: "جزئیات آدرس",
      },
      value: "",
      valid: true,
      validation: {
        // required: true
      },
      errorMessage: "فیلد اجباری",
    },
    postalCode: {
      elementConfig: {
        type: "text",
        placeholder: "کدپستی",
      },
      value: "",
      valid: true,
      validation: {
        // required: true
      },
      errorMessage: "فیلد اجباری",
    },
    plate: {
      elementConfig: {
        type: "text",
        placeholder: "پلاک",
      },
      value: "",
      valid: true,
      validation: {
        required: true,
      },
      errorMessage: "فیلد اجباری",
    },
    floor: {
      elementConfig: {
        type: "text",
        placeholder: "طبقه",
      },
      value: "",
      valid: true,
      validation: {
        required: true,
      },
      errorMessage: "فیلد اجباری",
    },
    unit: {
      elementConfig: {
        type: "text",
        placeholder: "واحد",
      },
      value: "",
      valid: true,
      validation: {
        required: true,
      },
      errorMessage: "فیلد اجباری",
    },
  });

  const childRef = React.useRef();
  const contactsRef = React.useRef();
  const errorRef = React.useRef();
  const lockerRef = React.useRef();

  useEffect(() => {
    setLoading(true);
    const orderIdURL = new URLSearchParams(window.location.search).get(
      "orderId"
    );
    const orderURL = new URLSearchParams(window.location.search).get("order");
    let voiceOrderIdURL = "";
    if (
      JSON.parse(new URLSearchParams(window.location.search).get("order"))
        .parcels.length == 1 &&
      JSON.parse(new URLSearchParams(window.location.search).get("order"))
        .parcels[0].count == 1
    ) {
      setLockerPermission(true);
    }
    var info = {};
    var raw = JSON.stringify(info);
    var url = "api/v1/lockers/getLockers";
    FetchData(raw, url)
      .then((response) => response.json())
      .then((result) => {
        if (result.status == "0") {
          setLockers(result.lockers);
        }
      })
      .catch((error) => console.log("error", error));
    if (orderURL != null && orderURL != "") {
      setOrderInfo(
        JSON.parse(new URLSearchParams(window.location.search).get("order"))
      );
      setDestination(
        JSON.parse(new URLSearchParams(window.location.search).get("order"))
          .destinationCity
      );
      const rcvr = receiver;
      rcvr.floor.value = JSON.parse(orderURL).destinationFloor;
      rcvr.plate.value = JSON.parse(orderURL).destinationNo;
      rcvr.postalCode.value = JSON.parse(orderURL).destinationPostalCode;
      rcvr.address.value = JSON.parse(orderURL).destinationText;
      rcvr.addressDetail.value = JSON.parse(orderURL).destinationTextDetail;
      rcvr.unit.value = JSON.parse(orderURL).destinationUnit;
      rcvr.cellNumber.value = JSON.parse(orderURL).receiverCellNumber;
      rcvr.lastName.value = JSON.parse(orderURL).receiverLastName;
      rcvr.name.value = JSON.parse(orderURL).receiverName;
      rcvr.nationalId.value = JSON.parse(orderURL).receiverNationalId;
      setReceiver(rcvr);
      if (
        JSON.parse(new URLSearchParams(window.location.search).get("order"))
          .isLockerOrder != null
      ) {
        setLockerOrder(
          JSON.parse(new URLSearchParams(window.location.search).get("order"))
            .isLockerOrder
        );
      }
      if (
        JSON.parse(new URLSearchParams(window.location.search).get("order"))
          .isLockerOrder
      ) {
        setShowKioskMap(true);
        setLocker(
          JSON.parse(new URLSearchParams(window.location.search).get("order"))
            .locker
        );
      }
      console.log(JSON.parse(orderURL));
      setVoiceOrderId(JSON.parse(orderURL).voiceOrderId);
      voiceOrderIdURL = JSON.parse(orderURL).voiceOrderId;
    }
    var cntctRaw = JSON.stringify({
      voiceOrderId: voiceOrderIdURL,
      pn: "1",
      pl: "100",
    });
    var cntctUrl = "api/v1/contacts/getContacts";
    FetchData(cntctRaw, cntctUrl)
      .then((response) => response.json())
      .then((result) => {
        if (result.status == 0) setContacts(result.contacts);
        setContactsModal(result.contacts);
      })
      .catch((error) => setLoading(false));
    var raw = JSON.stringify({ parentId: "1", type: "AC" });
    var destinationUrl = "api/v1/geonames/getDestinationCities";
    FetchData(raw, destinationUrl)
      .then((res) => res.json())
      .then((rslt) => {
        setDestinationCities(rslt.geoNames);
        let geoName = rslt.geoNames.filter(
          (g) =>
            g.id ===
            (JSON.parse(orderURL) != null &&
            JSON.parse(orderURL).destinationCity != null
              ? JSON.parse(orderURL).destinationCity.value
              : "")
        );
        if (
          JSON.parse(orderURL) != null &&
          JSON.parse(orderURL).destinationLat != null &&
          JSON.parse(orderURL).destinationLon != null
        ) {
          setLatitude(JSON.parse(orderURL).destinationLat);
          setLongitude(JSON.parse(orderURL).destinationLon);
        } else if (geoName != null && geoName.length != 0) {
          geoName = geoName[0];
          setLatitude(geoName.lat);
          setLongitude(geoName.lon);
        }
        if (geoName != null) {
          setLockerSupport(geoName.lockerSupport);
        }
        setLoading(false);
      })
      .catch((error) => setLoading(false));
  }, []);
  console.log(lockerSupport);
  const inputchangeHandler = (event, name) => {
    let receiverInfo = receiver;
    receiverInfo[name].value = event.target.value;
    receiverInfo[name].valid = true;
    setReceiver(receiverInfo);
    if (changed) {
      setChanged(false);
    } else {
      setChanged(true);
    }
  };

  const changeMapHandler = (event) => {
    let lat = event.target.getCenter().lat;
    let lng = event.target.getCenter().lng;
    setLatitude(lat);
    setLongitude(lng);
    setZoom(event.target.getZoom());
    var addressRaw = JSON.stringify({ lat: lat, lon: lng });
    var addressUrl = "api/v1/geonames/getLatLonDesc";
    FetchData(addressRaw, addressUrl)
      .then((response) => response.json())
      .then((result) => {
        if (!lockerOrder) {
          const receiverInfo = receiver;
          receiverInfo.address.value = result.text;
          setReceiver(receiverInfo);
        }
      });
  };

  const changeLocation = (lat, lng) => {
    setLatitude(lat);
    setLongitude(lng);
    var addressRaw = JSON.stringify({ lat: lat, lon: lng });
    var addressUrl = "api/v1/geonames/getLatLonDesc";
    FetchData(addressRaw, addressUrl)
      .then((response) => response.json())
      .then((result) => {
        if (!lockerOrder) {
          const receiverInfo = receiver;
          receiverInfo.address.value = result.text;
          setReceiver(receiverInfo);
        }
      });
  };

  const addToContact = (event) => {
    let valid = true;
    const receiverInfo = receiver;
    for (let key in receiverInfo) {
      if (
        !checkValidity(receiverInfo[key].value, receiverInfo[key].validation)
      ) {
        receiverInfo[key].valid = false;
        valid = false;
      }
    }
    if (valid) {
      const receiverInfo = receiver.name.value + " " + receiver.lastName.value;
      setContactName(receiverInfo);
      childRef.current.openModal();
    } else {
      setReceiver(receiverInfo);
      if (invalidForm) {
        setInvalidForm(false);
      } else {
        setInvalidForm(true);
      }
    }
  };

  const goToInfo = (event) => {
    if (lockerOrder && (locker == null || locker == "")) {
      const content = (
        <div className="ord-error-cntnr mt-3">
          <div className="row justify-content-center">
            <div className="col-2 p-1 text-center">
              <ReportProblem className="ord-error-icon" />
            </div>
            <div className="p-4 col-10">
              <div className="ord-error-text">لطفا یک لاکر انتخاب کنید!</div>
            </div>
          </div>
        </div>
      );
      setModalContent(content);
      errorRef.current.openModal();
    } else {
      setShowMap(false);
      setShowInfo(true);
      setWithoutLocation(false);
    }
  };

  const goToInfoWithoutLocation = (event) => {
    setShowMap(false);
    setShowInfo(true);
    setWithoutLocation(true);
  };

  const backToMap = (event) => {
    setShowInfo(false);
    setShowMap(true);
  };

  const formElementsArray = [];
  for (let key in receiver) {
    formElementsArray.push({
      id: key,
      config: receiver[key],
    });
  }

  const changeContactNameHandler = (event) => {
    setContactName(event.target.value);
  };

  const saveToContact = (event) => {
    const information = receiver;
    const info = {
      contact: {
        addressFloor: information.floor.value,
        addressNo: information.plate.value,
        postalCode: information.postalCode.value,
        addressUnit: information.unit.value,
        cellNumber: information.cellNumber.value,
        cityId: destination.value,
        countryId: "1",
        displayName: contactName,
        lastName: information.lastName.value,
        lat: latitude,
        lon: longitude,
        name: information.name.value,
        nationalId: information.nationalId.value,
        postalCode: information.postalCode.value,
        text: information.address.value,
        textDetail: information.addressDetail.value,
      },
      voiceOrderId: voiceOrderId,
    };

    var raw = JSON.stringify(info);
    var url = "api/v1/contacts/insertContact";
    FetchData(raw, url)
      .then((response) => response.json())
      .then((result) => {
        setContacts([...contacts], result.contact);
        childRef.current.closeModal();
        var cntctRaw = JSON.stringify({
          voiceOrderId: voiceOrderId,
          pn: "1",
          pl: "100",
        });
        var cntctUrl = "api/v1/contacts/getContacts";
        FetchData(cntctRaw, cntctUrl)
          .then((response) => response.json())
          .then((result) => {
            if (result.status == 0) setContacts(result.contacts);
            setContactsModal(result.contacts);
            setLoading(false);
          })
          .catch((error) => setLoading(false));
      })
      .catch((error) => setLoading(false));
  };

  const chooseContact = (event, id) => {
    let receivers = [...contacts];
    let selected = receivers.filter((s) => s.id === id);
    if (selected == null || selected.length == 0) {
      return false;
    } else {
      const city = selected[0].cityId;
      const orgCities = destinationCities;
      let dest = destinationCities.filter((o) => o.id === city);
      let valid = true;
      if (dest.length != 0) {
        setLockerSupport(dest[0].lockerSupport);
        dest = { value: dest[0].id, label: dest[0].description };
      } else {
        valid = false;
      }
      if (valid && !loading) {
        let receiverInfo = { ...receiver };
        receiverInfo.name.value = selected[0].name;
        receiverInfo.lastName.value = selected[0].lastName;
        receiverInfo.cellNumber.value = selected[0].cellNumber;
        receiverInfo.nationalId.value = selected[0].nationalId;
        receiverInfo.address.value = selected[0].text;
        receiverInfo.plate.value = selected[0].addressNo;
        receiverInfo.postalCode.value = selected[0].postalCode;
        receiverInfo.floor.value = selected[0].addressFloor;
        receiverInfo.unit.value = selected[0].addressUnit;
        receiverInfo.addressDetail.value = selected[0].textDetail;
        receiverInfo.name.valid = true;
        receiverInfo.lastName.valid = true;
        receiverInfo.cellNumber.valid = true;
        receiverInfo.nationalId.valid = true;
        receiverInfo.address.valid = true;
        receiverInfo.plate.valid = true;
        receiverInfo.postalCode.valid = true;
        receiverInfo.floor.valid = true;
        receiverInfo.unit.valid = true;
        receiverInfo.addressDetail.valid = true;
        setReceiver(receiverInfo);
        setDestination(dest);
        setLatitude(selected[0].lat);
        setLongitude(selected[0].lon);
        contactsRef.current.closeModal();
      } else if (!loading) {
        const contactList = (
          <div className="row justify-content-center">
            <div>شهر مورد نظر خارج از محدوده می باشد.</div>
          </div>
        );
        const content = <div className="ErrorModal">{contactList}</div>;
        setModalContent(content);
        contactsRef.current.closeModal();
        errorRef.current.openModal();
      }
    }
  };

  const inputSearchHandler = (event, name) => {
    let search = searchContact;
    search[name].value = event.target.value;
    setSearchContact(search);
    var url = "api/v1/contacts/searchContacts";
    var raw = JSON.stringify({
      o: "string",
      ob: "string",
      pl: "10",
      pn: "1",
      searchText1: event.target.value,
      voiceOrderId: voiceOrderId,
    });
    FetchData(raw, url)
      .then((response) => response.json())
      .then((result) => {
        setContactsModal(result.contacts);
      });
  };

  const showAllContacts = () => {
    var cntctRaw = JSON.stringify({
      voiceOrderId: voiceOrderId,
      pn: "1",
      pl: "100",
    });
    var cntctUrl = "api/v1/contacts/getContacts";
    FetchData(cntctRaw, cntctUrl)
      .then((response) => response.json())
      .then((result) => {
        setContactsModal(result.contacts);
        contactsRef.current.openModal();
      });
  };

  const destinationChange = (selectedOption) => {
    const or = destinationCities.filter(
      (o) => o.id === selectedOption.value
    )[0];
    setLatitude(or.lat);
    setLongitude(or.lon);
    setLockerSupport(or.lockerSupport);
    setLockerOrder(false);
    setLocker("");
    setShowKioskMap(false);
    var addressRaw = JSON.stringify({ lat: or.lat, lon: or.lon });
    var addressUrl = "api/v1/geonames/getLatLonDesc";
    FetchData(addressRaw, addressUrl)
      .then((response) => response.json())
      .then((result) => {
        const receiverInfo = receiver;
        receiver.address.value = result.text;
        setDestination(selectedOption);
        setReceiver(receiver);
      });
  };

  const insertOrder = (event) => {
    setLoading(true);
    const prcls = orderInfo.parcels;
    let valid = true;
    const receiverInfo = receiver;
    for (let key in receiverInfo) {
      if (!lockerOrder) {
        if (
          !checkValidity(receiverInfo[key].value, receiverInfo[key].validation)
        ) {
          receiverInfo[key].valid = false;
          valid = false;
        }
      } else {
        if (
          key != "postalCOde" &&
          key != "floor" &&
          key != "plate" &&
          key != "unit"
        ) {
          if (
            !checkValidity(
              receiverInfo[key].value,
              receiverInfo[key].validation
            )
          ) {
            receiverInfo[key].valid = false;
            valid = false;
          }
        }
      }
    }
    if (lockerOrder && (locker == null || locker == "")) {
      valid = false;
    }
    if (!valid) {
      setReceiver(receiverInfo);
      setLoading(false);
      if (invalidForm) {
        setInvalidForm(false);
      } else {
        setInvalidForm(true);
      }
    } else {
      // parcel

      //            checkOrigin
      const originLat = orderInfo.originLat;
      const originLon = orderInfo.originLon;
      var OrgLatLonRaw = JSON.stringify({
        lat: originLat,
        lon: originLon,
        voiceOrderId: voiceOrderId,
      });
      var orgLatLonUrl = "api/v1/geonames/isOriginLatLonOk";
      let hasError = false;
      FetchData(OrgLatLonRaw, orgLatLonUrl)
        .then((response) => response.json())
        .then((result) => {
          if (result.message === "INVALID_LOCATION") {
            const content = (
              <div className="ord-error-cntnr mt-3">
                <div className="row justify-content-center">
                  <div className="col-2 p-1 text-center">
                    <ReportProblem className="ord-error-icon" />
                  </div>
                  <div className="p-4 col-10">
                    <div className="ord-error-text">
                      متناسب با مختصات فرستنده سرویسی یافت نشد
                    </div>
                  </div>
                </div>
              </div>
            );
            setModalContent(content);
            setLoading(false);
            errorRef.current.openModal();
            hasError = true;
          } else {
            //                            checkDestination
            const destinationLat = latitude;
            const destinationLon = longitude;
            if (!withoutLocation) {
              var destLatLonRaw = JSON.stringify({
                lat: destinationLat,
                lat: destinationLat,
                lon: destinationLon,
                voiceOrderId: voiceOrderId,
              });
              var destLatLonUrl = "api/v1/geonames/isDestinationLatLonOk";
              FetchData(destLatLonRaw, destLatLonUrl)
                .then((response) => response.json())
                .then((result) => {
                  if (result.message === "INVALID_LOCATION") {
                    const content = (
                      <div className="ord-error-cntnr mt-3">
                        <div className="row justify-content-center">
                          <div className="col-2 p-1 text-center">
                            <ReportProblem className="ord-error-icon" />
                          </div>
                          <div className="p-4 col-10">
                            <div className="ord-error-text">
                              متناسب با مختصات گیرنده سرویسی یافت نشد
                            </div>
                          </div>
                        </div>
                      </div>
                    );
                    setModalContent(content);
                    setLoading(false);
                    hasError = true;
                    errorRef.current.openModal();
                  } else {
                    if (hasError) {
                      setLoading(false);
                    } else {
                      const order = {
                        isLockerOrder:
                          lockerOrder != null && lockerOrder ? "1" : "0",
                        lockerId:
                          lockerOrder != null &&
                          lockerOrder &&
                          locker != null &&
                          locker != ""
                            ? locker.id
                            : "",
                        destinationCity: destination.value,
                        destinationLat: destinationLat,
                        destinationLon: destinationLon,
                        destinationFloor:
                          lockerOrder != null && lockerOrder
                            ? ""
                            : receiverInfo.floor.value,
                        destinationNo:
                          lockerOrder != null && lockerOrder
                            ? ""
                            : receiverInfo.plate.value,
                        destinationPostalCode:
                          lockerOrder != null && lockerOrder
                            ? ""
                            : receiverInfo.postalCode.value,
                        destinationText: receiverInfo.address.value,
                        destinationTextDetail:
                          lockerOrder != null && lockerOrder
                            ? ""
                            : receiverInfo.addressDetail.value,
                        destinationUnit:
                          lockerOrder != null && lockerOrder
                            ? ""
                            : receiverInfo.unit.value,
                        receiverCellNumber: receiverInfo.cellNumber.value,
                        receiverLastName: receiverInfo.lastName.value,
                        receiverName: receiverInfo.name.value,
                        receiverNationalId: receiverInfo.nationalId.value,
                        originCity: orderInfo.originCity.value,
                        originFloor: orderInfo.originFloor,
                        originLat: orderInfo.originLat,
                        originLon: orderInfo.originLon,
                        originNo: orderInfo.originNo,
                        originPostalCode: orderInfo.originPostalCode,
                        originText: orderInfo.originText,
                        originTextDetail: orderInfo.originTextDetail,
                        originUnit: orderInfo.originUnit,
                        senderCellNumber: orderInfo.senderCellNumber,
                        senderLastName: orderInfo.senderLastName,
                        senderName: orderInfo.senderName,
                        senderNationalId: orderInfo.senderNationalId,
                        parcels: orderInfo.parcels,
                      };
                      var raw = JSON.stringify({
                        order: order,
                        voiceOrderId: voiceOrderId,
                      });
                      var url = "api/v1/orders/insertOrder";
                      FetchData(raw, url)
                        .then((response) => response.json())
                        .then((result) => {
                          if (result.status !== 0) {
                            let msg =
                              "در حال حاضر متناسب با سفارش شما هیچ سرویسی یافت نشد!";
                            if (result.message == "INVALID_LOCKER_INPUT") {
                              msg = "اطلاعات لاکر صحیح نیست!";
                            } else if (result.message == "LOCKER_IS_FULL") {
                              msg =
                                "لاکر مورد نظر در این بازه زمانی پر می باشد!";
                            } else {
                              msg =
                                "در حال حاضر متناسب با سفارش شما هیچ سرویسی یافت نشد!";
                            }
                            const content = (
                              <div className="ord-error-cntnr mt-3">
                                <div className="row justify-content-center">
                                  <div className="col-2 p-1 text-center">
                                    <ReportProblem className="ord-error-icon" />
                                  </div>
                                  <div className="p-4 col-10">
                                    <div className="ord-error-text">{msg}</div>
                                  </div>
                                </div>
                              </div>
                            );
                            setModalContent(content);
                            errorRef.current.openModal();
                            hasError = true;
                            setLoading(false);
                          } else {
                            const ordInfo = orderInfo;
                            ordInfo.destinationCity = destination;
                            ordInfo.destinationLat = destinationLat;
                            ordInfo.destinationLon = destinationLon;
                            ordInfo.destinationFloor = receiverInfo.floor.value;
                            ordInfo.destinationNo = receiverInfo.plate.value;
                            ordInfo.destinationPostalCode =
                              receiverInfo.postalCode.value;
                            ordInfo.destinationText =
                              receiverInfo.address.value;
                            ordInfo.destinationTextDetail =
                              receiverInfo.addressDetail.value;
                            ordInfo.destinationUnit = receiverInfo.unit.value;
                            ordInfo.receiverCellNumber =
                              receiverInfo.cellNumber.value;
                            ordInfo.receiverLastName =
                              receiverInfo.lastName.value;
                            ordInfo.receiverName = receiverInfo.name.value;
                            ordInfo.receiverNationalId =
                              receiverInfo.nationalId.value;
                            ordInfo.id = result.order.id;
                            ordInfo.options = result.order.options;
                            ordInfo.isLockerOrder = lockerOrder;
                            ordInfo.pickupOptions = result.order.pickupOptions;
                            ordInfo.orderNumber = result.order.orderNumber;
                            ordInfo.locker = locker;
                            setOrderInfo(ordInfo);
                            setInsertedOrder(true);
                            setLoading(false);
                          }
                        })
                        .catch((error) => setLoading(false));
                    }
                  }
                })
                .catch((error) => setLoading(false));
            }
          }
        });
    }
  };

  const afterCloseModal = (event) => {};

  const changeLockerOrder = (event) => {
    if (lockerOrder) {
      setZoom(14);
      setLockerOrder(false);
      setShowKioskMap(false);
      setLocker("");
    } else {
      const rcvr = receiver;
      rcvr.address.value = "";
      rcvr.plate.value = "";
      rcvr.floor.value = "";
      rcvr.unit.value = "";
      rcvr.postalCode.value = "";
      setReceiver(rcvr);
      setLockerOrder(true);
      setShowKioskMap(true);
    }
  };
  const putLocker = (event, lckr) => {
    const rcvr = receiver;
    rcvr.address.value = "لاکر" + lckr.description + ":" + lckr.address;
    rcvr.address.valid = true;
    setReceiver(rcvr);
    setLatitude(lckr.lat);
    setLongitude(lckr.lon);
    setLocker(lckr);
  };
  const addressClass = "AddressClass";
  let inputs = (
    <div>
      <Row>
        {formElementsArray.map((formElement) => {
          if (formElement.id == "address") {
            if (withoutLocation) {
              formElement.config.elementConfig.readOnly = false;
            } else {
              formElement.config.elementConfig.readOnly = true;
            }
          }
          let col = "12";
          if (formElement.config.elementConfig.type === "text") {
            col = "6";
            if (
              formElement.id == "postalCode" ||
              formElement.id == "plate" ||
              formElement.id == "floor" ||
              formElement.id == "unit"
            ) {
              col = "3";
            }
          }
          if (
            lockerOrder &&
            (formElement.id == "addressDetail" ||
              formElement.id == "postalCode" ||
              formElement.id == "plate" ||
              formElement.id == "floor" ||
              formElement.id == "unit")
          ) {
            return "";
          } else {
            return (
              <Input
                key={formElement.id}
                elementType={formElement.config.elementType}
                elementConfig={formElement.config.elementConfig}
                value={formElement.config.value}
                invalid={!formElement.config.valid}
                shouldValidate={formElement.config.validation}
                placeholder={formElement.config.placeholder}
                col={col}
                errorMessage={formElement.config.errorMessage}
                changed={(event) => inputchangeHandler(event, formElement.id)}
              />
            );
          }
        })}
      </Row>
    </div>
  );

  const contactModal = (
    <div className="ContactModal">
      <div className="row justify-content-center">
        لطفا نام مخاطب خود را وارد کنید
      </div>
      <div className="row justify-content-center mt-4">
        <input
          className="ContactName"
          value={contactName}
          onChange={changeContactNameHandler}
        />
      </div>
      <div className="row justify-content-center mt-4">
        <Button btnType="Success" clicked={saveToContact}>
          ثبت
        </Button>
      </div>
    </div>
  );
  let receiverList = [...contacts.slice(0, 3)];
  let receivers = receiverList.map((s) => {
    const sId = s.id;
    return (
      <Contact
        key={sId}
        clicked={(event) => chooseContact(event, s.id)}
        index={sId}
        info={s}
      />
    );
  });
  receivers =
    contacts != null && contacts.length != 0 ? (
      <div>
        <div className="desk-fav-cntcts" style={{ display: "flex" }}>
          {receivers}
          <div onClick={showAllContacts} className="MoreCntnr">
            <div className="More">بیشتر</div>
          </div>
        </div>
        <div className="small-fav-cntcts" style={{ display: "flex" }}>
          <div onClick={showAllContacts} className="MoreCntnr">
            <div className="More">مخاطبین</div>
          </div>
        </div>
      </div>
    ) : (
      ""
    );

  const contactsList =
    contactsModal != null
      ? contactsModal.map((c) => {
          let cId = c.id;
          return (
            <div key={c.id}>
              <div className="row justify-content-center p-4">
                <div
                  className="AllContacts"
                  onClick={(event, cId) => chooseContact(event, c.id)}
                >
                  <div className="col-1">
                    <FontAwesomeIcon className="Icon" icon={faUser} />
                  </div>
                  <div className="col-5">
                    {c.name} {c.lastName}
                  </div>
                  <div className="col-1">
                    <FontAwesomeIcon className="Icon" icon={faPhone} />
                  </div>
                  <div className="col-5">{c.cellNumber}</div>
                </div>
              </div>
            </div>
          );
        })
      : "";
  const cSearchElementsArray = [];
  for (let key in searchContact) {
    cSearchElementsArray.push({
      id: key,
      config: searchContact[key],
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
          changed={(event) => inputSearchHandler(event, formElement.id)}
        />
      </div>
    );
  });
  const contactsListModal = (
    <div className="Modal">
      {form}
      {contactsList}
    </div>
  );
  // destinationCities
  let destinationList = [];
  destinationCities.map((destination) => {
    destinationList.push({
      value: destination.id,
      label: destination.description,
    });
  });

  const path = "/order-option" + "?order=" + JSON.stringify(orderInfo);
  const orderOption = insertedOrder ? <Redirect to={path} /> : "";

  return (
    <div>
      {orderOption}
      {showMap ? (
        <div className="mb-2 mt-2">
          <Row className="w-100 justify-content-center">
            <div className="cntcts-city">
              <Row className="justify-content-center">
                <Col xs="4 small-ord-city">
                  <div className="col-md-12 mt-2 small-city-cntnr">
                    <Select
                      name="form-field-name"
                      value={destination}
                      placeholder="شهر مبدا"
                      options={destinationList}
                      onChange={destinationChange}
                      className="RegOrderSelectBox"
                    />
                  </div>
                </Col>
                <Col xs="8 small-ord-more-cntcs">
                  <div className="row float-left pl-5">
                    <div className="ContactCntnr">{receivers}</div>
                  </div>
                </Col>
              </Row>
            </div>
          </Row>
          {lockerPermission && lockerSupport === "1" ? (
            <Row className="w-100 justify-content-center">
              <div className="cntcts-city">
                <Row className="justify-content-center">
                  <Col xs="5 small-ord-city">
                    <div className="row">
                      <span className="pt-2 locker-text">
                        امکان استفاده از لاکر در شهر مقصد ممکن است
                      </span>
                      &ensp;
                      <span className="pt-2">
                        <Tooltip
                          head={<InfoIcon className="locker-info" />}
                          text="لاکر یک صندوق کاملاً هوشمند است که توانایی ذخیره‌سازی و نگهداری بسته‌هایی با ابعاد مشخص را دارد تا در شرایط انتخابی مشتری در تمام ساعات شبانه روز، بسته را در دسترس گیرنده قرار دهد. این صندوق‌های هوشمند در مکان‌های شناسایی شده در شهر مستقر شده‌اند تا نوع جدیدی از دسترسی به امکانات ارسال و دریافت بسته را در راختیار مشتری قرار دهد."
                        />
                      </span>
                    </div>
                  </Col>
                  <Col xs="6 small-ord-more-cntcs">
                    <div className="row">
                      <div className="col-7 text-center">
                        <FormGroup>
                          <FormControlLabel
                            className="locker-check"
                            control={
                              <Checkbox
                                onChange={changeLockerOrder}
                                checked={lockerOrder}
                                defaultChecked
                              />
                            }
                            label="مایل به استفاده از لاکر می باشم"
                          />
                        </FormGroup>
                      </div>
                    </div>
                  </Col>
                </Row>
              </div>
            </Row>
          ) : (
            ""
          )}
          <div className="row justify-content-center">
            <div className="receiver-map">
              <LockerMap
                cityId={destination != null ? destination.label : ""}
                lat={latitude}
                lng={longitude}
                lockers={lockers}
                zoom={zoom}
                latLngChangeHandler={changeMapHandler}
                changeLocation={changeLocation}
                putLocker={putLocker}
                locker={locker}
                showKioskMap={showKioskMap}
              />
            </div>
          </div>

          <div className="row justify-content-center">
            <div className="cntcts-city">
              <div className="row mt-4" dir="ltr">
                <div className="col-2 rcvr-map-btn-small">
                  <Button btnType="Success" clicked={goToInfo}>
                    ادامه
                  </Button>
                </div>
                {!showKioskMap ? (
                  <div className="col-2 rcvr-map-btn-small">
                    <Button btnType="General" clicked={goToInfoWithoutLocation}>
                      مختصات را نمیدانم
                    </Button>
                  </div>
                ) : (
                  ""
                )}
              </div>
            </div>
          </div>
          {showInfo && !withoutLocation ? (
            <div className="row justify-content-center">
              <div className="ReceiverMapCntnr">
                <Map
                  className="ShowOrgDestMap"
                  lat={latitude}
                  lng={longitude}
                  hasSearch={false}
                  zoom="20"
                  showLockerMarker={true}
                />
              </div>
            </div>
          ) : (
            ""
          )}
        </div>
      ) : (
        ""
      )}
      {showInfo ? (
        <div className="row justify-content-center mt-4">
          <div className="ReceiverForm">
            <ContentForm>
              <HeaderForm text="اطلاعات گیرنده" />
              <div className="justify-content-center">
                <div className="Inputs">
                  <div className="row justify-content-center">
                    {invalidForm ? inputs : inputs}
                  </div>
                  <div className="row mt-4" dir="ltr">
                    <div className="OrdReceiverBtnCntnr">
                      <div className="col-3 text-left pl-0">
                        <Button
                          className="OrdReceiverBtn"
                          btnType="Success"
                          clicked={insertOrder}
                        >
                          ثبت سفارش
                        </Button>
                      </div>
                      <div className="col-3 text-left pl-0">
                        <Button
                          className="OrdReceiverBtn"
                          btnType="General"
                          clicked={addToContact}
                        >
                          ذخیره اطلاعات
                        </Button>
                      </div>
                      <div className="col-6 text-right pr-0">
                        <Button btnType="Back" clicked={backToMap}>
                          برگشت
                        </Button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </ContentForm>
          </div>
        </div>
      ) : (
        ""
      )}
      <Modal
        content={contactModal}
        ref={childRef}
        closePermission={true}
        closeModal={(event) => afterCloseModal(event)}
      />
      <Modal
        content={contactsListModal}
        ref={contactsRef}
        closePermission={true}
        closeModal={(event) => afterCloseModal(event)}
      />
      <Modal
        content={modalContent}
        ref={errorRef}
        closePermission={true}
        closeModal={(event) => afterCloseModal(event)}
      />
      <Modal
        content={modalContent}
        ref={lockerRef}
        closePermission={true}
        closeModal={(event) => afterCloseModal(event)}
      />
    </div>
  );
};

export default Receiver;
