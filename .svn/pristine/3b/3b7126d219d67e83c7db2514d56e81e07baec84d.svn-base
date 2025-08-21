import GetToken from "./token";
import { properties } from "./properties";
import BaseInfo from "../BaseInfo";

export default function fetchData(raw, url) {
  let baseUrl = properties.baseUrl;
  var minutes = "";
  var token = window.sessionStorage.getItem("token");
  if (
    window.sessionStorage.getItem("expiration") != "undefined" &&
    window.sessionStorage.getItem("expiration") != ""
  ) {
    var expireDate = window.sessionStorage.getItem("expiration").split("_");
    var today = new Date();
    var time = expireDate[1].split("-");
    var times = time[0] + ":" + time[1];
    var expire = new Date(expireDate[0] + " " + times);
    var diff = expire - today / 1000;
    minutes = Math.floor(diff / 60);
  }

  var myHeaders = new Headers();
  var requestOptions = "";
  if (minutes < 0) {
    window.sessionStorage.setItem("expiration", "");
    window.sessionStorage.setItem("token", "");
    GetToken()
      .then((response) => response.json())
      .then((result) => {
        token = result.token;
      });
    myHeaders.append("Authorization", token);
    myHeaders.append("Content-Type", "application/json");
    requestOptions = {
      method: "POST",
      headers: myHeaders,
      body: JSON.stringify(
        Object.keys(raw).length === 0
          ? { version: BaseInfo.version }
          : { ...JSON.parse(raw), version: BaseInfo.version }
      ),
      redirect: "follow",
    };
    return fetch(baseUrl + url, requestOptions);
  } else if (minutes < 11) {
    GetToken()
      .then((response) => response.json())
      .then((result) => {
        window.sessionStorage.setItem("expiration", result.expirationDate);
        window.sessionStorage.setItem("token", result.token);
        token = result.token;
      });
    myHeaders.append("Authorization", token);
    myHeaders.append("Content-Type", "application/json");
    requestOptions = {
      method: "POST",
      headers: myHeaders,
      body: JSON.stringify({ ...JSON.parse(raw), version: BaseInfo.version }),
      redirect: "follow",
    };
    return fetch(baseUrl + url, requestOptions);
  } else {
    myHeaders.append("Authorization", token);
    myHeaders.append("Content-Type", "application/json");
    requestOptions = {
      method: "POST",
      headers: myHeaders,
      body: JSON.stringify({ ...JSON.parse(raw), version: BaseInfo.version }),
      redirect: "follow",
    };

    return fetch(baseUrl + url, requestOptions);
  }
}
