import React, { Component } from "react";
import ReactPaginate from "react-paginate";
import FetchData from "../../shared/fetchData";
import Account from "../../components/Account/Account";
import "./Accounts.css";
import Modal from "../../components/UI/Modal/Modal";
import Input from "../../components/UI/Input/Input";
import Button from "../../components/UI/Button/Button";
import { Row } from "reactstrap";
import Select from "../../components/UI/Select/Select";
import { updateObject, checkValidity } from "../../shared/utility";
import Search from "../../components/UI/Search/Search";
import Transaction from "../../components/Account/Transaction/Transaction";

class Accounts extends Component {
  state = {
    offset: 1,
    perPage: 3,
    pageCount: 0,
    accounts: [],
    search: {
      name: {
        elementType: "input",
        elementConfig: {
          type: "text",
          placeholder: "نام",
        },
        validation: {
          // required: true
        },
        errorMessage: "فیلد اجباری",
        valid: true,
        value: "",
      },
      lastName: {
        elementType: "input",
        elementConfig: {
          type: "text",
          placeholder: "نام خانوادگی",
        },
        validation: {
          // required: true
        },
        errorMessage: "فیلد اجباری",
        valid: true,
        value: "",
      },
      cellNumber: {
        elementType: "input",
        elementConfig: {
          type: "text",
          placeholder: "شماره همراه",
        },
        validation: {
          // required: true
        },
        errorMessage: "فیلد اجباری",
        valid: true,
        value: "",
      },
    },
    raise: {
      amount: {
        elementType: "input",
        elementConfig: {
          type: "text",
          placeholder: "مبلغ افزایش اعتبار",
          unit: "ریال",
        },
        validation: {
          required: true,
        },
        errorMessage: "فیلد اجباری",
        valid: true,
        value: "",
      },
      comment: {
        elementType: "input",
        elementConfig: {
          type: "textarea",
          placeholder: "توضیحات",
        },
        validation: {},
        errorMessage: "",
        valid: true,
        value: "",
      },
    },
    decrease: {
      amount: {
        elementType: "input",
        elementConfig: {
          type: "text",
          placeholder: "مبلغ کاهش اعتبار",
          unit: "ریال",
        },
        validation: {
          required: true,
        },
        errorMessage: "فیلد اجباری",
        valid: true,
        value: "",
      },
      comment: {
        elementType: "input",
        elementConfig: {
          type: "textarea",
          placeholder: "توضیحات",
        },
        validation: {},
        errorMessage: "",
        valid: true,
        value: "",
      },
    },
    raiseReason: "",
    raiseValid: true,
    raiseReasons: [],
    decreaseReason: "",
    decreaseValid: true,
    decreaseReasons: [],
    transactions: "",
    accountId: "",
    isBlock: true,
    rerender: false,
    blockDescription: {
      text: {
        elementType: "input",
        elementConfig: {
          type: "text",
          placeholder: "علت بلاک شدن",
        },
        validation: {
          // required: true
        },
        errorMessage: "فیلد اجباری",
        valid: true,
        value: "",
      },
    },
  };

  componentDidMount() {
    var info = {
      pl: this.state.perPage,
      pn: this.state.offset,
    };
    var raw = JSON.stringify(info);
    var url = "management/api/v1/accounts/getAccounts";
    FetchData(raw, url)
      .then((response) => response.json())
      .then((result) => {
        this.setState({
          pageCount: parseInt(result.count) / parseInt(this.state.perPage),
        });
        this.setState({ accounts: result.accounts });
        var info = {};
        var raw = JSON.stringify(info);
        var url = "management/api/v1/accounts/getIncreaseReasons";
        FetchData(raw, url)
          .then((response) => response.json())
          .then((result) => {
            this.setState({ raiseReasons: result.creditChangeTypes });
          })
          .catch((error) => console.log(error));
        var info = {};
        var raw = JSON.stringify(info);
        var url = "management/api/v1/accounts/getDecreaseReasons";
        FetchData(raw, url)
          .then((response) => response.json())
          .then((result) => {
            this.setState({ decreaseReasons: result.creditChangeTypes });
          })
          .catch((error) => console.log(error));
      })
      .catch((error) => console.log(error));
  }

  search = (event) => {
    this.setState({ loading: true });
    this.setState({ offset: 1 });
    var info = {
      account: {
        name:
          this.state.search.name.value !== ""
            ? this.state.search.name.value
            : null,
        lastName:
          this.state.search.lastName.value !== ""
            ? this.state.search.lastName.value
            : null,
        cellNumber:
          this.state.search.cellNumber.value !== ""
            ? this.state.search.cellNumber.value
            : null,
      },
      pl: this.state.perPage,
      pn: "1",
    };
    var raw = JSON.stringify(info);
    var url = "management/api/v1/accounts/getAccounts";
    FetchData(raw, url)
      .then((response) => response.json())
      .then((result) => {
        this.setState({
          pageCount: parseInt(result.count) / parseInt(this.state.perPage),
        });
        this.setState({ accounts: result.accounts, loading: false });
      })
      .catch((error) => this.setState({ loading: false }));
  };

  inputChangedHandler = (event, controlName) => {
    let val =
      controlName == "amount"
        ? event.target.value.toString().replace(/[^0-9]/g, "")
        : event.target.value;
    let value =
      controlName == "amount"
        ? val.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",")
        : val;
    const updatedControls = updateObject(this.state.raise, {
      [controlName]: updateObject(this.state.raise[controlName], {
        value: value,
        valid: checkValidity(
          event.target.value,
          this.state.raise[controlName].validation
        ),
      }),
    });
    this.setState({ raise: updatedControls });
  };
  inputChangedHandlerBlock = (event, controlName) => {
    const updatedControls = updateObject(this.state.blockDescription, {
      [controlName]: updateObject(this.state.blockDescription[controlName], {
        value: event.target.value,
        valid: checkValidity(
          event.target.value,
          this.state.blockDescription[controlName].validation
        ),
      }),
    });
    this.setState({ blockDescription: updatedControls });
  };
  inputChangedHandlerDecrease = (event, controlName) => {
    let val =
      controlName == "amount"
        ? event.target.value.toString().replace(/[^0-9]/g, "")
        : event.target.value;
    let value =
      controlName == "amount"
        ? val.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",")
        : val;
    const updatedControls = updateObject(this.state.decrease, {
      [controlName]: updateObject(this.state.decrease[controlName], {
        value: value,
        valid: checkValidity(
          event.target.value,
          this.state.decrease[controlName].validation
        ),
      }),
    });
    this.setState({ decrease: updatedControls });
  };
  inputChangedHandlerSearch = (event, controlName) => {
    if (controlName == "cellNumber" && event.target.value.length > 11) {
    } else {
      const updatedControls = updateObject(this.state.search, {
        [controlName]: updateObject(this.state.search[controlName], {
          value: event.target.value,
          valid: checkValidity(
            event.target.value,
            this.state.search[controlName].validation
          ),
        }),
      });
      this.setState({ search: updatedControls });
    }
  };
  afterCloseModal = (event) => {};
  changeRaiseReason = (selectedOption) => {
    this.setState({ raiseReason: selectedOption });
  };
  changeDecreaseReason = (selectedOption) => {
    this.setState({ decreaseReason: selectedOption });
  };
  raiseCredit = (event, id) => {
    const raise = this.state.raise;
    for (let key in raise) {
      raise[key].value = "";
      raise[key].valid = true;
    }
    this.setState({ accountId: id, raise: raise, raiseReason: "" });
    this.refs.raise.openModal();
  };
  assignAsMarketer = (event, id) => {
    this.setState({ accountId: id });
    this.refs.marketer.openModal();
  };
  assignAsMarketerSubmit = (event) => {
    var info = {
      account: {
        id: this.state.accountId,
      },
    };
    var raw = JSON.stringify(info);
    var url = "management/api/v1/accounts/assignAccountAsMarketer";
    FetchData(raw, url)
      .then((response) => response.json())
      .then((result) => {
        this.refs.marketer.closeModal();
        var info = {
          account: {
            name:
              this.state.search.name.value !== ""
                ? this.state.search.name.value
                : null,
            lastName:
              this.state.search.lastName.value !== ""
                ? this.state.search.lastName.value
                : null,
            cellNumber:
              this.state.search.cellNumber.value !== ""
                ? this.state.search.cellNumber.value
                : null,
          },
          pl: this.state.perPage,
          pn: this.state.offset,
        };
        var raw = JSON.stringify(info);
        var url = "management/api/v1/accounts/getAccounts";
        FetchData(raw, url)
          .then((response) => response.json())
          .then((result) => {
            this.setState({
              pageCount: parseInt(result.count) / parseInt(this.state.perPage),
            });
            this.setState({ accounts: result.accounts });
          })
          .catch((error) => console.log(error));
      })
      .catch((error) => console.log(error));
  };
  blockAccount = (event, id) => {
    const block = this.state.blockDescription;
    for (let key in block) {
      block[key].value = "";
    }
    this.setState({ blockDescription: block, accountId: id });
    const acc = this.state.accounts.filter((a) => a.id == id);
    if (acc != undefined && acc.length != 0) {
      this.setState({
        isBlock:
          acc[0].isBlock != undefined && acc[0].isBlock == "1" ? true : false,
      });
    }
    this.refs.block.openModal();
  };
  blockAccountSubmit = (event) => {
    let valid = true;
    const block = this.state.blockDescription;
    if (this.state.isBlock == false) {
      for (let key in block) {
        if (block[key].value == "") {
          block[key].valid = false;
          valid = false;
        }
      }
    }
    if (!valid) {
      this.setState({
        blockDescription: block,
        rerender: !this.state.rerender,
      });
    } else {
      var info = {
        account: {
          id: this.state.accountId,
          blockDescription: block.text.value,
        },
      };
      var raw = JSON.stringify(info);
      var url = "management/api/v1/accounts/blockAccount";
      FetchData(raw, url)
        .then((response) => response.json())
        .then((result) => {
          this.refs.block.closeModal();
          var info = {
            account: {
              name:
                this.state.search.name.value !== ""
                  ? this.state.search.name.value
                  : null,
              lastName:
                this.state.search.lastName.value !== ""
                  ? this.state.search.lastName.value
                  : null,
              cellNumber:
                this.state.search.cellNumber.value !== ""
                  ? this.state.search.cellNumber.value
                  : null,
            },
            pl: this.state.perPage,
            pn: this.state.offset,
          };
          var raw = JSON.stringify(info);
          var url = "management/api/v1/accounts/getAccounts";
          FetchData(raw, url)
            .then((response) => response.json())
            .then((result) => {
              this.setState({
                pageCount:
                  parseInt(result.count) / parseInt(this.state.perPage),
              });
              this.setState({ accounts: result.accounts });
            })
            .catch((error) => console.log(error));
        })
        .catch((error) => console.log(error));
    }
  };
  decreaseCredit = (event, id) => {
    const decrease = this.state.decrease;
    for (let key in decrease) {
      decrease[key].value = "";
      decrease[key].valid = true;
    }
    this.setState({ accountId: id, decrease: decrease, decreaseReason: "" });
    this.refs.decrease.openModal();
  };
  financialTransactional = (event, id) => {
    var info = {
      account: {
        id: id,
      },
    };
    var raw = JSON.stringify(info);
    var url = "management/api/v1/accounts/getAccountTransactions";
    FetchData(raw, url)
      .then((response) => response.json())
      .then((result) => {
        this.setState({ accountId: id, transactions: result.transactions });
        this.refs.financial.openModal();
      })
      .catch((error) => console.log(error));
  };
  raiseSubmit = (event) => {
    let raise = { ...this.state.raise };
    let hasError = false;
    for (let key in this.state.raise) {
      let element = { ...raise[key] };
      if (
        !checkValidity(
          this.state.raise[key].value,
          this.state.raise[key].validation
        )
      ) {
        hasError = true;
        element.valid = false;
        raise[key] = element;
      }
    }
    if (this.state.raiseReason == "") {
      hasError = true;
      this.setState({ raiseValid: false });
    }
    if (hasError) {
      this.setState({ raise });
    } else {
      var info = {
        accountId: this.state.accountId,
        changeTypeId: this.state.raiseReason.value,
        comment: this.state.raise.comment.value,
        value: this.state.raise.amount.value.toString().replace(/[^0-9]/g, ""),
      };
      var raw = JSON.stringify(info);
      var url = "management/api/v1/accounts/increaseAccountBalanace";
      FetchData(raw, url)
        .then((response) => response.json())
        .then((result) => {
          this.refs.raise.closeModal();
          var info = {
            account: {
              name:
                this.state.search.name.value !== ""
                  ? this.state.search.name.value
                  : null,
              lastName:
                this.state.search.lastName.value !== ""
                  ? this.state.search.lastName.value
                  : null,
              cellNumber:
                this.state.search.cellNumber.value !== ""
                  ? this.state.search.cellNumber.value
                  : null,
            },
            pl: this.state.perPage,
            pn: this.state.offset,
          };
          var raw = JSON.stringify(info);
          var url = "management/api/v1/accounts/getAccounts";
          FetchData(raw, url)
            .then((response) => response.json())
            .then((result) => {
              this.setState({
                pageCount:
                  parseInt(result.count) / parseInt(this.state.perPage),
              });
              this.setState({ accounts: result.accounts });
            })
            .catch((error) => console.log(error));
        })
        .catch((error) => console.log(error));
    }
  };
  decreaseSubmit = (event) => {
    let decrease = { ...this.state.decrease };
    let hasError = false;
    for (let key in this.state.decrease) {
      let element = { ...decrease[key] };
      if (
        !checkValidity(
          this.state.decrease[key].value,
          this.state.decrease[key].validation
        )
      ) {
        hasError = true;
        element.valid = false;
        decrease[key] = element;
      }
    }
    if (this.state.decreaseReason == "") {
      hasError = true;
      this.setState({ decreaseValid: false });
    }
    if (hasError) {
      this.setState({ decrease });
    } else {
      var info = {
        accountId: this.state.accountId,
        changeTypeId: this.state.decreaseReason.value,
        comment: this.state.decrease.comment.value,
        value: this.state.decrease.amount.value
          .toString()
          .replace(/[^0-9]/g, ""),
      };
      var raw = JSON.stringify(info);
      var url = "management/api/v1/accounts/decreaseAccountBalanace";
      FetchData(raw, url)
        .then((response) => response.json())
        .then((result) => {
          this.refs.decrease.closeModal();
          var info = {
            account: {
              name:
                this.state.search.name.value !== ""
                  ? this.state.search.name.value
                  : null,
              lastName:
                this.state.search.lastName.value !== ""
                  ? this.state.search.lastName.value
                  : null,
              cellNumber:
                this.state.search.cellNumber.value !== ""
                  ? this.state.search.cellNumber.value
                  : null,
            },
            pl: this.state.perPage,
            pn: this.state.offset,
          };
          var raw = JSON.stringify(info);
          var url = "management/api/v1/accounts/getAccounts";
          FetchData(raw, url)
            .then((response) => response.json())
            .then((result) => {
              this.setState({
                pageCount:
                  parseInt(result.count) / parseInt(this.state.perPage),
              });
              this.setState({ accounts: result.accounts });
            })
            .catch((error) => console.log(error));
        })
        .catch((error) => console.log(error));
    }
  };
  handlePageClick = (e) => {
    this.setState({ offset: e.selected + 1 });
    var info = {
      account: {
        name:
          this.state.search.name.value !== ""
            ? this.state.search.name.value
            : null,
        lastName:
          this.state.search.lastName.value !== ""
            ? this.state.search.lastName.value
            : null,
        cellNumber:
          this.state.search.cellNumber.value !== ""
            ? this.state.search.cellNumber.value
            : null,
      },
      pl: this.state.perPage,
      pn: e.selected + 1,
    };
    var raw = JSON.stringify(info);
    var url = "management/api/v1/accounts/getAccounts";
    FetchData(raw, url)
      .then((response) => response.json())
      .then((result) => {
        this.setState({
          pageCount: parseInt(result.count) / parseInt(this.state.perPage),
        });
        this.setState({ accounts: result.accounts });
      })
      .catch((error) => console.log(error));
  };
  refresh = (event) => {
    var info = {
      pl: this.state.perPage,
      pn: this.state.offset,
    };
    var raw = JSON.stringify(info);
    var url = "management/api/v1/accounts/getAccounts";
    FetchData(raw, url)
      .then((response) => response.json())
      .then((result) => {
        const search = this.state.search;
        for (let key in search) {
          search[key].value = "";
          this.setState({ search: search, fromDate: "", toDate: "" });
        }
        this.setState({
          pageCount: parseInt(result.count) / parseInt(this.state.perPage),
        });
        this.setState({ accounts: result.accounts });
      })
      .catch((error) => console.log(error));
  };
  render() {
    let accountList = "";
    if (this.state.accounts != null && this.state.accounts.length != 0) {
      accountList = this.state.accounts.map((a) => {
        return (
          <Account
            assignAsMarketer={(event) => this.assignAsMarketer(event, a.id)}
            blockAccount={(event) => this.blockAccount(event, a.id)}
            raiseCredit={(event) => this.raiseCredit(event, a.id)}
            decreaseCredit={(event) => this.decreaseCredit(event, a.id)}
            financialTransactional={(event) =>
              this.financialTransactional(event, a.id)
            }
            account={a}
          />
        );
      });
    }

    let raiseReasonList = [];
    if (
      this.state.raiseReasons != null &&
      this.state.raiseReasons.length != 0
    ) {
      let raiseReasons = [...this.state.raiseReasons];
      raiseReasons.map((b) => {
        raiseReasonList.push({
          value: b.id,
          label: b.description,
        });
      });
    }

    const formElementsArray = [];
    for (let key in this.state.raise) {
      formElementsArray.push({
        id: key,
        config: this.state.raise[key],
      });
    }
    let form = formElementsArray.map((formElement) => {
      let className = "6 mt-3";
      if (formElement.id == "comment") {
        className = "12 mt-3";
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
          errorMessage={formElement.config.errorMessage}
          col={className}
          changed={(event) => this.inputChangedHandler(event, formElement.id)}
        />
      );
    });
    const selectClass = this.state.raiseValid
      ? "AccountSelectBox"
      : "AccountInvalidSelect";
    const raise = (
      <div className="AccountModal">
        <div className="row justify-content-center">اطلاعات افزایش موجودی</div>
        <div className="row justify-content-center">
          <Row xs={2}>
            <div className="col-md-6 mt-3">
              <Select
                name="form-field-name"
                value={this.state.raiseReason}
                inModal={true}
                placeholder="علت افزایش اعتبار"
                options={raiseReasonList}
                onChange={this.changeRaiseReason}
                className={selectClass}
              />
            </div>
            {form}
          </Row>
          <div className="row justify-content-center">
            <Button btnType="Success" clicked={this.raiseSubmit}>
              ثبت
            </Button>
          </div>
        </div>
      </div>
    );

    let decreaseReasonList = [];
    if (
      this.state.decreaseReasons != null &&
      this.state.decreaseReasons.length != 0
    ) {
      let decreaseReasons = [...this.state.decreaseReasons];
      decreaseReasons.map((b) => {
        decreaseReasonList.push({
          value: b.id,
          label: b.description,
        });
      });
    }

    const formElementsArrayD = [];
    for (let key in this.state.decrease) {
      formElementsArrayD.push({
        id: key,
        config: this.state.decrease[key],
      });
    }
    let formD = formElementsArrayD.map((formElement) => {
      let className = "6 mt-3";
      if (formElement.id == "comment") {
        className = "12 mt-3";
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
          errorMessage={formElement.config.errorMessage}
          col={className}
          changed={(event) =>
            this.inputChangedHandlerDecrease(event, formElement.id)
          }
        />
      );
    });
    const selectClassD = this.state.decreaseValid
      ? "SelectBox"
      : "InvalidSelect";
    const decrease = (
      <div className="AccountModal">
        <div className="row justify-content-center">اطلاعات کاهش موجودی</div>
        <div className="row justify-content-center">
          <Row xs={2}>
            <div className="col-md-6 mt-3">
              <Select
                name="form-field-name"
                value={this.state.decreaseReason}
                inModal={true}
                placeholder="علت کاهش اعتبار"
                options={decreaseReasonList}
                onChange={this.changeDecreaseReason}
                className={selectClassD}
              />
            </div>
            {formD}
          </Row>
          <div className="row justify-content-center">
            <Button btnType="Success" clicked={this.decreaseSubmit}>
              ثبت
            </Button>
          </div>
        </div>
      </div>
    );

    const blockElementsArray = [];
    for (let key in this.state.blockDescription) {
      blockElementsArray.push({
        id: key,
        config: this.state.blockDescription[key],
      });
    }
    let blockForm = blockElementsArray.map((formElement) => {
      let className = "12 mt-3";
      if (formElement.id == "comment") {
        className = "12 mt-3";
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
          errorMessage={formElement.config.errorMessage}
          col={className}
          changed={(event) =>
            this.inputChangedHandlerBlock(event, formElement.id)
          }
        />
      );
    });
    const marketer = (
      <div>
        <div className="row justify-content-center">
          آیا می خواهید این مشتری بازاریاب شود؟
        </div>
        <div className="row justify-content-center mt-5">
          <Button btnType="Success" clicked={this.assignAsMarketerSubmit}>
            بله
          </Button>
        </div>
      </div>
    );
    const block = (
      <div>
        <div className="row justify-content-center">
          {this.state.isBlock == false ? (
            <>{blockForm}</>
          ) : (
            "آیا از آنبلاک کردن مطمئن هستید؟"
          )}
        </div>
        <div className="row justify-content-center mt-5">
          <Button btnType="Success" clicked={this.blockAccountSubmit}>
            بله
          </Button>
        </div>
      </div>
    );

    let financial = "";
    if (
      this.state.transactions != null &&
      this.state.transactions.length != 0
    ) {
      financial = this.state.transactions.map((t) => {
        return <Transaction transaction={t} />;
      });
    } else {
      financial = (
        <div className="row justify-content-center">
          <div>هیچ تراکنشی وجود ندارد</div>
        </div>
      );
    }
    financial = <div className="TransactionModal">{financial}</div>;

    const formElementsArrayS = [];
    for (let key in this.state.search) {
      formElementsArrayS.push({
        id: key,
        config: this.state.search[key],
      });
    }
    let formS = formElementsArrayS.map((formElement) => {
      let className = "3 mt-3";
      if (formElement.id == "comment") {
        className = "12 mt-3";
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
          errorMessage={formElement.config.errorMessage}
          col={className}
          changed={(event) =>
            this.inputChangedHandlerSearch(event, formElement.id)
          }
        />
      );
    });
    formS = (
      <div>
        <div className="row pl-4" dir="ltr" style={{ height: "0px" }}>
          <Button btnType="Refresh" clicked={this.refresh}></Button>
        </div>
        <div className="row small-acc-srch">{formS}</div>
        <div className="row pl-3 mt-3" dir="ltr">
          <Button btnType="Search" clicked={this.search}>
            جستجو
          </Button>
        </div>
      </div>
    );
    return (
      <div>
        <Search form={formS} />
        {accountList}
        {this.state.accounts != null && this.state.accounts.length != 0 ? (
          <div className="row justify-content-center">
            <ReactPaginate
              previousLabel={"→قبلی"}
              nextLabel={"بعدی←"}
              forcePage={
                this.state.offset >= 0
                  ? this.state.offset - 1
                  : this.state.offset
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
        ) : (
          ""
        )}
        <Modal
          content={raise}
          ref="raise"
          closePermission={true}
          closeModal={(event) => this.afterCloseModal(event)}
        />
        <Modal
          content={decrease}
          ref="decrease"
          closePermission={true}
          closeModal={(event) => this.afterCloseModal(event)}
        />
        <Modal
          content={financial}
          ref="financial"
          closePermission={true}
          closeModal={(event) => this.afterCloseModal(event)}
        />
        <Modal
          content={marketer}
          ref="marketer"
          closePermission={true}
          closeModal={(event) => this.afterCloseModal(event)}
        />
        <Modal
          content={block}
          ref="block"
          closePermission={true}
          closeModal={(event) => this.afterCloseModal(event)}
        />
      </div>
    );
  }
}

export default Accounts;
