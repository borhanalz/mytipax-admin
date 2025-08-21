import React, { Component } from "react";
import "./RaiseCredit.css";
import FetchData from "../../shared/fetchData";
import Input from "../UI/Input/Input";
import Button from "../UI/Button/Button";
import Spinner from "../UI/Spinner/Spinner";
import Modal from "../UI/Modal/Modal";

class RaiseCredit extends Component {
  state = {
    raise: {
      amount: {
        elementConfig: {
          type: "text",
          placeholder: "مبلغ",
        },
        value: "",
        valid: true,
        validation: "required",
      },
    },
    loading: false,
    token: "",
    url: "",
  };

  componentDidMount() {
    this.setState({ loading: true });
    const voiceOrderId = new URLSearchParams(window.location.search).get(
      "voiceOrderId"
    );
    const orderId = new URLSearchParams(window.location.search).get("orderId");
    const optId = new URLSearchParams(window.location.search).get("optionId");
    const optType = new URLSearchParams(window.location.search).get("type");
    var raw = JSON.stringify({ voiceOrder: { id: voiceOrderId } });
    var url = "management/api/v1/orders/getVoiceOrderAccountToken";
    FetchData(raw, url)
      .then((response) => response.json())
      .then((result) => {
        this.setState({ token: result.token, loading: false });
      })
      .catch((error) => this.setState({ loading: false }));
  }

  goToRaiseCredit = (event) => {
    this.setState({ loading: true });
    var raw = JSON.stringify({
      amount: this.state.raise.amount.value.toString().replace(/[^0-9]/g, ""),
      callBackUrlFailure: "http://86.104.33.125:8083/ERROR-RAISE-CREDIT",
      callBackUrlSuccess: "http://86.104.33.125:8083/SUCCESS-RAISE-CREDIT",
      token: this.state.token,
    });
    var url = "api/v1/credits/raiseCredit";
    FetchData(raw, url)
      .then((response) => response.json())
      .then((result) => {
        this.setState({ loading: false });
        if (result.status === 0) {
          this.setState({ url: result.bankUrl });
          this.refs.child.openModal();
        }
      })
      .catch((error) => this.setState({ loading: false }));
  };
  urlBankSubmit = (event) => {
    this.props.closeModal();
    this.refs.child.closeModal();
    window.open(this.state.url);
  };

  inputChangeHandler = (event, name) => {
    let val = event.target.value.toString().replace(/[^0-9]/g, "");
    let value = val.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
    let amount = this.state.raise;
    amount[name].value = value;
    amount[name].valid = true;
    this.setState({ amount });
  };

  afterCloseModal = (event) => {};
  render() {
    const elementsArray = [];
    for (let key in this.state.raise) {
      elementsArray.push({
        id: key,
        config: this.state.raise[key],
      });
    }
    let form = elementsArray.map((formElement) => {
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
            changed={(event) => this.inputChangeHandler(event, formElement.id)}
          />
        </div>
      );
    });
    const raiseAmountContent = (
      <div>
        <div className="row justify-content-center">
          مبلغ &ensp;
          {this.state.raise.amount.value
            .toString()
            .replace(/\B(?=(\d{3})+(?!\d))/g, ",")}
          &ensp; تومان افزایش موجودی را تایید می کنید؟
        </div>
        <div className="row justify-content-center mt-5">
          <Button btnType="Success" clicked={this.urlBankSubmit}>
            بله
          </Button>
        </div>
      </div>
    );

    let spinner = this.state.loading ? <Spinner /> : "";
    return (
      <div className="row justify-content-center">
        {spinner}
        <div className="RaiseFormCntnr">
          <div className="RaiseForm">
            <div className="row justify-content-center">
              لطفا مبلغ مورد نظر را وارد کنید
            </div>
            <div className="row justify-content-center">
              {form} <span className="PriceLabel">تومان</span>
            </div>
          </div>
          <div className="row w-100 justify-content-center mt-2 mb-3">
            <div className="col-6 text-left">
              <Button btnType="Success" clicked={this.goToRaiseCredit}>
                تایید
              </Button>
            </div>
          </div>
        </div>
        <Modal
          content={raiseAmountContent}
          ref="child"
          closePermission={true}
          closeModal={(event) => this.afterCloseModal(event)}
        />
      </div>
    );
  }
}

export default RaiseCredit;
