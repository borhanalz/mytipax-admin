import { properties } from "./properties";

export default function getToken() {
  let baseUrl = properties.baseUrl;
  let url = "management/api/v1/users/login";
  var raw = JSON.stringify({
    username: window.sessionStorage.getItem("username"),
    password: window.sessionStorage.getItem("password"),
  });
  var headers = new Headers();
  var requestOptions = {
    method: "POST",
    headers: headers,
    body: raw,
    redirect: "follow",
  };
  return fetch(baseUrl + url, requestOptions);
}
