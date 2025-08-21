import { faSchool } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import Grid from "@material-ui/core/Grid";
import Room from "@material-ui/icons/Room";
import Search from "@material-ui/icons/Search";
import MyLocationIcon from "@mui/icons-material/MyLocation";
import { divIcon } from "leaflet";
import "leaflet/dist/leaflet.css";
import React, { useState } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import {
  MapContainer,
  Marker,
  Popup,
  TileLayer,
  useMap,
  useMapEvents,
} from "react-leaflet";
import MarkerClusterGroup from "react-leaflet-markercluster";
import "react-leaflet-markercluster/dist/styles.min.css";
import Fade from "react-reveal/Fade";
import FetchData from "../../../../../shared/fetchData";
import Modal from "../../../../UI/Modal/Modal";
import Spinner from "../../../../UI/Spinner/Spinner";
import "./LockerMap.css";

const LockerMap = (props) => {
  const [loading, setLoading] = useState(false);
  const [position, setPosition] = useState([props.lat, props.lng]);
  const [showInput, setShowInput] = useState(false);
  const [showLockers, setShowLockers] = useState(false);
  const [showLockerInfo, setShowLockerInfo] = useState(false);
  const [changePolygon, setChangePolygon] = useState(null);
  const [options, setOptions] = useState([]);
  const [searchValue, setSearchValue] = useState([]);
  const [lockers, setLockers] = useState([]);
  const [locker, setLocker] = useState("");
  const [lockerInfo, setLockerInfo] = useState("");
  const [info, setInfo] = useState("");
  const [showInfo, setShowInfo] = useState(false);
  const [zoom, setZoom] = useState(props.zoom);
  const [changeForm, setChangeForm] = useState(false);
  const [lockerLocation, setLockerLocation] = useState(false);
  const childRef = React.useRef();
  const placeType = props.placeType;
  React.useEffect(() => {
    setLockers(props.lockers);
    setLocker(props.locker);
  }, [props.showKioskMap, props.lockers]);
  const getCurrentLocation = (event) => {
    var addition = "DEFAULT LOCATION";
    var options = {
      enableHighAccuracy: true,
      timeout: 5000,
      maximumAge: 0,
    };

    if (navigator.geolocation) {
      console.log("geolocation supported");
      navigator.geolocation.getCurrentPosition(
        (pos) => {
          console.log("111");
          setPosition([pos.coords.latitude, pos.coords.longitude]);
        },
        (error) => {
          console.log("1112");
          childRef.current.openModal();
        },
        (pos) => {
          console.log("1113");
          childRef.current.openModal();
        }
      );
    } else {
      childRef.current.openModal();
    }
  };
  const customProvider = (event) => {
    // search: async (inputValue) => {
    setSearchValue(event.target.value);
    if (event.target.value == "") {
      setOptions([]);
    } else {
      var info = {
        cityId: props.cityId,
        text: event.target.value,
      };
      var raw = JSON.stringify(info);
      var url = "geonames/searchAddress";
      const inf = [];
      FetchData(raw, url)
        .then((response) => response.json())
        .then((result) => {
          result.result.map((r) => {
            inf.push({
              // bounds: r.lat + '-' + r.lon,
              latitude: parseFloat(r.lat),
              longitude: parseFloat(r.lon),
              name: r.title,
            });
          });
          setOptions(inf);
        })
        .catch((error) => console.log("error", error));
    }
  };
  const chooseLocker = (event, lockerId) => {
    const lckr = lockers.filter((l) => l.id == lockerId);
    if (lckr !== null && lckr.length != 0) {
      setLocker(lckr[0]);
      setShowLockerInfo(true);
      props.putLocker(event, lckr[0]);
    }
  };
  const showHideInput = (event) => {
    showInput == true ? setShowInput(false) : setShowInput(true);
    setLockerLocation(false);
  };
  const inputClass = showInput == true ? "MapInputOpen" : "MapInputOpenHide";
  const changeLocation = (lat, lon) => {
    props.changeLocation(lat, lon);
    setPosition([lat, lon]);
    // childRef.current.flyTo([lat, lon])
    setOptions([]);
    setShowInput(false);
    setSearchValue("");
    setLockerLocation(true);
    // childRef.current.flyTo([lat, lon]);
  };
  let optionList = "";
  if (options != null && options.length != 0) {
    optionList = options.map((o) => {
      const lat = o.latitude;
      const lon = o.longitude;
      return (
        <div
          key={o.latitude}
          className="MapOptions"
          onClick={(lat, lon) => changeLocation(o.latitude, o.longitude)}
        >
          {o.name}
        </div>
      );
    });
  }
  function ChangeView({ center, zoom }) {
    const map = useMap();
    setZoom(zoom);
    map.setView(center, zoom);
    return null;
  }

  const Markers = () => {
    const map = useMapEvents({
      click(e) {},
    });
    return true;
  };

  function AddMarkerToClick() {
    const [markers, setMarkers] = useState([]);
    const map = useMapEvents({
      dragend: (e) => {
        if (props.hasSearch != false) {
          props.latLngChangeHandler(e);
          const newMarker = e.latlng;
          setMarkers([...markers, newMarker]);
        }
      },
    });

    return (
      <div>
        {markers.map((marker) => (
          <Marker position={marker}></Marker>
        ))}
      </div>
    );
  }

  function ChangeMapView({ coords }) {
    const map = useMap();
    map.setView([props.lat, props.lng], map.getZoom());
    return null;
  }
  const iconMarkupSchool = renderToStaticMarkup(
    <FontAwesomeIcon className="school-map-icon" icon={faSchool} />
  );
  const customMarkerIconSchool = divIcon({
    html: iconMarkupSchool,
  });
  const iconMarkup1 = renderToStaticMarkup(<Room className="marker-icon" />);
  const customMarkerIcon1 = divIcon({
    html: iconMarkup1,
  });
  const afterCloseModal = (event) => {};
  const modalContent = (
    <div className="row justify-content-center">
      دریافت موقعیت شما امکان پذیر نیست
    </div>
  );
  const content = (
    <div className="row justify-content-center">
      <div className="locker-map-cntnr">
        <MapContainer
          scrollWheelZoom={false}
          className={[props.className, "MapMapContainer"].join(" ")}
          center={[props.lat, props.lng]}
          backgroundColor="red"
          zoom={props.zoom}
        >
          {props.start ? <Markers /> : ""}

          <TileLayer url="https://pm2.parsimap.com/comapi.svc/tile/parsimap/{x}/{y}/{z}/a8e721a4-abbb-4849-8ec2-3262826a6e6e" />
          <div className="my-location">
            <MyLocationIcon
              className="my-location-icon"
              onClick={getCurrentLocation}
            />
          </div>
          <ChangeMapView />
          <AddMarkerToClick />
          <Marker
            icon={customMarkerIcon1}
            position={[props.lat, props.lng]}
          ></Marker>
          {props.hasSearch != false ? (
            <div
              className="p-3 pr-4"
              style={{ position: "absolute", width: "50%" }}
            >
              <div className="row">
                <div onClick={showHideInput} style={{ width: "8%" }}>
                  <Grid container className="root">
                    <Search className="Mapicon MapSearch" />
                  </Grid>
                </div>
                <div style={{ position: "absolute", paddingRight: "11%" }}>
                  <input
                    value={searchValue}
                    onChange={customProvider}
                    className={inputClass}
                    name="search"
                  />
                </div>
              </div>
              <div className="row">
                <div className="MapOptionCntnr">
                  <div className="MapOptionList">{optionList}</div>
                </div>
              </div>
            </div>
          ) : (
            ""
          )}
          {props.showKioskMap ? (
            <div style={{ position: "absolute", zIndex: "900" }}>
              <MarkerClusterGroup showCoverageOnHover={false}>
                {lockers.map((o) => {
                  const iconMarkup = renderToStaticMarkup(
                    <Room className="marker-ksk" />
                  );
                  const customMarkerIcon = divIcon({
                    html: iconMarkup,
                  });
                  return (
                    <Marker
                      eventHandlers={{
                        click: (e) => {
                          e.target.openPopup();
                        },
                      }}
                      key={o.id}
                      icon={customMarkerIcon}
                      position={[o.lat, o.lon]}
                    >
                      <Popup>
                        <div className="popup-cntnr">
                          <div className="row justify-content-center popup-row">
                            <div className="map-ksk-icon">{o.description}</div>
                          </div>
                          <hr />
                          <div className="row justify-content-center popup-row">
                            <div
                              className="choose-lckr"
                              onClick={(event) => chooseLocker(event, o.id)}
                            >
                              <span className="choose-lckr-text">انتخاب</span>
                            </div>
                          </div>
                        </div>
                      </Popup>
                    </Marker>
                  );
                })}
              </MarkerClusterGroup>
            </div>
          ) : (
            ""
          )}
        </MapContainer>
      </div>
    </div>
  );
  if (lockers != null && lockers.length != 0) {
    lockers.sort((a, b) => {
      return a.serial - b.serial;
    });
  }
  const spinner = loading ? <Spinner /> : "";
  return (
    <div>
      {spinner}
      {content}
      {showLockerInfo || (locker != null && locker != "") ? (
        <Fade bottom>
          <div className="row justify-content-center mb-3">
            <div className="lckr-info-cntnr">{locker.description}</div>
          </div>
        </Fade>
      ) : (
        ""
      )}
      <Modal
        content={modalContent}
        ref={childRef}
        closePermission={true}
        closeModal={(event) => afterCloseModal(event)}
      />
    </div>
  );
};
export default LockerMap;
