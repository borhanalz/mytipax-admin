import React, { useEffect, useRef, useState } from "react";
import Map from "../../UI/Map/Map";
import Input from "../../UI/Input/Input";
import { Row, Col } from "reactstrap";
import Button from "../../UI/Button/Button";
import "./Sender.css";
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

const Sender = (props) => {
  const [order, setOrder] = useState([]);
  const [parcels, setParcels] = useState([]);
  const [options, setOptions] = useState([]);
  const [originCities, setOriginCities] = useState([]);
  const [optionId, setOptionId] = useState("");
  const [origins, setOrigins] = useState([]);
  const [origin, setOrigin] = useState([]);
  const [loading, setLoading] = useState(false);
  const [showMap, setShowMap] = useState(true);
  const [showInfo, setShowInfo] = useState(false);
  const [changed, setChanged] = useState(false);
  const [submitedForm, setSubmitedForm] = useState(false);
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
  const [invalidForm, setInvalidForm] = React.useState(false);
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
  const [sender, setSender] = React.useState({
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

  useEffect(() => {
    setLoading(true);
    const orderIdURL = new URLSearchParams(window.location.search).get(
      "orderId"
    );
    const optIdURL = new URLSearchParams(window.location.search).get(
      "optionId"
    );
    const orderURL = new URLSearchParams(window.location.search).get("order");
    let voiceOrderIdURL = "";
    if (orderURL != null && orderURL != "") {
      const sndr = sender;
      sndr.name.value = JSON.parse(orderURL).senderName;
      sndr.lastName.value = JSON.parse(orderURL).senderLastName;
      sndr.cellNumber.value = JSON.parse(orderURL).senderCellNumber;
      sndr.nationalId.value = JSON.parse(orderURL).senderNationalId;
      sndr.address.value = JSON.parse(orderURL).originText;
      sndr.addressDetail.value = JSON.parse(orderURL).originTextDetail;
      sndr.plate.value = JSON.parse(orderURL).originNo;
      sndr.floor.value = JSON.parse(orderURL).originFloor;
      sndr.unit.value = JSON.parse(orderURL).originUnit;
      sndr.postalCode.value = JSON.parse(orderURL).originPostalCode;
      setSender(sndr);
      setOrderInfo(JSON.parse(orderURL));
      setOrigin(JSON.parse(orderURL).originCity);
      setVoiceOrderId(JSON.parse(orderURL).voiceOrderId);
      voiceOrderIdURL = JSON.parse(orderURL).voiceOrderId;
    }
    setOptionId(optIdURL);
    var raw = JSON.stringify({ order: { id: orderIdURL } });
    var inquiryUrl = "api/v1/orders/getOrderInfo";
    FetchData(raw, inquiryUrl)
      .then((response) => response.json())
      .then((result) => {
        setLoading(false);
        if (result.order !== undefined) {
          setOrder(result.order);
          setOptions(result.order.options);
          setParcels(result.order.parcels);
        }
      })
      .catch((error) => setLoading(false));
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
        setLoading(false);
      })
      .catch((error) => setLoading(false));
    var raw = JSON.stringify({ parentId: "1", type: "AC" });
    var originUrl = "api/v1/geonames/getOriginCities";
    FetchData(raw, originUrl)
      .then((res) => res.json())
      .then((rslt) => {
        setOriginCities(rslt.geoNames);
        let geoName = rslt.geoNames.filter(
          (g) =>
            g.id ===
            (JSON.parse(orderURL) != null &&
            JSON.parse(orderURL).originCity != null
              ? JSON.parse(orderURL).originCity.value
              : "")
        );
        if (
          JSON.parse(orderURL) != null &&
          JSON.parse(orderURL).originLat != null &&
          JSON.parse(orderURL).originLon != null
        ) {
          setLatitude(JSON.parse(orderURL).originLat);
          setLongitude(JSON.parse(orderURL).originLon);
        } else if (geoName != null && geoName.length != 0) {
          geoName = geoName[0];
          setLatitude(geoName.lat);
          setLongitude(geoName.lon);
        }
      })
      .catch((error) => setLoading(false));
  }, []);

  const inputchangeHandler = (event, name) => {
    let senderInfo = sender;
    senderInfo[name].value = event.target.value;
    senderInfo[name].valid = true;
    setSender(senderInfo);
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
        const senderInfo = sender;
        senderInfo.address.value = result.text;
        console.log(senderInfo);
        setSender(senderInfo);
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
        const senderInfo = sender;
        senderInfo.address.value = result.text;
        setSender(senderInfo);
      });
  };

  const addToContact = (event) => {
    let valid = true;
    const senderInfo = sender;
    for (let key in senderInfo) {
      if (!checkValidity(senderInfo[key].value, senderInfo[key].validation)) {
        senderInfo[key].valid = false;
        valid = false;
      }
    }
    if (valid) {
      const senderInfo = sender.name.value + " " + sender.lastName.value;
      setContactName(senderInfo);
      childRef.current.openModal();
    } else {
      setSender(senderInfo);
    }
  };

  const goToInfo = (event) => {
    setShowMap(false);
    setShowInfo(true);
  };

  const backToMap = (event) => {
    setShowInfo(false);
    setShowMap(true);
  };

  const formElementsArray = [];
  for (let key in sender) {
    formElementsArray.push({
      id: key,
      config: sender[key],
    });
  }

  const changeContactNameHandler = (event) => {
    setContactName(event.target.value);
  };

  const saveToContact = (event) => {
    const information = sender;
    const info = {
      contact: {
        addressFloor: information.floor.value,
        addressNo: information.plate.value,
        postalCode: information.postalCode.value,
        addressUnit: information.unit.value,
        cellNumber: information.cellNumber.value,
        cityId: origin.value,
        countryId: "1",
        displayName: contactName,
        lastName: information.lastName.value,
        lat: latitude,
        lon: longitude,
        name: information.name.value,
        nationalId: information.nationalId.value,
        postalCode: "",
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
    let senders = [...contacts];
    let selected = senders.filter((s) => s.id === id);
    const city = selected[0].cityId;
    const orgCities = originCities;
    let origin = orgCities.filter((o) => o.id === city);
    let valid = true;
    if (origin.length === 0) {
      valid = false;
      const contactList = (
        <div className="row justify-content-center">
          <div>شهر مورد نظر خارج از محدوده می باشد.</div>
        </div>
      );
      const content = <div className="ErrorModal">{contactList}</div>;
      setModalContent(content);
      contactsRef.current.closeModal();
      errorRef.current.openModal();
    } else {
      origin = { value: origin[0].id, label: origin[0].description };
    }
    if (valid) {
      let senderInfo = { ...sender };
      senderInfo.name.value = selected[0].name;
      senderInfo.lastName.value = selected[0].lastName;
      senderInfo.cellNumber.value = selected[0].cellNumber;
      senderInfo.nationalId.value = selected[0].nationalId;
      senderInfo.address.value = selected[0].text;
      senderInfo.plate.value = selected[0].addressNo;
      senderInfo.postalCode.value = selected[0].postalCode;
      senderInfo.floor.value = selected[0].addressFloor;
      senderInfo.unit.value = selected[0].addressUnit;
      senderInfo.addressDetail.value = selected[0].textDetail;
      senderInfo.name.valid = true;
      senderInfo.lastName.valid = true;
      senderInfo.cellNumber.valid = true;
      senderInfo.nationalId.valid = true;
      senderInfo.address.valid = true;
      senderInfo.plate.valid = true;
      senderInfo.postalCode.valid = true;
      senderInfo.floor.valid = true;
      senderInfo.unit.valid = true;
      senderInfo.addressDetail.valid = true;
      setSender(senderInfo);
      setOrigin(origin);
      setLatitude(selected[0].lat);
      setLongitude(selected[0].lon);
      contactsRef.current.closeModal();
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

  const showAllContacts = (event) => {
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

  const originChange = (selectedOption) => {
    const or = originCities.filter((o) => o.id === selectedOption.value)[0];
    setLatitude(or.lat);
    setLongitude(or.lon);
    var addressRaw = JSON.stringify({ lat: or.lat, lon: or.lon });
    var addressUrl = "api/v1/geonames/getLatLonDesc";
    FetchData(addressRaw, addressUrl)
      .then((response) => response.json())
      .then((result) => {
        const senderInfo = sender;
        sender.address.value = result.text;
        setOrigin(selectedOption);
        setSender(sender);
      });
  };

  const submitForm = (event) => {
    let valid = true;
    if (latitude == "" || longitude == "") {
      valid = false;
    }
    const senderInfo = sender;
    for (let key in senderInfo) {
      if (!checkValidity(senderInfo[key].value, senderInfo[key].validation)) {
        senderInfo[key].valid = false;
        valid = false;
        if (invalidForm) {
          setInvalidForm(false);
        } else {
          setInvalidForm(true);
        }
      }
    }
    if (!valid) {
      setSender(senderInfo);
    } else {
      const senderInfo = sender;
      const ordInfo = orderInfo;
      ordInfo.originLat = latitude;
      ordInfo.originLon = longitude;
      ordInfo.senderName = sender.name.value;
      ordInfo.senderLastName = sender.lastName.value;
      ordInfo.senderCellNumber = sender.cellNumber.value;
      ordInfo.senderNationalId = sender.nationalId.value;
      ordInfo.originText = sender.address.value;
      ordInfo.originTextDetail = sender.addressDetail.value;
      ordInfo.originNo = sender.plate.value;
      ordInfo.originFloor = sender.floor.value;
      ordInfo.originUnit = sender.unit.value;
      ordInfo.originPostalCode = sender.postalCode.value;
      setOrderInfo(ordInfo);
      setSubmitedForm(true);
    }
  };

  const afterCloseModal = (event) => {};

  const addressClass = "AddressClass";
  let inputs = (
    <div>
      <Row>
        {formElementsArray.map((formElement) => {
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
  let senderList = [...contacts.slice(0, 3)];
  let senders = senderList.map((s) => {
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
  senders =
    contacts != null && contacts.length != 0 ? (
      <div>
        <div className="desk-fav-cntcts" style={{ display: "flex" }}>
          {senders}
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
  // originCities
  let originList = [];
  originCities.map((origin) => {
    originList.push({
      value: origin.id,
      label: origin.description,
    });
  });
  const path = "/receiver" + "?order=" + JSON.stringify(orderInfo);
  const receiver = submitedForm ? <Redirect to={path} /> : "";
  return (
    <div>
      {receiver}
      {showMap ? (
        <div className="mb-2 mt-2">
          <Row className="w-100 justify-content-center">
            <div className="cntcts-city">
              <Row className="justify-content-center">
                <Col xs="4 small-ord-city">
                  <div className="col-md-12 mt-2 small-city-cntnr">
                    <Select
                      name="form-field-name"
                      value={origin}
                      placeholder="شهر مبدا"
                      options={originList}
                      onChange={originChange}
                      className="RegOrderSelectBox"
                    />
                  </div>
                </Col>
                <Col xs="8 small-ord-more-cntcs">
                  <div className="row float-left pl-5">
                    <div className="ContactCntnr">{senders}</div>
                  </div>
                </Col>
              </Row>
            </div>
          </Row>
        </div>
      ) : (
        ""
      )}
      {showMap ? (
        <div className="row justify-content-center">
          <div className="sender-map">
            <Map
              cityId={origin != null ? origin.label : ""}
              lat={latitude}
              lng={longitude}
              zoom={zoom}
              latLngChangeHandler={changeMapHandler}
              changeLocation={changeLocation}
            />
          </div>
        </div>
      ) : (
        ""
      )}
      {showMap ? (
        <div className="row justify-content-center mt-4">
          <Button btnType="Success" clicked={goToInfo}>
            ادامه
          </Button>
        </div>
      ) : (
        ""
      )}
      {showInfo ? (
        <div className="row justify-content-center">
          <div className="SenderMapCntnr">
            <Map
              className="ShowOrgDestMap"
              lat={latitude}
              lng={longitude}
              hasSearch={false}
              zoom="20"
            />
          </div>
        </div>
      ) : (
        ""
      )}
      {showInfo ? (
        <div className="row justify-content-center mt-4">
          <div className="SenderForm">
            <ContentForm>
              <HeaderForm text="اطلاعات فرستنده" />
              <div className="justify-content-center">
                <div className="Inputs">
                  <div className="row justify-content-center">{inputs}</div>
                  <div className="row mt-4" dir="ltr">
                    <div className="OrdSenderBtnCntnr">
                      <div className="col-3 text-left pl-0">
                        <Button
                          className="OrdSenderBtn"
                          btnType="Success"
                          clicked={submitForm}
                        >
                          ادامه
                        </Button>
                      </div>
                      <div className="col-3 text-left pl-0">
                        <Button
                          className="OrdSenderBtn"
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
    </div>
  );
};

export default Sender;
