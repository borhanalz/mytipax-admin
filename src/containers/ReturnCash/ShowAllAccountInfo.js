import React, { useEffect, useState } from "react";
import fetchData from "../../shared/fetchData";
import Button from "../../components/UI/Button/Button";

const ShowAlAccountInfo = (props) => {
  const [loading, setLoading] = useState(false);
  const [returnCash, setReturnCash] = useState([]);
  const [settledReturnCashs, setSettledReturnCashs] = useState([]);
  const [credits, setCredits] = useState([]);

  useEffect(() => {
    var raw = JSON.stringify({
      returnCash: {
        id: props.returnCashId,
      },
    });
    var url = "management/api/v1/returncashs/getAccountAllReturnCash";
    fetchData(raw, url)
      .then((response) => response.json())
      .then((result) => {
        setLoading(false);
        if (result.status == "0") {
          setSettledReturnCashs(result.returnCashs);
        }
      })
      .catch((error) => setLoading(false));
    var raw = JSON.stringify({
      returnCash: {
        id: props.returnCashId,
      },
    });
    var url = "management/api/v1/returncashs/getAccountAllPaidCredit";
    fetchData(raw, url)
      .then((response) => response.json())
      .then((result) => {
        setLoading(false);
        if (result.status == "0") {
          setCredits(result.credits);
        }
      })
      .catch((error) => setLoading(false));

    var raw = JSON.stringify({
      returnCash: {
        id: props.returnCashId,
      },
    });
    var url = "management/api/v1/returncashs/calculateReturnCash";
    fetchData(raw, url)
      .then((response) => response.json())
      .then((result) => {
        setLoading(false);
        if (result.status == "0") {
          setReturnCash(result.returnCash);
        }
      })
      .catch((error) => setLoading(false));
  }, []);

  const crdts =
    credits != null && credits.length != 0 ? (
      credits.map((c) => {
        return (
          <div className="row justify-content-center">
            <div className="return-row">
              <div className="row justify-content-center">
                <div className="col-2">تاریخ ثبت:</div>
                <div className="col-2">{c.registerDate}</div>
                <div className="col-2">مبلغ:</div>
                <div className="col-2">
                  {c.amount != null && c.amount != ""
                    ? c.amount.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",")
                    : ""}{" "}
                  ریال
                </div>
                <div className="col-2">شماره کارت:</div>
                <div className="col-2">{c.bankFactorNumber}</div>
              </div>
            </div>
          </div>
        );
      })
    ) : (
      <div className="row justify-content-center">
        <div className="return-row">
          <div className="row justify-content-center">
            <div className="col-4">هیچ رکوردی برای این حساب وجود ندارد</div>
          </div>
        </div>
      </div>
    );
  const settled =
    settledReturnCashs != null && settledReturnCashs.length != 0 ? (
      settledReturnCashs.map((c) => {
        return (
          <div className="row justify-content-center">
            <div className="return-row">
              <div className="row justify-content-center">
                <div className="col-2">تاریخ ثبت:</div>
                <div className="col-2">{c.registerDate}</div>{" "}
                <div className="col-2">مبلغ تسویه شده:</div>
                <div className="col-6">
                  {c.calculatedAmount != null && c.calculatedAmount != ""
                    ? c.calculatedAmount
                        .toString()
                        .replace(/\B(?=(\d{3})+(?!\d))/g, ",")
                    : ""}{" "}
                  ریال
                </div>
              </div>
            </div>
          </div>
        );
      })
    ) : (
      <div className="row justify-content-center">
        <div className="return-row">
          <div className="row justify-content-center">
            <div className="col-4">هیچ رکوردی برای این حساب وجود ندارد</div>
          </div>
        </div>
      </div>
    );
  return (
    <>
      <div className="row justify-content-center">
        <div className="bank-card-num">
          <div className="row justify-content-center">
            <div className="col-2">شماره کارت اعلامی:</div>
            <div className="col-10" style={{ direction: "ltr" }}>
              {props.returnCash != null
                ? props.returnCash.bankCardNumber.match(/.{1,4}/g).join(" ")
                : ""}
            </div>
          </div>
        </div>
      </div>
      <div className="row justify-content-center mt-3">
        <div className="col-12 header-text">تراکنش های بانکی مشتری:</div>
      </div>
      <div>{crdts}</div>
      <div className="row justify-content-center mt-3">
        <div className="col-12  header-text">
          درخواست عودت وجه های تسویه شده:
        </div>
      </div>
      <div>{settled}</div>
      <div className="row justify-content-center mt-3">
        <div className="calc-amount">
          <div className="row justify-content-center">
            <div className="col-4">مبلغ محاسبه شده توسط سیستم:</div>
            <div className="col-7">
              {returnCash.calculatedAmount != null &&
              returnCash.calculatedAmount != ""
                ? returnCash.calculatedAmount
                    .toString()
                    .replace(/\B(?=(\d{3})+(?!\d))/g, ",")
                : ""}{" "}
              ریال
            </div>
          </div>
        </div>
      </div>
      <div className="row justify-content-center mt-3">
        <div className="col-2">
          <Button
            btnType="General"
            clicked={(event) => {
              props.changeShowAllReturns(false);
            }}
          >
            برگشت
          </Button>
        </div>
      </div>
    </>
  );
};

export default ShowAlAccountInfo;
