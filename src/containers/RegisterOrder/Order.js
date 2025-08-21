import { faPhone, faUser } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import React, { Component } from "react";
import { Redirect } from "react-router-dom";
import { Col, Row } from "reactstrap";
import Contact from "../../components/Order/Contacts/Contact/Contact";
import ShowParcels from "../../components/Order/Options/ShowParcels/ShowParcels";
import Option from "../../components/Order/OrderOption/OrderOption";
import Receiver from "../../components/Order/Receiver/Receiver";
import Sender from "../../components/Order/Sender/Sender";
import Button from "../../components/UI/Button/Button";
import HeaderForm from "../../components/UI/HeaderForm/HeaderForm";
import Input from "../../components/UI/Input/Input";
import Map from "../../components/UI/Map/Map";
import Modal from "../../components/UI/Modal/Modal";
import Stepper from "../../components/UI/ProgressBar/Stepper";
import Select from "../../components/UI/Select/Select";
import Spinner from "../../components/UI/Spinner/Spinner";
import MainContent from "../../containers/MainContent/MainContent";
import FetchData from "../../shared/fetchData";
import { checkValidity } from "../../shared/utility";
import "./Order.css";

class Order extends Component {
  state = {
    parcel: [],
    sender: {
      latitude: 35.757563,
      longitude: 51.409974,
      zoom: "14",
      info: {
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
        cellnumber: {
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
      },
    },
    receiver: {
      latitude: 35.757563,
      longitude: 51.409974,
      zoom: "14",
      info: {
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
        cellnumber: {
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
      },
    },
    clickedBack: null,
    showParcels: false,
    showSenderMap: true,
    showSender: false,
    showReceiverMap: false,
    showReceiver: false,
    showServices: false,
    packageTypes: [],
    contacts: [],
    contactsModal: [],
    originCities: [],
    destinationCities: [],
    options: [],
    origin: "",
    destination: "",
    order: null,
    optionId: null,
    orderId: null,
    parcels: [],
    modalContent: "",
    step: 2,
    insertOrder: false,
    badInput: false,
    loading: true,
    contactSenderName: "",
    contactReceiverName: "",
    withoutDestLocation: false,
    searchSender: {
      text: {
        elementConfig: {
          type: "text",
          placeholder: "مخاطب خود را جستجو کنید",
        },
        value: "",
        valid: true,
        validation: "required",
      },
    },
    searchReceiver: {
      text: {
        elementConfig: {
          type: "text",
          placeholder: "مخاطب خود را جستجو کنید",
        },
        value: "",
        valid: true,
        validation: "required",
      },
    },
    token: "",
    voiceOrderId: "",
    voiceNumber: "",
  };

  componentDidMount() {
    const voiceOrderId = new URLSearchParams(window.location.search).get(
      "voiceOrderId"
    );
    var raw = JSON.stringify({
      voiceOrder: { id: voiceOrderId },
    });
    var url = "management/api/v1/orders/getVoiceOrderAccountToken";
    FetchData(raw, url)
      .then((response) => response.json())
      .then((result) => {
        this.setState({ token: result.token, voiceOrderId: voiceOrderId });
        const token = result.token;

        var raw = JSON.stringify({
          voiceOrder: { id: voiceOrderId },
          voiceOrderId: voiceOrderId,
        });
        var url = "api/v1/orders/getVoiceOrderInfo";
        FetchData(raw, url)
          .then((response) => response.json())
          .then((result) => {
            this.setState({ voiceNumber: result.voiceOrder.voiceNumber });
          })

          .catch((error) => console.log(error));

        this.setState({ ...this.state, loading: true });
        const orderId = new URLSearchParams(window.location.search).get(
          "orderId"
        );
        const optId = new URLSearchParams(window.location.search).get(
          "optionId"
        );
        const step = new URLSearchParams(window.location.search).get("step");
        if (orderId === null || optId === null || token === null) {
          this.setState({ badInput: true });
        } else {
          this.setState({ optionId: optId });
          this.setState({ orderId: orderId });
          if (orderId !== null && orderId !== "") {
            var raw = JSON.stringify({
              order: { id: orderId },
            });
            var inquiryUrl = "api/v1/orders/getOrderInfo";
            FetchData(raw, inquiryUrl)
              .then((response) => response.json())
              .then((result) => {
                if (step !== null && step !== "") {
                  const order = result.order;
                  const sender = this.state.sender;
                  sender.info.name.value = order.senderName;
                  sender.info.lastName.value = order.senderLastName;
                  sender.info.cellnumber.value = order.senderCellNumber;
                  sender.info.nationalId.value = order.senderNationalId;
                  sender.info.address.value = order.originText;
                  sender.info.addressDetail.value = order.originTextDetail;
                  sender.info.plate.value = order.originNo;
                  sender.info.postalCode.value = order.originPostalCode;
                  sender.info.floor.value = order.originFloor;
                  sender.info.unit.value = order.originUnit;
                  sender.latitude = order.originLat;
                  sender.longitude = order.originLon;
                  const receiver = this.state.receiver;
                  receiver.info.name.value = order.receiverName;
                  receiver.info.lastName.value = order.receiverLastName;
                  receiver.info.cellnumber.value = order.receiverCellNumber;
                  receiver.info.nationalId.value = order.receiverNationalId;
                  receiver.info.address.value = order.destinationText;
                  receiver.info.addressDetail.value =
                    order.destinationTextDetail;
                  receiver.info.plate.value = order.destinationNo;
                  receiver.info.postalCode.value = order.destinationpostalCode;
                  receiver.info.floor.value = order.destinationFloor;
                  receiver.info.unit.value = order.destinationUnit;
                  receiver.latitude = order.destinationLat;
                  receiver.longitude = order.destinationLon;
                  this.setState({ sender: sender, receiver: receiver });
                }
                this.setState({ order: result.order });
                // origin
                var raw = JSON.stringify({
                  parentId: "1",
                  type: "AC",
                });
                var originUrl = "api/v1/geonames/getOriginCities";
                FetchData(raw, originUrl)
                  .then((res) => res.json())
                  .then((rslt) => {
                    this.setState({ originCities: rslt.geoNames });
                    if (result.status === 0) {
                      const org = rslt.geoNames.filter(
                        (o) => o.id === result.order.originCity
                      );
                      org.map((o) => {
                        const sender = this.state.sender;
                        if (step === "" || step === null) {
                          sender.latitude = o.lat;
                          sender.longitude = o.lon;
                        }
                        this.setState({
                          origin: {
                            value: o.id,
                            label: o.description,
                          },
                          sender: sender,
                        });
                      });
                    }
                  });
                if (
                  result.order.originLat !== "" &&
                  result.order.originLat != null
                ) {
                  if (step === "" || step === null) {
                    const sender = this.state.sender;
                    let latitude = sender.latitude;
                    latitude = result.order.originLat;
                    this.setState({ sender });
                  }
                }
                if (
                  result.order.originLon !== "" &&
                  result.order.originLon != null
                ) {
                  if (step === "" || step === null) {
                    const sender = this.state.sender;
                    let longitude = sender.longitude;
                    longitude = result.order.originLon;
                    this.setState({ sender });
                  }
                }
                /////////////

                // destination
                var raw = JSON.stringify({
                  parentId: "1",
                  type: "AC",
                });
                var destinationUrl = "api/v1/geonames/getDestinationCities";
                FetchData(raw, destinationUrl)
                  .then((res) => res.json())
                  .then((rslt) => {
                    this.setState({ destinationCities: rslt.geoNames });
                    if (result.status === 0) {
                      const org = rslt.geoNames.filter(
                        (o) => o.id === result.order.destinationCity
                      );
                      org.map((o) => {
                        const receiver = this.state.receiver;
                        if (step === "" || step === null) {
                          receiver.latitude = o.lat;
                          receiver.longitude = o.lon;
                        }
                        this.setState({
                          destination: {
                            value: o.id,
                            label: o.description,
                          },
                          receiver: receiver,
                        });
                      });
                    }
                  });
                if (
                  result.order.destinationLat !== "" &&
                  result.order.destinationLat != null
                ) {
                  if (step === "" || step === null) {
                    const receiver = this.state.receiver;
                    let latitude = receiver.latitude;
                    latitude = result.order.destinationLat;
                    this.setState({ receiver });
                  }
                }
                if (
                  result.order.destinationLon !== "" &&
                  result.order.destinationLon != null
                ) {
                  if (step === "" || step === null) {
                    const receiver = this.state.receiver;
                    let longitude = receiver.longitude;
                    longitude = result.order.destinationLon;
                    this.setState({ receiver });
                  }
                }
                /////////
                this.setState({ options: result.order.options });
                this.setState({ parcels: result.order.parcels });

                var addressRaw = JSON.stringify({
                  lat: this.state.sender.latitude,
                  lon: this.state.sender.longitude,
                });
                var addressUrl = "api/v1/geonames/getLatLonDesc";
                FetchData(addressRaw, addressUrl)
                  .then((response) => response.json())
                  .then((result) => {
                    const sender = this.state.sender;
                    sender.info.address.value = result.text;
                    this.setState({ sender: sender });
                  });
              });

            if (step !== null && step !== "") {
              if (step == 2) {
                this.setState({
                  showParcels: false,
                  showSenderMap: true,
                  showSender: false,
                  showReceiverMap: false,
                  showReceiver: false,
                  showServices: false,
                });
              } else if (step == 3) {
                this.setState({
                  showParcels: false,
                  showSenderMap: false,
                  showSender: false,
                  showReceiverMap: true,
                  showReceiver: false,
                  showServices: false,
                  step: 3,
                });
                this.refs.stepper.goToReceiver(3);
              }
            }
          }
        }

        var cntctRaw = JSON.stringify({ token: token,  });
        var cntctUrl = "api/v1/contacts/getContacts";
        FetchData(cntctRaw, cntctUrl)
          .then((response) => response.json())
          .then((result) => {
            this.setState({
              contacts: result.contacts,
              contactsModal: result.contacts,
              loading: false,
            });
          })
          .catch((error) => console.log(error));
      })
      .catch((error) => console.log(error));
    window.scrollTo(0, 0);
  }

  inputchangeHandler = (event, id, name) => {
    const { parcel } = this.state;
    let parcelInfo = { ...parcel[id] };
    if (
      checkValidity(event.target.value, parcelInfo.parcelInfo[name].validation)
    ) {
      parcelInfo.parcelInfo[name].value = event.target.value;
      parcelInfo.parcelInfo[name].valid = true;
    } else {
      parcelInfo.parcelInfo[name].valid = false;
    }
    parcel[id] = parcelInfo;
    this.setState({ parcel });
  };

  senderInputchangeHandler = (event, name) => {
    let sender = this.state.sender;
    let senderInfo = sender.info;
    senderInfo[name].value = event.target.value;
    senderInfo[name].valid = true;
    sender.info = senderInfo;
    this.setState({ sender });
  };

  receiverInputchangeHandler = (event, name) => {
    let receiver = this.state.receiver;
    let receiverInfo = receiver.info;
    receiverInfo[name].value = event.target.value;
    receiverInfo[name].valid = true;
    receiver.info = receiverInfo;
    this.setState({ receiver });
  };

  inputSearchSenderHandler = (event, name) => {
    let searchSender = this.state.searchSender;
    searchSender[name].value = event.target.value;
    this.setState({ searchSender });
    const token = this.state.token;
    var url = "api/v1/contacts/searchContacts";
    var raw = JSON.stringify({
      o: "string",
      ob: "string",
      pl: "10",
      pn: "1",
      searchText1: event.target.value,
      token: token,
    });
    FetchData(raw, url)
      .then((response) => response.json())
      .then((result) => {
        this.setState({ contactsModal: result.contacts });
      });
  };

  inputSearchReceiverHandler = (event, name) => {
    let searchReceiver = this.state.searchReceiver;
    searchReceiver[name].value = event.target.value;
    this.setState({ searchReceiver });
    const token = this.state.token;
    var url = "api/v1/contacts/searchContacts";
    var raw = JSON.stringify({
      o: "string",
      ob: "string",
      pl: "10",
      pn: "1",
      searchText1: event.target.value,
      token: token,
    });
    FetchData(raw, url)
      .then((response) => response.json())
      .then((result) => {
        this.setState({ contactsModal: result.contacts });
      });
  };

  changeParcelType = (event, id) => {
    let parcels = [...this.state.parcels];
    let parcel = { ...parcels[id] };
    parcel.parcelType = event.target.value;
    if (event.target.value === "envelope") {
      const inf = Object.values(Object.values(parcel.parcelInfo));
      let info = inf.filter((item) => item.envelope === false);
      const ii = Object.values(info).map((i) => {
        i.show = false;
      });
    } else if (event.target.value === "parcel") {
      const inf = Object.values(Object.values(parcel.parcelInfo));
      let info = inf.filter((item) => item.parcel === true);
      const ii = Object.values(info).map((i) => {
        i.show = true;
      });
    }
    parcels[id] = parcel;
    this.setState({ parcels });
  };

  goToSenderInfo = (event) => {
    this.setState({ showSender: true, showSenderMap: false });
    window.scrollTo(0, 0);
  };
  backToSenderMap = (event) => {
    const sender = this.state.sender;
    const senderInfo = sender.info;
    for (let key in senderInfo) {
      senderInfo[key].valid = true;
    }
    this.setState({ sender: sender, showSender: false, showSenderMap: true });
    window.scrollTo(0, 0);
  };

  goToReceiverMap = (event) => {
    let valid = true;
    const sender = this.state.sender;
    const senderInfo = sender.info;

    for (let key in senderInfo) {
      if (!checkValidity(senderInfo[key].value, senderInfo[key].validation)) {
        senderInfo[key].valid = false;
        valid = false;
      }
    }

    if (!valid) {
      this.setState({ sender });
    } else {
      this.refs.stepper.goToReceiver(3);
      this.setState({
        step: 3,
        showReceiverMap: true,
        showReceiver: false,
        showSender: false,
      });
    }
    window.scrollTo(0, 0);
  };
  goToReceiverInfo = (event) => {
    this.setState({
      withoutDestLocation: false,
      showReceiver: true,
      showReceiverMap: false,
      showSender: false,
    });
    window.scrollTo(0, 0);
  };
  setWithoutDestLocation = (event) => {
    const receiver = this.state.receiver;
    if (receiver.info.name.value == "") {
      receiver.info.address.value = "";
      receiver.info.address.elementConfig.readOnly = false;
    }
    this.setState({
      withoutDestLocation: true,
      showReceiver: true,
      showReceiverMap: false,
      showSender: false,
      receiver: receiver,
    });
    window.scrollTo(0, 0);
  };
  backToReceiverMap = (event) => {
    const receiver = this.state.receiver;
    const receiverInfo = receiver.info;
    for (let key in receiverInfo) {
      receiverInfo[key].valid = true;
    }
    this.setState({
      receiver: receiver,
      showReceiver: false,
      showReceiverMap: true,
      showSender: false,
    });
    window.scrollTo(0, 0);
  };

  insertOrder = (event) => {
    this.setState({ ...this.state, loading: true });
    const parcels = this.state.parcels;
    for (let key in parcels) {
      parcels[key].id = "";
    }
    let valid = true;
    const sender = this.state.sender;
    const senderInfo = sender.info;
    for (let key in senderInfo) {
      if (senderInfo[key].value == "") {
        senderInfo[key].valid = false;
        valid = false;
      }
    }
    const receiver = this.state.receiver;
    const receiverInfo = receiver.info;
    for (let key in receiverInfo) {
      if (
        !checkValidity(receiverInfo[key].value, receiverInfo[key].validation)
      ) {
        receiverInfo[key].valid = false;
        valid = false;
      }
    }
    if (!valid) {
      this.setState({ sender: sender, receiver: receiver });
    } else {
      // parcel
      const states = this.state;
      const token = this.state.token;
      const originLat = states.sender.latitude.toString();
      const originLon = states.sender.longitude.toString();

      var OrgLatLonRaw = JSON.stringify({
        lat: originLat,
        lon: originLon,
        token: token,
      });
      var orgLatLonUrl = "api/v1/geonames/isOriginLatLonOk";
      let hasError = false;

      FetchData(OrgLatLonRaw, orgLatLonUrl)
        .then((response) => response.json())
        .then((result) => {
          if (result.message === "INVALID_LOCATION") {
            const content = (
              <div className="row justify-content-center">
                <div className="ErrorModal">
                  متناسب با مختصات فرستنده سرویسی یافت نشد
                </div>
              </div>
            );

            this.setState({ modalContent: content });
            this.refs.orderChild.openModal();
            hasError = true;
          }
        });
      const destinationLat = states.receiver.latitude.toString();
      const destinationLon = states.receiver.longitude.toString();
      if (!this.state.withoutDestLocation) {
        var destLatLonRaw = JSON.stringify({
          lat: destinationLat,
          lat: destinationLat,
          lon: destinationLon,
          token: token,
        });
        var destLatLonUrl = "api/v1/geonames/isDestinationLatLonOk";

        FetchData(destLatLonRaw, destLatLonUrl)
          .then((response) => response.json())
          .then((result) => {
            if (result.message === "INVALID_LOCATION") {
              const content = (
                <div className="row justify-content-center">
                  <div className="ErrorModal">
                    متناسب با مختصات گیرنده سرویسی یافت نشد
                  </div>
                </div>
              );
              this.setState({ modalContent: content });
              this.refs.orderChild.openModal();
              hasError = true;
            }
          })
          .catch((error) => console.log("error", error));
      }
      if (hasError) {
        this.setState({ loading: false });
      } else {
        const order = {
          destinationCity: states.destination.value,
          destinationLat: destinationLat,
          destinationLon: destinationLon,
          destinationFloor: states.receiver.info.floor.value,
          destinationNo: states.receiver.info.plate.value,
          destinationPostalCode: states.receiver.info.postalCode.value,
          destinationText: states.receiver.info.address.value,
          destinationTextDetail: states.receiver.info.addressDetail.value,
          destinationUnit: states.receiver.info.unit.value,
          originCity: states.origin.value,
          originFloor: states.sender.info.floor.value,
          originLat: originLat,
          originLon: originLon,
          originNo: states.sender.info.plate.value,
          originPostalCode: states.sender.info.postalCode.value,
          originText: states.sender.info.address.value,
          originTextDetail: states.sender.info.addressDetail.value,
          originUnit: states.sender.info.unit.value,
          parcels: parcels,
          receiverCellNumber: states.receiver.info.cellnumber.value,
          receiverLastName: states.receiver.info.lastName.value,
          receiverName: states.receiver.info.name.value,
          receiverNationalId: states.receiver.info.nationalId.value,
          senderCellNumber: states.sender.info.cellnumber.value,
          senderLastName: states.sender.info.lastName.value,
          senderName: states.sender.info.name.value,
          senderNationalId: states.sender.info.nationalId.value,
          voiceNumber: this.state.voiceNumber,
        };
        var raw = JSON.stringify({
          order: order,
          token: token,
        });
        var url = "api/v1/orders/insertOrder";
        FetchData(raw, url)
          .then((response) => response.json())
          .then((result) => {
            const optionId = this.state.optionId;
            if (result.status === 0) {
              this.setState({
                orderId: result.order.id,
                insertOrder: true,
                step: 4,
              });
              this.setState({ loading: false });
            } else {
              const content = (
                <div className="row justify-content-center">
                  <div className="ErrorModal">
                    متناسب با اطلاعات شما سرویسی یافت نشد
                  </div>
                </div>
              );
              this.setState({ modalContent: content });
              this.refs.orderChild.openModal();
              hasError = true;
              this.setState({ loading: false });
            }
          })
          .catch((error) => this.setState({ loading: false }));
      }
    }
  };

  changeSenderMapHandler = (event) => {
    let lat = event.target.getCenter().lat;
    let lng = event.target.getCenter().lng;
    let zoom = event.target.getZoom();
    let sender = this.state.sender;
    sender.latitude = lat;
    sender.longitude = lng;
    sender.zoom = zoom;
    var addressRaw = JSON.stringify({ lat: lat, lon: lng,  });
    var addressUrl = "api/v1/geonames/getLatLonDesc";
    FetchData(addressRaw, addressUrl)
      .then((response) => response.json())
      .then((result) => {
        const sender = this.state.sender;
        sender.info.address.value = result.text;
        this.setState({ sender: sender });
      });

    this.setState({ sender });
  };
  changeSenderLocation = (lat, lng) => {
    let sender = this.state.sender;
    sender.latitude = lat;
    sender.longitude = lng;
    var addressRaw = JSON.stringify({ lat: lat, lon: lng,  });
    var addressUrl = "api/v1/geonames/getLatLonDesc";
    FetchData(addressRaw, addressUrl)
      .then((response) => response.json())
      .then((result) => {
        const sender = this.state.sender;
        sender.info.address.value = result.text;
        this.setState({ sender: sender });
      });
    this.setState({ sender });
  };
  changeReceiverMapHandler = (event) => {
    let lat = event.target.getCenter().lat;
    let lng = event.target.getCenter().lng;
    let zoom = event.target.getZoom();
    let receiver = this.state.receiver;
    receiver.latitude = lat;
    receiver.longitude = lng;
    receiver.zoom = zoom;
    var addressRaw = JSON.stringify({ lat: lat, lon: lng,  });
    var addressUrl = "api/v1/geonames/getLatLonDesc";
    FetchData(addressRaw, addressUrl)
      .then((response) => response.json())
      .then((result) => {
        receiver.info.address.value = result.text;
      });
    this.setState({ receiver });
  };

  changeReceiverLocation = (lat, lng) => {
    let receiver = this.state.receiver;
    receiver.latitude = lat;
    receiver.longitude = lng;
    var addressRaw = JSON.stringify({ lat: lat, lon: lng,  });
    var addressUrl = "api/v1/geonames/getLatLonDesc";
    FetchData(addressRaw, addressUrl)
      .then((response) => response.json())
      .then((result) => {
        receiver.info.address.value = result.text;
      });
    this.setState({ receiver });
  };

  addParcelToOrder = (event) => {
    let orderParcels = [...this.state.orderParcels];
    let parcel = { ...this.state.parcel[0] };
    let parcels = [...this.state.parcel];
    let valid = true;
    parcels.map((p) => {
      for (let key in p.parcelInfo) {
        if (
          p.parcelInfo[key].show === true &&
          !checkValidity(p.parcelInfo[key].value, p.parcelInfo[key].validation)
        ) {
          valid = false;
          p.parcelInfo[key].valid = false;
        }
      }
      this.setState({ p });
    });
    if (valid) {
      let lastIndex = 1;
      let newParcel = {
        index: 1,
        parcelType: parcel.parcelType,
        count: parcel.parcelInfo.count.value,
        weight: parcel.parcelInfo.weight.value,
        length: parcel.parcelInfo.length.value,
        width: parcel.parcelInfo.width.value,
        height: parcel.parcelInfo.height.value,
        value: parcel.parcelInfo.value.value,
      };
      const lastParcel = this.state.orderParcels.map((parcel) => {
        if (parcel.index > lastIndex) {
          lastIndex = parcel.index;
        }
      });
      newParcel.index = lastIndex + 1;
      orderParcels = [...orderParcels, newParcel];
      this.setState({ orderParcels });
    }
  };

  changeParcelTypeToParcel = () => {
    let parcels = [...this.state.parcel];
    parcels.map((parcel) => {
      for (let key in parcel.parcelInfo) {
        parcel.parcelInfo[key].valid = true;
        parcel.parcelInfo[key].value = "";
      }
      parcel.parcelType = "parcel";
      parcels[parcel] = parcel;
      const inf = Object.values(Object.values(parcel.parcelInfo));
      let info = inf.filter((item) => item.parcel === true);
      const ii = Object.values(info).map((i) => {
        i.show = true;
      });
    });
    this.setState({ parcel: parcels });
  };

  changeParcelTypeToEnvelope = () => {
    let parcels = [...this.state.parcel];
    parcels.map((parcel) => {
      for (let key in parcel.parcelInfo) {
        parcel.parcelInfo[key].valid = true;
        parcel.parcelInfo[key].value = "";
      }
      parcel.parcelType = "envelope";
      parcels[parcel] = parcel;
      const inf = Object.values(Object.values(parcel.parcelInfo));
      let info = inf.filter((item) => item.envelope === false);
      const ii = Object.values(info).map((i) => {
        i.show = false;
      });
    });
    this.setState({ parcel: parcels });
  };

  chooseSender = (id) => {
    let senders = [...this.state.contacts];
    let selected = senders.filter((s) => s.id === id);
    const city = selected[0].cityId;
    const originCities = this.state.originCities;
    let origin = originCities.filter((o) => o.id === city);
    let valid = true;
    if (origin.length === 0) {
      valid = false;
      const contacts = (
        <div className="row justify-content-center">
          <div>شهر مورد نظر خارج از محدوده می باشد.</div>
        </div>
      );
      const content = <div className="ErrorModal">{contacts}</div>;
      this.setState({ modalContent: content });
      this.refs.senderChildError.openModal();
    } else {
      origin = { value: origin[0].id, label: origin[0].description };
    }
    if (valid) {
      let sender = { ...this.state.sender };
      sender.info.name.value = selected[0].name;
      sender.info.lastName.value = selected[0].lastName;
      sender.info.cellnumber.value = selected[0].cellNumber;
      sender.info.nationalId.value = selected[0].nationalId;
      sender.info.address.value = selected[0].text;
      sender.info.plate.value = selected[0].addressNo;
      sender.info.postalCode.value = selected[0].postalCode;
      sender.info.floor.value = selected[0].addressFloor;
      sender.info.unit.value = selected[0].addressUnit;
      sender.info.addressDetail.value = selected[0].textDetail;
      sender.info.name.valid = true;
      sender.info.lastName.valid = true;
      sender.info.cellnumber.valid = true;
      sender.info.nationalId.valid = true;
      sender.info.address.valid = true;
      sender.info.plate.valid = true;
      sender.info.postalCode.valid = true;
      sender.info.floor.valid = true;
      sender.info.unit.valid = true;
      sender.info.addressDetail.valid = true;
      sender.latitude = selected[0].lat;
      sender.longitude = selected[0].lon;
      this.setState({ sender: sender, origin: origin });
    }
  };

  chooseReceiver = (id) => {
    let receivers = [...this.state.contacts];
    let selected = receivers.filter((r) => r.id === id);
    let valid = true;
    const city = selected[0].cityId;
    const destinationCities = this.state.destinationCities;
    let destination = destinationCities.filter((o) => o.id === city);
    if (destination.length === 0) {
      valid = false;
      const contacts = (
        <div className="row justify-content-center">
          <div>شهر مورد نظر خارج از محدوده می باشد.</div>
        </div>
      );
      const content = <div className="ErrorModal">{contacts}</div>;
      this.setState({ modalContent: content });
      this.refs.receiverChildError.openModal();
    } else {
      destination = {
        value: destination[0].id,
        label: destination[0].description,
      };
    }
    if (valid) {
      let receiver = { ...this.state.receiver };
      receiver.info.name.value = selected[0].name;
      receiver.info.lastName.value = selected[0].lastName;
      receiver.info.cellnumber.value = selected[0].cellNumber;
      receiver.info.nationalId.value = selected[0].nationalId;
      receiver.info.address.value = selected[0].text;
      receiver.info.plate.value = selected[0].addressNo;
      receiver.info.postalCode.value = selected[0].postalCode;
      receiver.info.floor.value = selected[0].addressFloor;
      receiver.info.unit.value = selected[0].addressUnit;
      receiver.info.addressDetail.value = selected[0].textDetail;
      receiver.info.name.valid = true;
      receiver.info.lastName.valid = true;
      receiver.info.cellnumber.valid = true;
      receiver.info.nationalId.valid = true;
      receiver.info.address.valid = true;
      receiver.info.plate.valid = true;
      receiver.info.postalCode.valid = true;
      receiver.info.floor.valid = true;
      receiver.info.unit.valid = true;
      receiver.info.addressDetail.valid = true;
      receiver.latitude = selected[0].lat;
      receiver.longitude = selected[0].lon;
      this.setState({ receiver: receiver, destination: destination });
    }
  };

  originChange = (selectedOption) => {
    const or = this.state.originCities.filter(
      (o) => o.id === selectedOption.value
    )[0];
    const sender = this.state.sender;
    sender.latitude = or.lat;
    sender.longitude = or.lon;
    var addressRaw = JSON.stringify({
      lat: or.lat,
      lon: or.lon,
    });
    var addressUrl = "api/v1/geonames/getLatLonDesc";
    FetchData(addressRaw, addressUrl)
      .then((response) => response.json())
      .then((result) => {
        sender.info.address.value = result.text;
      });
    this.setState({ origin: selectedOption, sender: sender });
  };

  destinationChange = (selectedOption) => {
    const or = this.state.destinationCities.filter(
      (o) => o.id === selectedOption.value
    )[0];
    const receiver = this.state.receiver;
    receiver.latitude = or.lat;
    receiver.longitude = or.lon;
    var addressRaw = JSON.stringify({
      lat: or.lat,
      lon: or.lon,
    });
    var addressUrl = "api/v1/geonames/getLatLonDesc";
    FetchData(addressRaw, addressUrl)
      .then((response) => response.json())
      .then((result) => {
        receiver.info.address.value = result.text;
      });
    this.setState({ destination: selectedOption, receiver: receiver });
  };

  afterCloseModal = () => {};

  chooseSenderContact = (event, id) => {
    this.refs.senderChild.closeModal();
    this.chooseSender(id);
  };

  chooseReceiverContact = (event, id) => {
    this.refs.receiverChild.closeModal();
    this.chooseReceiver(id);
  };

  showAllSenderContacts = () => {
    const token = this.state.token;
    var cntctRaw = JSON.stringify({ token: token,  });
    var cntctUrl = "api/v1/contacts/getContacts";
    FetchData(cntctRaw, cntctUrl)
      .then((response) => response.json())
      .then((result) => {
        this.setState({ contactsModal: result.contacts });
      });
    this.refs.senderChild.openModal();
  };

  showAllReceiverContacts = () => {
    const token = this.state.token;
    var cntctRaw = JSON.stringify({ token: token,  });
    var cntctUrl = "api/v1/contacts/getContacts";
    FetchData(cntctRaw, cntctUrl)
      .then((response) => response.json())
      .then((result) => {
        this.setState({ contactsModal: result.contacts });
      });
    this.refs.receiverChild.openModal();
  };

  stepBackHandler = (index) => {
    this.setState({ clickedBack: index });
  };

  backToSender = (event) => {
    this.setState({
      showParcels: false,
      showSenderMap: true,
      showSender: false,
      showReceiverMap: false,
      showReceiver: false,
      showServices: false,
      clickedBack: null,
    });
  };

  addSenderToContact = (event) => {
    let valid = true;
    const sender = this.state.sender;
    const senderInfo = sender.info;
    for (let key in senderInfo) {
      if (!checkValidity(senderInfo[key].value, senderInfo[key].validation)) {
        senderInfo[key].valid = false;
        valid = false;
      }
    }
    if (valid) {
      const sender =
        this.state.sender.info.name.value +
        " " +
        this.state.sender.info.lastName.value;
      this.setState({ contactSenderName: sender });
      this.refs.contactChild.openModal();
    } else {
      this.setState({ sender: sender });
    }
  };

  saveSenderToContact = (event) => {
    const token = this.state.token;
    const information = this.state.sender.info;
    const info = {
      contact: {
        addressFloor: information.floor.value,
        addressNo: information.plate.value,
        postalCode: information.postalCode.value,
        addressUnit: information.unit.value,
        cellNumber: information.cellnumber.value,
        cityId: this.state.origin.value,
        countryId: "1",
        displayName: this.state.contactSenderName,
        lastName: information.lastName.value,
        lat: this.state.sender.latitude,
        lon: this.state.sender.longitude,
        name: information.name.value,
        nationalId: information.nationalId.value,
        postalCode: "",
        text: information.address.value,
        textDetail: information.addressDetail.value,
      },
      token: token,
    };

    var raw = JSON.stringify(info);
    var url = "api/v1/contacts/insertContact";
    FetchData(raw, url)
      .then((response) => response.json())
      .then((result) => {
        this.refs.contactChild.closeModal();
      })
      .catch((error) => console.log("error", error));
  };

  changeContactSenderNameHandler = (event) => {
    this.setState({ contactSenderName: event.target.value });
  };

  changeContactReceiverNameHandler = (event) => {
    this.setState({ contactReceiverName: event.target.value });
  };

  addReceiverToContact = (event) => {
    let valid = true;
    const receiver = this.state.receiver;
    const receiverInfo = receiver.info;
    for (let key in receiverInfo) {
      if (
        !checkValidity(receiverInfo[key].value, receiverInfo[key].validation)
      ) {
        receiverInfo[key].valid = false;
        valid = false;
      }
    }
    if (valid) {
      const receiver =
        this.state.receiver.info.name.value +
        " " +
        this.state.receiver.info.lastName.value;
      this.setState({ contactReceiverName: receiver });
      this.refs.contactRChild.openModal();
    } else {
      this.setState({ receiver: receiver });
    }
  };

  saveReceiverToContact = (event) => {
    const token = this.state.token;
    const information = this.state.receiver.info;
    const info = {
      contact: {
        addressFloor: information.floor.value,
        addressNo: information.plate.value,
        postalCode: information.postalCode.value,
        addressUnit: information.unit.value,
        cellNumber: information.cellnumber.value,
        cityId: this.state.destination.value,
        countryId: "1",
        displayName: this.state.contactReceiverName,
        lastName: information.lastName.value,
        lat: this.state.receiver.latitude,
        lon: this.state.receiver.longitude,
        name: information.name.value,
        nationalId: information.nationalId.value,
        postalCode: "",
        text: information.address.value,
        textDetail: information.addressDetail.value,
      },
      token: token,
    };

    var raw = JSON.stringify(info);
    var url = "api/v1/contacts/insertContact";
    FetchData(raw, url)
      .then((response) => response.json())
      .then((result) => {
        this.refs.contactRChild.closeModal();
      })
      .catch((error) => console.log("error", error));
  };

  render() {
    const senderContacts = this.state.contactsModal.map((c) => {
      let cId = c.id;
      return (
        <div key={c.id}>
          <div className="row justify-content-center p-4">
            <div
              className="AllContacts"
              onClick={(event, cId) => this.chooseSenderContact(event, c.id)}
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
    });
    const cSearchElementsArray = [];
    for (let key in this.state.searchSender) {
      cSearchElementsArray.push({
        id: key,
        config: this.state.searchSender[key],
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
            changed={(event) =>
              this.inputSearchSenderHandler(event, formElement.id)
            }
          />
        </div>
      );
    });
    const rSearchElementsArray = [];
    for (let key in this.state.searchReceiver) {
      rSearchElementsArray.push({
        id: key,
        config: this.state.searchReceiver[key],
      });
    }
    const senderModalContent = (
      <div className="Modal">
        {form}
        {senderContacts}
      </div>
    );
    const receiverContacts = this.state.contactsModal.map((c) => {
      let cId = c.id;
      return (
        <div key={c.id}>
          <div className="row justify-content-center p-4">
            <div
              className="AllContacts"
              onClick={(event, cId) => this.chooseReceiverContact(event, c.id)}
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
    });
    let receiverForm = rSearchElementsArray.map((formElement) => {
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
            changed={(event) =>
              this.inputSearchReceiverHandler(event, formElement.id)
            }
          />
        </div>
      );
    });
    const receiverModalContent = (
      <div className="Modal">
        {receiverForm}
        {receiverContacts}
      </div>
    );
    let orderOption = "";
    let badInput = "";
    let optionType = "";
    if (this.state.optionId !== null) {
      optionType = this.state.options.filter(
        (o) => o.id === this.state.optionId
      );
      if (optionType.length !== 0) {
        optionType = optionType[0].type;
      }
    }

    const senderContactModal = (
      <div className="ContactModal">
        <div className="row justify-content-center">
          لطفا نام مخاطب خود را وارد کنید
        </div>
        <div className="row justify-content-center mt-4">
          <input
            className="ContactName"
            value={this.state.contactSenderName}
            onChange={this.changeContactSenderNameHandler}
          />
        </div>
        <div className="row justify-content-center mt-4">
          <Button btnType="Success" clicked={this.saveSenderToContact}>
            ثبت
          </Button>
        </div>
      </div>
    );

    const receiverContactModal = (
      <div className="ContactModal">
        <div className="row justify-content-center">
          لطفا نام مخاطب خود را وارد کنید
        </div>
        <div className="row justify-content-center mt-4">
          <input
            className="ContactName"
            value={this.state.contactReceiverName}
            onChange={this.changeContactReceiverNameHandler}
          />
        </div>
        <div className="row justify-content-center mt-4">
          <Button btnType="Success" clicked={this.saveReceiverToContact}>
            ثبت
          </Button>
        </div>
      </div>
    );

    if (this.state.insertOrder) {
      const path =
        "ORDER-OPTION" +
        "?orderId=" +
        this.state.orderId +
        "&optionId=" +
        this.state.optionId +
        "&type=" +
        optionType +
        "&voiceOrderId=" +
        this.state.voiceOrderId;
      orderOption = <Redirect to={path} component={Option} />;
    }
    if (this.state.badInput) {
      const path = "/";
      badInput = <Redirect to={path} component={MainContent} />;
    }
    const fadeIn = "fadeIn";
    const fadeOut = "fadeOut";
    const parcelsClass = this.state.showParcels ? fadeIn : fadeOut;
    const senderMapClass = this.state.showSenderMap ? fadeIn : fadeOut;
    const receiverMapClass = this.state.showReceiverMap ? fadeIn : fadeOut;
    const senderClass = this.state.showSender ? fadeIn : fadeOut;
    const receiverClass = this.state.showReceiver ? fadeIn : fadeOut;
    const servicesClass = this.state.showServices ? fadeIn : fadeOut;
    let sender = "";
    let receiver = "";
    if (this.state.contacts !== null && this.state.contacts !== []) {
      let senders = [...this.state.contacts.slice(0, 3)];
      sender = senders.map((s) => {
        const sId = s.id;
        return (
          <Contact
            key={sId}
            clicked={(sId) => this.chooseSender(s.id)}
            index={sId}
            info={s}
          />
        );
      });
    }
    if (this.state.contacts != null && this.state.contacts != []) {
      sender = (
        <div>
          <div className="desk-fav-cntcts" style={{ display: "flex" }}>
            {sender}
            <div onClick={this.showAllSenderContacts} className="MoreCntnr">
              <div className="More">بیشتر</div>
            </div>
          </div>
          <div className="small-fav-cntcts" style={{ display: "flex" }}>
            <div onClick={this.showAllSenderContacts} className="MoreCntnr">
              <div className="More">مخاطبین</div>
            </div>
          </div>
        </div>
      );
    }
    if (this.state.contacts !== null && this.state.contacts !== []) {
      let receivers = [...this.state.contacts.slice(0, 3)];
      receiver = receivers.map((r) => {
        const rId = r.id;
        return (
          <Contact
            key={rId}
            clicked={(rId) => this.chooseReceiver(r.id)}
            index={rId}
            info={r}
          />
        );
      });
    }
    if (this.state.contacts !== null && this.state.contacts !== []) {
      receiver = (
        <div>
          <div className="desk-fav-cntcts" style={{ display: "flex" }}>
            {receiver}
            <div onClick={this.showAllReceiverContacts} className="MoreCntnr">
              <div className="More">بیشتر</div>
            </div>
          </div>
          <div className="small-fav-cntcts" style={{ display: "flex" }}>
            <div onClick={this.showAllReceiverContacts} className="MoreCntnr">
              <div className="More">مخاطبین</div>
            </div>
          </div>
        </div>
      );
    }
    let parcelList = "";
    if (this.state.parcels !== null) {
      parcelList = this.state.parcels.map((parcel) => {
        return <ShowParcels key={parcel.id} {...parcel} />;
      });
    }
    // originCities
    let originList = [];
    this.state.originCities.map((origin) => {
      originList.push({
        value: origin.id,
        label: origin.description,
      });
    });
    // destinationCities
    let destinationList = [];
    this.state.destinationCities.map((origin) => {
      destinationList.push({
        value: origin.id,
        label: origin.description,
      });
    });
    let back = "";

    if (this.state.clickedBack === 0) {
      const pPath =
        "/INQUIRY?orderId=" +
        this.state.orderId +
        "&voiceOrderId=" +
        this.state.voiceOrderId;
      back = <Redirect to={pPath} />;
    } else if (this.state.clickedBack === 1) {
      const pPath =
        "OPTIONS?orderId=" +
        this.state.orderId +
        "&voiceOrderId=" +
        this.state.voiceOrderId;
      back = <Redirect to={pPath} />;
    } else if (this.state.clickedBack === 2) {
      this.backToSender();
    }
    let stepperEl = (
      <Stepper
        ref="stepper"
        stepBack={this.stepBackHandler}
        step={this.state.step}
      />
    );
    let spinner = this.state.loading ? <Spinner /> : "";

    let receiverMap = "";
    if (this.state.showReceiverMap == true) {
      receiverMap = (
        <Map
          cityId={this.state.destination.label}
          lat={this.state.receiver.latitude}
          lng={this.state.receiver.longitude}
          zoom={this.state.receiver.zoom}
          latLngChangeHandler={this.changeReceiverMapHandler}
          changeLocation={this.changeReceiverLocation}
        />
      );
    }
    let senderViewMap = "";
    if (this.state.showSender == true) {
      senderViewMap = (
        <Map
          className="ShowOrgDestMap"
          lat={this.state.sender.latitude}
          lng={this.state.sender.longitude}
          hasSearch={false}
          zoom="20"
        />
      );
    }
    let receiverViewMap = "";
    if (this.state.showReceiver == true) {
      receiverViewMap = (
        <Map
          className="ShowOrgDestMap"
          lat={this.state.receiver.latitude}
          lng={this.state.receiver.longitude}
          hasSearch={false}
          zoom="20"
        />
      );
    }
    return (
      <div>
        {spinner}
        {orderOption}
        {badInput}
        <div className="mt-2">{stepperEl}</div>
        <div className={parcelsClass}>
          <div className="row justify-content-center">
            <div className="RegisterParcelCntnr">{parcelList}</div>
          </div>
        </div>

        <div className={senderMapClass}>
          <div className="row justify-content-center">
            <div className="OrgDestForm">
              <HeaderForm text="مختصات فرستنده" />
              <div className="justify-content-center">
                <div className="OrgDestCntnr">
                  <div className="mb-2 mt-2">
                    <Row className="pr-3">
                      <Col xs="4 pr-5 small-ord-city">
                        <div className="col-md-12 mt-2 small-city-cntnr">
                          <Select
                            name="form-field-name"
                            value={this.state.origin}
                            placeholder="شهر مبدا"
                            options={originList}
                            onChange={this.originChange}
                            className="RegOrderSelectBox"
                          />
                        </div>
                      </Col>
                      <Col xs="8 pl-4 small-ord-more-cntcs">
                        <div className="row float-left pl-5">
                          <div className="ContactCntnr">{sender}</div>
                        </div>
                      </Col>
                    </Row>
                  </div>
                  <div className="row justify-content-center">
                    <div className="OrderMapCntnr">
                      <Map
                        cityId={this.state.origin.label}
                        lat={this.state.sender.latitude}
                        lng={this.state.sender.longitude}
                        zoom={this.state.sender.zoom}
                        latLngChangeHandler={this.changeSenderMapHandler}
                        changeLocation={this.changeSenderLocation}
                      />
                    </div>
                  </div>
                  <div className="row justify-content-center mt-4">
                    <Button btnType="Success" clicked={this.goToSenderInfo}>
                      ادامه
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className={senderClass}>
          <Sender
            latitude={this.state.sender.latitude}
            longitude={this.state.sender.longitude}
            zoom={this.state.sender.zoom}
            senderInfo={this.state.sender.info}
            inputchange={this.senderInputchangeHandler}
            submit={this.goToReceiverMap}
            addToContact={this.addSenderToContact}
            origin={this.state.origin}
            backToSenderMap={this.backToSenderMap}
            cityId={this.state.origin.value}
            map={senderViewMap}
          />
        </div>

        <div className={receiverMapClass}>
          <div className="row justify-content-center">
            <div className="OrgDestForm">
              <HeaderForm text="مختصات گیرنده" />
              <div className="justify-content-center">
                <div className="OrgDestCntnr">
                  <div className="mb-2 mt-2">
                    <div>
                      <Row className="pr-3">
                        <Col xs="4 pr-5 small-ord-city">
                          <div className="col-md-12 mt-2 small-city-cntnr">
                            <Select
                              name="form-field-name"
                              value={this.state.destination}
                              placeholder="شهر مقصد"
                              options={destinationList}
                              onChange={this.destinationChange}
                              className="RegOrderSelectBox"
                            />
                          </div>
                        </Col>
                        <Col xs="8 pl-4 small-ord-more-cntcs">
                          <div className="row float-left pl-5">
                            <div className="ContactCntnr">{receiver}</div>
                          </div>
                        </Col>
                      </Row>
                    </div>
                  </div>
                  <div className="row justify-content-center">
                    <div className="OrderMapCntnr">{receiverMap}</div>
                  </div>
                  <div className="row justify-content-center mt-2">
                    <div className="row justify-content-center w-100">
                      <div className="col-4 order-receiver-btn">
                        <Button
                          btnType="Success"
                          clicked={this.goToReceiverInfo}
                        >
                          ادامه
                        </Button>
                      </div>
                    </div>
                    <div className="row w-100 order-receiver-wl-cntnr">
                      <div className="col-3 ml-4 order-receiver-w-l">
                        <Button
                          btnType="General"
                          className="WithoutLatLng"
                          clicked={this.setWithoutDestLocation}
                        >
                          مختصات مقصد را نمی دانم
                        </Button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className={receiverClass}>
          <Receiver
            latitude={this.state.receiver.latitude}
            longitude={this.state.receiver.longitude}
            zoom={this.state.receiver.zoom}
            receiverInfo={this.state.receiver.info}
            inputchange={this.receiverInputchangeHandler}
            addToContact={this.addReceiverToContact}
            changeMapHandler={this.changeReceiverMapHandler}
            backToReceiverMap={this.backToReceiverMap}
            withoutLocation={this.state.withoutDestLocation}
            map={receiverViewMap}
            submit={this.insertOrder}
          />
        </div>

        <Modal
          content={senderModalContent}
          ref="senderChild"
          closePermission={true}
          closeModal={(event) => this.afterCloseModal(event)}
        />
        <Modal
          content={this.state.modalContent}
          ref="senderChildError"
          closePermission={true}
          closeModal={(event) => this.afterCloseModal(event)}
        />
        <Modal
          content={receiverModalContent}
          ref="receiverChild"
          closePermission={true}
          closeModal={(event) => this.afterCloseModal(event)}
        />
        <Modal
          content={this.state.modalContent}
          ref="receiverChildError"
          closePermission={true}
          closeModal={(event) => this.afterCloseModal(event)}
        />
        <Modal
          content={this.state.modalContent}
          ref="orderChild"
          closePermission={true}
          closeModal={(event) => this.afterCloseModal(event)}
        />
        <Modal
          content={senderContactModal}
          ref="contactChild"
          closePermission={true}
          closeModal={(event) => this.afterCloseModal(event)}
        />
        <Modal
          content={receiverContactModal}
          ref="contactRChild"
          closePermission={true}
          closeModal={(event) => this.afterCloseModal(event)}
        />
        {back}
      </div>
    );
  }
}

export default Order;
