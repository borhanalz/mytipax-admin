import Add from "@material-ui/icons/Add";
import React, { Component } from "react";
import ReactPaginate from "react-paginate";
import Button from "../../components/UI/Button/Button";
import EmptyList from "../../components/UI/EmptyList/EmptyList";
import Input from "../../components/UI/Input/Input";
import Modal from "../../components/UI/Modal/Modal";
import Search from "../../components/UI/Search/Search";
import User from "../../components/User/User";
import UserForm from "../../components/User/UserForm/UserForm";
import FetchData from "../../shared/fetchData";
import { updateObject } from "../../shared/utility";
import "./Users.css";

class Users extends Component {
  state = {
    search: {
      username: {
        elementType: "input",
        elementConfig: {
          type: "text",
          placeholder: "نام کاربری",
        },
        validation: {
          required: false,
        },
        errorMessage: "",
        valid: true,
        value: "",
      },
    },
    userList: [],
    offset: 1,
    perPage: 3,
    pageCount: 0,
    loading: false,
    userId: "",
    isUpdate: false,
    userInfo: "",
  };

  componentDidMount() {
    this.setState({ loading: true });
    var info = {
      pl: this.state.perPage,
      pn: this.state.offset,
    };
    var raw = JSON.stringify(info);
    var url = "management/api/v1/users/getUsers";
    FetchData(raw, url)
      .then((response) => response.json())
      .then((result) => {
        this.setState({ userList: result.users });
        this.setState({
          pageCount: result.count / parseInt(this.state.perPage),
        });
        this.setState({ loading: true });
      })
      .catch((error) => this.setState({ loading: false }));
  }

  inputChangedHandler = (event, controlName) => {
    const updatedControls = updateObject(this.state.search, {
      [controlName]: updateObject(this.state.search[controlName], {
        value: event.target.value,
      }),
    });
    this.setState({ search: updatedControls });
  };

  search = (event) => {
    this.setState({ loading: true });
    this.setState({ offset: 1 });
    var info = {
      user: {
        username: this.state.search.username.value,
      },
      pl: this.state.perPage,
      pn: "1",
    };
    var raw = JSON.stringify(info);
    var url = "management/api/v1/users/getUsers";
    FetchData(raw, url)
      .then((response) => response.json())
      .then((result) => {
        this.setState({ userList: result.users });
        this.setState({
          pageCount: result.count / parseInt(this.state.perPage),
        });
        this.setState({ loading: false });
      })
      .catch((error) => this.setState({ loading: false }));
  };
  refresh = (event) => {
    const search = this.state.search;
    for (let key in search) {
      search[key].value = "";
    }

    var info = {
      pl: this.state.perPage,
      pn: this.state.offset,
    };
    var raw = JSON.stringify(info);
    var url = "management/api/v1/users/getUsers";
    FetchData(raw, url)
      .then((response) => response.json())
      .then((result) => {
        this.setState({ userList: result.users, search: search });
        this.setState({
          pageCount: result.count / parseInt(this.state.perPage),
        });
      })
      .catch((error) => console.log(error));
  };

  addNewUser = (event) => {
    this.setState({ isUpdate: false });
    this.refs.child.openModal();
  };
  afterCloseModal = (event) => {};

  changeStateUser = (event, id) => {
    this.setState({ userId: id });
    this.refs.state.openModal();
  };
  submitChangeState = (event) => {
    var info = {
      user: {
        id: this.state.userId,
      },
    };
    var raw = JSON.stringify(info);
    var url = "management/api/v1/users/changeUserState";
    FetchData(raw, url)
      .then((response) => response.json())
      .then((result) => {
        this.refs.state.closeModal();
        var info = {
          pl: this.state.perPage,
          pn: this.state.offset,
        };
        var raw = JSON.stringify(info);
        var url = "management/api/v1/users/getUsers";
        FetchData(raw, url)
          .then((response) => response.json())
          .then((result) => {
            this.setState({ userList: result.users });
            this.setState({
              pageCount: result.count / parseInt(this.state.perPage),
            });
            this.setState({ loading: true });
            var info = {};
            var raw = JSON.stringify(info);
            var url = "management/api/v1/users/getRoles";
            FetchData(raw, url)
              .then((response) => response.json())
              .then((result) => {
                this.setState({ roles: result.roles });
              });
          })
          .catch((error) => this.setState({ loading: false }));
      })
      .catch((error) => console.log(error));
  };

  editUser = (id) => {
    this.setState({ loading: true, userId: id });
    var info = {
      user: {
        id: id,
      },
    };

    var raw = JSON.stringify(info);
    var url = "management/api/v1/users/getUserInfo";
    FetchData(raw, url)
      .then((response) => response.json())
      .then((result) => {
        this.setState({ userInfo: result.user, isUpdate: true });
        this.refs.child.openModal();
      })
      .catch((error) => this.setState({ loading: false }));
  };

  loadUsers = (event) => {
    var info = {
      pl: this.state.perPage,
      pn: this.state.offset,
    };
    var raw = JSON.stringify(info);
    var url = "management/api/v1/users/getUsers";
    FetchData(raw, url)
      .then((response) => response.json())
      .then((result) => {
        this.setState({ userList: result.users });
        this.setState({
          pageCount: result.count / parseInt(this.state.perPage),
        });
      })
      .catch((error) => this.setState({ loading: false }));
  };
  closeUserModal = (event) => {
    this.refs.child.closeModal();
  };

  handlePageClick = (e) => {
    this.setState({ offset: e.selected + 1 });
    var info = {
      pl: this.state.perPage,
      pn: e.selected + 1,
    };
    var raw = JSON.stringify(info);
    var url = "management/api/v1/users/getUsers";
    FetchData(raw, url)
      .then((response) => response.json())
      .then((result) => {
        this.setState({ userList: result.users });
        this.setState({
          pageCount: result.count / parseInt(this.state.perPage),
        });
        this.setState({ loading: true });
      })
      .catch((error) => console.log(error));
  };

  render() {
    let modalContent = (
      <UserForm
        loadUsers={this.loadUsers}
        closeUserModal={this.closeUserModal}
        isUpdate={this.state.isUpdate}
        userInfo={this.state.userInfo}
      />
    );
    const changeState = (
      <div className="row justify-content-center">
        <div className="UserChangeState">
          <div className="row justify-content-center">
            آیا از تغییر وضعیت کاربر مطمئن هستید؟
          </div>
          <div className="row justify-content-center mt-4">
            <Button btnType="Success" clicked={this.submitChangeState}>
              ثبت
            </Button>
          </div>
        </div>
      </div>
    );

    const formElementsArray = [];
    for (let key in this.state.search) {
      formElementsArray.push({
        id: key,
        config: this.state.search[key],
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
          search={true}
          col="3 mt-3"
          changed={(event) => this.inputChangedHandler(event, formElement.id)}
        />
      );
    });

    form = (
      <div>
        <div className="row pl-4" dir="ltr" style={{ height: "0px" }}>
          <Button btnType="Refresh" clicked={this.refresh}></Button>
        </div>
        <div className="row">{form}</div>
        <div className="row pl-3 mt-3" dir="ltr">
          <Button btnType="Search" clicked={this.search}>
            جستجو
          </Button>
        </div>
      </div>
    );

    const usersForm =
      (this.state.userList == null || this.state.userList.length == 0) &&
      this.state.loading == false ? (
        <div>
          <EmptyList text="کاربر یافت نشد!" />
        </div>
      ) : (
        this.state.userList.map((u) => {
          return (
            <div className="mt-4">
              <User
                editUser={(event) => this.editUser(u.id)}
                changeStateUser={(event) => this.changeStateUser(event, u.id)}
                user={u}
              />
            </div>
          );
        })
      );
    const permission = sessionStorage.getItem("permission");
    return (
      <div style={{ width: "100%" }}>
        <Search form={form} />
        {!!permission && permission.includes("USER_WRITE") ? (
          <div className="row justify-content-center mt-3 ml-3">
            <div className="UserGeneralBtn">
              <div onClick={this.addNewUser} className="Add">
                <Add className="UserIcon" />
              </div>
            </div>
          </div>
        ) : (
          ""
        )}
        {usersForm}
        <div className="row justify-content-center">
          <ReactPaginate
            previousLabel={"→قبلی"}
            nextLabel={"بعدی←"}
            forcePage={
              this.state.offset >= 0 ? this.state.offset - 1 : this.state.offset
            }
            breakLabel={"..."}
            breakClassName={"break-me"}
            pageCount={this.state.pageCount}
            marginPagesDisplayed={window.innerWidth > 700 ? 2 : 0}
            pageRangeDisplayed={window.innerWidth > 700 ? 5 : 0}
            onPageChange={this.handlePageClick}
            containerClassName="pagination"
            subContainerClassName={"pages pagination"}
            activeClassName={"active"}
          />
        </div>
        <Modal
          content={modalContent}
          ref="child"
          closePermission={true}
          closeModal={this.afterCloseModal}
        />
        <Modal
          content={changeState}
          ref="state"
          closePermission={true}
          closeModal={this.afterCloseModal}
        />
      </div>
    );
  }
}

export default Users;
