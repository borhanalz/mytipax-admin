import { Grid } from "@material-ui/core";
import Refresh from "@material-ui/icons/Refresh";
import React, { Component } from "react";
import { Redirect } from "react-router-dom";
import LogoText from "../../assets/images/logo-text.png";
import BaseInfo from "../../BaseInfo.json";
import Alert from "../../components/UI/Alert/Alert";
import Button from "../../components/UI/Button/Button";
import Input from "../../components/UI/Input/Input";
import FetchData from "../../shared/fetchData";
import { properties } from "../../shared/properties";
import { checkValidity, updateObject } from "../../shared/utility";
import "./Login.css";

class Login extends Component {
  state = {
    controls: {
      username: {
        elementType: "input",
        elementConfig: {
          type: "text",
          placeholder: "نام کاربری",
        },
        validation: {
          required: true,
          isMobile: "isMobile",
        },
        errorMessage: "",
        valid: true,
        value: "",
      },
      password: {
        elementType: "input",
        elementConfig: {
          type: "password",
          placeholder: "رمز عبور",
        },
        validation: {
          required: true,
        },
        errorMessage: "",
        valid: true,
        value: "",
      },
    },
    showLoginForm: true,
    showVerificationCode: false,
    showError: false,
    errorContent: "",
    hasLogin: false,
    captcha: "",
    hiddenCaptcha: "",
    realCaptcha: "",
  };

  fetchDataForCaptcha(raw, url) {
    let baseUrl = properties.baseUrl;
    var myHeaders = new Headers();
    var requestOptions = "";
    myHeaders.append("Content-Type", "application/json");
    requestOptions = {
      method: "POST",
      headers: myHeaders,
      body: JSON.stringify({ raw, version: BaseInfo.version }),
      redirect: "follow",
    };

    return fetch(baseUrl + url, requestOptions);
  }

  createCaptcha = () => {
    var url = "captcha/createCaptcha";
    this.fetchDataForCaptcha({}, url)
      .then((response) => response.json())
      .then((result) => {
        this.setState({
          hiddenCaptcha: result.account.hiddenCaptcha ?? "",
          realCaptcha: result.account.realCaptcha ?? "",
        });
      })
      .catch((error) => this.setState({ loading: false }));
  };
  componentDidMount() {
    this.createCaptcha();
  }

  inputChangedHandler = (event, controlName) => {
    const updatedControls = updateObject(this.state.controls, {
      [controlName]: updateObject(this.state.controls[controlName], {
        value: event.target.value,
        valid: checkValidity(
          event.target.value,
          this.state.controls[controlName].validation
        ),
        errorMessage:
          this.state.controls[controlName].elementConfig.placeholder +
          " صحیح نیست",
      }),
    });
    this.setState({ controls: updatedControls });
  };

  inputChangedRegHandler = (event, controlName) => {
    const updatedRegister = updateObject(this.state.register, {
      [controlName]: updateObject(this.state.register[controlName], {
        value: event.target.value,
        valid: checkValidity(
          event.target.value,
          this.state.register[controlName].validation
        ),
        errorMessage:
          this.state.register[controlName].elementConfig.placeholder +
          " صحیح نیست",
      }),
    });
    this.setState({ register: updatedRegister });
  };
  inputChangedVerifyHandler = (event, controlName) => {
    const updatedVerify = updateObject(this.state.verificationCode, {
      [controlName]: updateObject(this.state.verificationCode[controlName], {
        value: event.target.value,
        valid: checkValidity(
          event.target.value,
          this.state.verificationCode[controlName].validation
        ),
        errorMessage:
          this.state.verificationCode[controlName].elementConfig.placeholder +
          " صحیح نیست",
      }),
    });
    this.setState({ verificationCode: updatedVerify });
  };
  register = (event) => {
    event.preventDefault();
    this.setState({ showLoginForm: false });
  };
  backToLogin = (event) => {
    event.preventDefault();
    this.setState({ showLoginForm: true });
  };

  login = (event) => {
    this.setState({ showError: false });
    event.preventDefault();
    let controls = { ...this.state.controls };
    let hasError = false;
    for (let key in this.state.controls) {
      let element = { ...controls[key] };
      if (element.value == "") {
        hasError = true;
        element.valid = false;
        element.errorMessage =
          element.elementConfig.placeholder + " الزامی است";
        controls[key] = element;
        this.setState({ controls });
      }
    }
    if (!hasError) {
      var raw = JSON.stringify({
        username: this.state.controls.username.value,
        password: this.state.controls.password.value,
        captcha: this.state.captcha,
        hiddenCaptcha: this.state.hiddenCaptcha,
        version: BaseInfo.version,
      });
      var url = "management/api/v1/users/login";
      var myHeaders = new Headers();
      let baseUrl = properties.baseUrl;
      myHeaders.append("Content-Type", "application/json");
      var requestOptions = {
        method: "POST",
        headers: myHeaders,
        body: raw,
        redirect: "follow",
      };
      fetch(baseUrl + url, requestOptions)
        .then((response) => response.json())
        .then((result) => {
          if (result.token != "" && result.token != null) {
            window.sessionStorage.setItem("expiration", result.expirationDate);
            window.sessionStorage.setItem("token", result.token);
            window.sessionStorage.setItem(
              "username",
              this.state.controls.username.value
            );
            window.sessionStorage.setItem(
              "password",
              this.state.controls.password.value
            );
            var info = {};
            var raw = JSON.stringify(info);
            var url = "management/api/v1/users/getMyInfo";
            FetchData(raw, url)
              .then((response) => response.json())
              .then((result) => {
                window.sessionStorage.setItem(
                  "permission",
                  result.user.permission
                );
                this.setState({ hasLogin: true });
              })
              .catch((error) => console.log(error));
          } else if (result.status != 0) {
            this.createCaptcha();
            this.setState({
              showError: true,
              errorContent: "نام کاربری یا رمز عبور صحیح نیست!",
            });
          }
        })
        .catch((error) => {
          this.createCaptcha();
          this.setState({
            showError: true,
            errorContent: "نام کاربری یا رمز عبور صحیح نیست!",
          });
        });
    }
  };
  hideAlert = (event) => {
    this.setState({ showError: false });
  };

  render() {
    if (this.props.token !== "" && this.props.token !== null) {
    }
    const formElementsArray = [];
    for (let key in this.state.controls) {
      formElementsArray.push({
        id: key,
        config: this.state.controls[key],
      });
    }
    const registerElementsArray = [];
    for (let key in this.state.register) {
      registerElementsArray.push({
        id: key,
        config: this.state.register[key],
      });
    }
    let form = formElementsArray.map((formElement) => {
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
          col="12 mt-3"
          changed={(event) => this.inputChangedHandler(event, formElement.id)}
        />
      );
    });

    let LoginClass =
      this.state.showLoginForm === true &&
      this.state.showVerificationCode === false
        ? "fadeIn"
        : "fadeOut";
    const path = "/Main";
    const isLogin = this.state.hasLogin == true ? <Redirect to={path} /> : "";
    return (
      <div className="login-form">
        {isLogin}
        <div className={LoginClass}>
          <div className="row justify-content-center mb-1 h-100">
            <div className="LoginContainer">
              <div className="Login">
                <form className="LoginForm">
                  <div className="row justify-content-center mt-4">
                    <img src={LogoText} />
                  </div>
                  <div className="row justify-content-center mt-4">{form}</div>
                  <div className="row justify-content-center mt-4 pr-3 pl-3">
                    <Grid item lg={6} md={6} sm={6} xs={6} className="p-0">
                      <input
                        type="text"
                        name="captchaInput"
                        value={this.state.captcha}
                        className="form-control"
                        style={{
                          height: "54px",
                          backgroundColor: "#f9f9f9",
                          minWidth: "100%",
                          borderLeft: "none",
                          borderTopLeftRadius: "0",
                          borderBottomLeftRadius: "0",
                          "& hover": {
                            border: "none",
                          },
                        }}
                        onChange={(event) => {
                          const regex = /^[a-zA-Z0-9]+$/;
                          if (
                            event.target.value === "" ||
                            regex.test(event.target.value)
                          ) {
                            this.setState({ captcha: event.target.value });
                          }
                        }}
                      />
                    </Grid>
                    <Grid item lg={6} md={6} sm={6} xs={6} className="p-0">
                      <div className="row justify-content-center w-100 ml-0 mr-0">
                        <Grid
                          item
                          lg={11}
                          md={11}
                          sm={10}
                          xs={10}
                          className="p-0"
                        >
                          <img
                            style={{ height: "54px", width: "100%" }}
                            src={
                              "data:realCaptcha/jpg;base64," +
                              this.state.realCaptcha
                            }
                          />
                          <input
                            type="hidden"
                            value={this.state.hiddenCaptcha}
                          />
                        </Grid>
                        <Grid item lg={1} md={1} sm={2} xs={2} className="p-0">
                          <Refresh
                            onClick={this.createCaptcha}
                            style={{
                              color: "#505C73",
                              cursor: "pointer",
                              width: "40px",
                              padding: "2px",
                              marginTop: "auto",
                              marginBottom: "auto",
                            }}
                          />
                        </Grid>
                      </div>
                    </Grid>
                  </div>
                  <div className="row justify-content-center mt-5">
                    <div className="col-md-6 text-center">
                      <Button btnType="Success" clicked={this.login}>
                        ورود
                      </Button>
                    </div>
                  </div>
                </form>
                {this.state.showError == true ? (
                  <div>
                    <Alert
                      afterShow={this.hideAlert}
                      variant="error"
                      class="mt-3"
                      text={this.state.errorContent}
                    />
                  </div>
                ) : (
                  ""
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }
}
export default Login;
