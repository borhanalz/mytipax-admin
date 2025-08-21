import React, { useState } from "react";
import "./ReturnCash.css";
import Button from "../UI/Button/Button";
import Modal from "../UI/Modal/Modal";
import fetchData from "../../shared/fetchData";
import Transaction from "../Account/Transaction/Transaction";
import ConfirmReturnCash from "./operations/ConfirmReturnCash";

const ReturnCash = (props) => {
  const [loading, setLoading] = useState(false);
  const [modalContent, setModalContent] = useState(false);
  const [forTransaction, setForTransaction] = useState(false);
  const child = React.useRef();

  const confirmReturnCash = () => {
    setModalContent(
      <ConfirmReturnCash
        id={props.returnCash.id}
        closeModal={() => child.current.closeModal()}
        closeAndReload={() => {
          child.current.closeModal();
          props.reloadGrid();
        }}
      />
    );
    child.current.openModal();
  };
  const afterCloseModal = (event) => {
    setForTransaction(false);
  };
  const financialTransactional = (event) => {
    var info = {
      account: {
        id: props.returnCash.accountId,
      },
    };
    var raw = JSON.stringify(info);
    var url = "management/api/v1/accounts/getAccountTransactions";
    fetchData(raw, url)
      .then((response) => response.json())
      .then((result) => {
        if (result.status == "0") {
          setForTransaction(true);
          const trns = result.transactions?.map((t) => {
            return <Transaction transaction={t} />;
          });
          setModalContent(trns);
          child.current.openModal();
        }
      })
      .catch((error) => console.log(error));
  };
  return (
    <div className="row justify-content-center">
      <div className="return-row" style={{ fontSize: "12px" }}>
        <div className="row justify-content-center">
          <div className="col-2">نام مشتری:</div>
          <div className="col-2">{props.returnCash.accountName}</div>
          <div className="col-2">نام خانوادگی مشتری:</div>
          <div className="col-2">{props.returnCash.accountLastName}</div>
          <div className="col-2">تلفن همراه مشتری:</div>
          <div className="col-2">{props.returnCash.accountCellNumber}</div>
        </div>
        <div className="row mt-3">
          <div className="col-2">تاریخ ثبت:</div>
          <div className="col-2">{props.returnCash.registerDate}</div>
          <div className="col-2">شماره حساب کاربر:</div>
          <div className="col-6" dir="ltr">
            {props.returnCash.bankCardNumber != null &&
            props.returnCash.bankCardNumber != ""
              ? props.returnCash.bankCardNumber.match(/.{1,4}/g).join(" ")
              : ""}
          </div>
        </div>

        <div className="row mt-3">
          {props.settled != null && props.settled == true ? (
            <>
              <div className="col-2">نوع تسویه:</div>
              <div className="col-2">
                {!!props.returnCash.settlementType &&
                props.returnCash.settlementType === "TOTAL"
                  ? "تسویه کل مبلغ"
                  : props.returnCash.settlementType === "PARTIAL"
                  ? "تسویه بخشی از مبلغ"
                  : props.returnCash.settlementType === "REJECT"
                  ? "مشمول پرداخت نمیباشد"
                  : ""}
              </div>
              <div className="col-2">مبلغ تسویه:</div>
              <div className="col-2">
                {props.returnCash.settledAmount
                  ?.toString()
                  .replace(/\B(?=(\d{3})+(?!\d))/g, ",")}
              </div>
            </>
          ) : (
            ""
          )}
          {props.settled != null && props.settled == true ? (
            <>
              <div className="col-2">مبلغ محاسبه شده:</div>
              <div className="col-2">
                {props.returnCash.calculatedAmount != null &&
                props.returnCash.calculatedAmount != ""
                  ? props.returnCash.calculatedAmount
                      .toString()
                      .replace(/\B(?=(\d{3})+(?!\d))/g, ",")
                  : ""}{" "}
                ریال
              </div>
            </>
          ) : (
            ""
          )}
        </div>
        <div className="row mt-3" dir="ltr">
          {props.settled != null && props.settled == false ? (
            <>
              <div className="col-2">
                <Button
                  btnType="General"
                  clicked={(event) => confirmReturnCash()}
                >
                  تسویه
                </Button>
              </div>
              <div className="col-2">
                <Button
                  btnType="General"
                  clicked={(event) =>
                    props.getAccountAllReturnCash(event, props.returnCash.id)
                  }
                >
                  بررسی درخواست
                </Button>
              </div>
              <div className="col-2">
                <Button
                  btnType="General"
                  clicked={(event) => financialTransactional(event)}
                >
                  ریز تراکنش مالی
                </Button>
              </div>
            </>
          ) : (
            <div className="col-2">
              <Button
                btnType="General"
                clicked={(event) => financialTransactional(event)}
              >
                ریز تراکنش مالی
              </Button>
            </div>
          )}
        </div>
      </div>
      <Modal
        with={forTransaction ? "900px" : ""}
        content={modalContent}
        ref={child}
        closePermission={true}
        closeModal={(event) => afterCloseModal(event)}
      />
    </div>
  );
};
export default ReturnCash;
