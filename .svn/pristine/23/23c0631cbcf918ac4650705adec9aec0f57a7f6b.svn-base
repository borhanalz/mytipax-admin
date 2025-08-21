import React from "react";
import ReactLeafletSearch from "react-leaflet-search";
import FetchData from "../../../../shared/fetchData";

const SearchMap = (props) => {
  const customProvider = {
    search: async (inputValue) => {
      var info = {
        cityId: props.cityId,
        text: inputValue,
      };
      var raw = JSON.stringify(info);
      var url = "management/api/v1/geonames/searchAddress";
      const inf = [];
      FetchData(raw, url)
        .then((response) => response.json())
        .then((result) => {
          result.result.map((r) => {
            inf.push({
              bounds: r.lat + "-" + r.lon,
              latitude: parseFloat(r.lat),
              longitude: parseFloat(r.lon),
              name: r.title,
            });
          });
          console.log(result.result);
        })
        .catch((error) => console.log("error", error));
      return {
        info: inf,
        raw: inf.length,
      };
    },
  };
  return (
    <ReactLeafletSearch
      inputPlaceholder="جستجو..."
      showMarker={true}
      showPopup={true}
      popUp={this.customPopup}
      closeResultsOnClick={true}
      openSearchOnLoad={true}
      closeResultsOnClick="true"
      className={props.classes}
      zoom={props.zoom}
      customProvider={customProvider}
    />
  );
};

export default SearchMap;
