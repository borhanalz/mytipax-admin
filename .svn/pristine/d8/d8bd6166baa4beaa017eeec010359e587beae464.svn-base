import React from "react";
import LockerMap from "./LockerMap/LockerMap";
import FetchData from "../../../../shared/fetchData";
import Fade from "react-reveal/Fade";
import Button from "../../../UI/Button/Button";
const Locker = (props) => {
  const [latitude, setLatitude] = React.useState(35.7575);
  const [longitude, setLongitude] = React.useState(51.4099);
  const [zoom, setZoom] = React.useState(12);
  const [lockers, setLockers] = React.useState([]);
  React.useEffect(() => {
    var info = {};
    var raw = JSON.stringify(info);
    var url = "lockers/getLockers";
    FetchData(raw, url)
      .then((response) => response.json())
      .then((result) => {
        if (result.status == "0") {
          setLockers(result.lockers);
        }
      })
      .catch((error) => console.log("error", error));
  }, []);
  const changeMapHandler = (event) => {
    let lat = event.target.getCenter().lat;
    let lng = event.target.getCenter().lng;
    let zoom = event.target.getZoom();
    setLatitude(lat);
    setLongitude(lng);
    setZoom(zoom);
  };
  const changeLocation = (lat, lng) => {
    setLatitude(lat);
    setLongitude(lng);
  };
  return (
    <div>
      <div className="row justify-content-center">
        <div className="receiver-map">
          <LockerMap
            lat={latitude}
            lng={longitude}
            lockers={lockers}
            zoom={zoom}
            latLngChangeHandler={changeMapHandler}
            changeLocation={changeLocation}
            putLocker={props.putLocker}
            locker={props.locker}
          />
        </div>
      </div>
      <div className="row justify-content-center">
        <div className="col-2 rcvr-map-btn-small mt-4">
          <Button clicked={props.goToInfo} btnType="Success">
            بعدی
          </Button>
        </div>
      </div>
    </div>
  );
};
export default Locker;
