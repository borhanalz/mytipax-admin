import React, { Component } from "react";
import Input from "../../UI/Input/Input";
import Button from "../../UI/Button/Button";
import Select from "../../UI/Select/Select";
import { Row } from "reactstrap";
import "./UserForm.css";
import { updateObject, checkValidity } from "../../../shared/utility";
import FetchData from "../../../shared/fetchData";

class UserForm extends Component {
  state = {
    user: {
      name: {
        elementType: "input",
        elementConfig: {
          type: "text",
          placeholder: "نام کاربر",
        },
        validation: {
          required: true,
        },
        errorMessage: "",
        valid: true,
        value: "",
      },
      lastname: {
        elementType: "input",
        elementConfig: {
          type: "text",
          placeholder: "نام خانوادگی کاربر",
        },
        validation: {
          required: true,
        },
        errorMessage: "",
        valid: true,
        value: "",
      },
      username: {
        elementType: "input",
        elementConfig: {
          type: "text",
          placeholder: "نام کاربری",
        },
        validation: {
          required: true,
        },
        errorMessage: "",
        valid: true,
        value: "",
      },
      cellNumber: {
        elementType: "input",
        elementConfig: {
          type: "text",
          placeholder: "شماره همراه کاربر",
        },
        validation: {
          required: true,
          maxLength: 11,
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
      repeatPassword: {
        elementType: "input",
        elementConfig: {
          type: "password",
          placeholder: "تکرار رمز عبور",
        },
        validation: {
          required: true,
        },
        errorMessage: "",
        valid: true,
        value: "",
      },
    },
    userId: "",
    roles: [],
    role: [],
    isUpdate: false,
    units: [],
    unit: "",
    invalidSelect: false,
  };

  componentDidMount() {
    if (this.props.isUpdate == true) {
      const userInfo = this.props.userInfo;
      const user = this.state.user;
      user.name.value = userInfo.name != null ? userInfo.name : "";
      user.lastname.value = userInfo.lastname != null ? userInfo.lastname : "";
      user.cellNumber.value =
        userInfo.cellNumber != null ? userInfo.cellNumber : "";
      user.username.value = userInfo.username != null ? userInfo.username : "";
      this.setState({
        user: user,
        userId: userInfo.id,
        isUpdate: this.props.isUpdate,
        role: userInfo.role?.split(","),
      });
    }
    var raw = JSON.stringify({
      unit: {},
      pl: "1",
      pn: "100000",
    });
    var url = "management/api/v1/units/getActiveUnits";

    FetchData(raw, url)
      .then((response) => response.json())
      .then((result) => {
        this.setState({ units: result.units });
      })
      .catch((error) => console.log());
    var info = {};
    var raw = JSON.stringify(info);
    var url = "management/api/v1/users/getRoles";
    FetchData(raw, url)
      .then((response) => response.json())
      .then((result) => {
        this.setState({ roles: result.roles });
      })
      .catch((error) => this.setState({ loading: false }));
  }

  inputChangedHandlerUser = (event, controlName) => {
    const updatedControls = updateObject(this.state.user, {
      [controlName]: updateObject(this.state.user[controlName], {
        value: event.target.value,
        valid: checkValidity(
          event.target.value,
          this.state.user[controlName].validation
        ),
        errorMessage:
          this.state.user[controlName].elementConfig.placeholder + " صحیح نیست",
      }),
    });
    this.setState({ user: updatedControls });
  };
  addRole = (event, role) => {
    if (this.state.role?.includes(role)) {
      const roles = this.state.role;
      for (var key = 0; key < roles.length; key++) {
        if (roles[key] == role) {
          roles.splice(key, 1);
        }
      }
      this.setState({ role: roles });
    } else {
      const roles = !!this.state.role ? this.state.role : [];
      roles.push(role);
      this.setState({ role: roles });
    }
  };

  addUpdateUserSubmit = (event) => {
    event.preventDefault();
    let user = { ...this.state.user };
    let hasError = false;
    if (this.state.unit == "" || this.state.unit == null) {
      this.setState({ invalidSelect: true });
      hasError = true;
    }
    for (let key in this.state.user) {
      let element = { ...user[key] };
      if (!checkValidity(element.value, element.validation)) {
        hasError = true;
        element.valid = false;
        element.errorMessage =
          element.elementConfig.placeholder + " الزامی است";
        user[key] = element;
      }
    }
    this.setState({ user });
    if (!hasError) {
      var info = "";
      var url = "";
      let role = "";
      if (this.state.role.length != 0) {
        for (let key in this.state.role)
          role = role + this.state.role[key] + ",";
      }
      if (this.state.isUpdate == true) {
        info = {
          user: {
            id: this.state.userId,
            name: this.state.user.name.value,
            unitId: this.state.unit?.value,
            lastname: this.state.user.lastname.value,
            username: this.state.user.username.value,
            cellNumber: this.state.user.cellNumber.value,
            password: this.state.user.password.value,
            role: role != "" ? role.substring(0, role.length - 1) : "",
          },
        };
        var url = "management/api/v1/users/updateUser";
      } else {
        info = {
          user: {
            name: this.state.user.name.value,
            unitId: this.state.unit?.value,
            lastname: this.state.user.lastname.value,
            username: this.state.user.username.value,
            cellNumber: this.state.user.cellNumber.value,
            password: this.state.user.password.value,
            role: role != "" ? role.substring(0, role.length - 1) : "",
          },
        };
        url = "management/api/v1/users/insertUser";
      }
      var raw = JSON.stringify(info);
      FetchData(raw, url)
        .then((response) => response.json())
        .then((result) => {
          if (result.status == "0") {
            this.props.closeUserModal();
            this.props.loadUsers();
          }
        })
        .catch((error) => console.log(error));
    }
  };
  render() {
    let unitList = [];
    this.state.units?.map((u) => {
      unitList.push({
        value: u.id,
        label: u.name,
      });
    });
    const userInfo = [];
    for (let key in this.state.user) {
      userInfo.push({
        id: key,
        config: this.state.user[key],
      });
    }
    const user = userInfo.map((formElement) => {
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
          col="6 mt-3"
          changed={(event) =>
            this.inputChangedHandlerUser(event, formElement.id)
          }
        />
      );
    });
    let roles = this.state.roles.map((r) => {
      return (
        <div className="mt-2">
          <label className="container role-text">
            {r.description}
            <input
              type="checkbox"
              onChange={(event) => this.addRole(event, r.role)}
              checked={
                this.state.role !== "" &&
                this.state.role != null &&
                this.state.role.includes(r.role)
              }
              value="ENVELOPE"
              id="flexCheckDefault"
            />
            <span className="checkmark"></span>
          </label>
        </div>
      );
    });
    return (
      <div className="NewUser">
        <div className="row justify-content-center mt-3">اطلاعات کاربر</div>
        <Row xs={2} className="mt-4">
          <Select
            name="form-field-name"
            value={this.state.unit}
            placeholder="واحد"
            className={this.state.invalidSelect ? "invalid-select" : ""}
            options={unitList}
            onChange={(option) => {
              this.setState({ unit: option });
            }}
            col="12"
          />
          {user}
        </Row>
        <div className="row justify-content-center">
          <div className="Roles">
            <div className="RolesHeader">نقش ها</div>
            <Row xs={3} className="pr-4 pl-4">
              {roles}
            </Row>
          </div>
        </div>
        <div className="row justify-content-center mt-5">
          <Button btnType="Success" clicked={this.addUpdateUserSubmit}>
            ثبت
          </Button>
        </div>
      </div>
    );
  }
}

export default UserForm;
