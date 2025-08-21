import { useEffect, useState } from "react";
import fetchData from "../../shared/fetchData";
import * as FileSaver from "file-saver";
import * as XLSX from "xlsx";
import Button from "../../components/UI/Button/Button";
import { Grid } from "@material-ui/core";
import ExcelPage from "../../components/UI/ExcelPage/ExcelPage";
import Spinner from "../../components/UI/Spinner/Spinner";
import Sample from "../../assets/excels/batchOrder.xlsx";

const CancelBatchOrders = () => {
  const [cancelReasons, setCancelReasons] = useState([]);
  const [showError, setShowError] = useState(false);
  const [showResult, setShowResult] = useState(false);
  const [errorContent, setErrorContent] = useState("");
  const [batchResponses, setBatchResponses] = useState([]);
  const [cols, setCols] = useState([]);
  const [rows, setRows] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {}, [showResult]);
  useEffect(() => {
    var crInfo = {};
    var crRaw = JSON.stringify(crInfo);
    var crUrl = "management/api/v1/orders/getCancelReasons";
    fetchData(crRaw, crUrl)
      .then((response) => response.json())
      .then((result) => {
        setCancelReasons(result.cancelReasons);
      })
      .catch((error) => console.log(error));
  }, []);

  const exportToCSV = (event) => {
    let exportResult = [];
    let count = 0;
    const order = cancelReasons.map((o) => {
      count++;
      exportResult.push({
        ردیف: count,
        "شناسه دلیل": o.id,
        "شرح دلیل": o.description,
      });
    });

    const fileType =
      "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet;charset=UTF-8";
    const fileExtension = ".xlsx";
    const ws = XLSX.utils.json_to_sheet(exportResult);
    const wb = { Sheets: { data: ws }, SheetNames: ["data"] };
    const excelBuffer = XLSX.write(wb, {
      bookType: "xlsx",
      type: "array",
    });
    const data = new Blob([excelBuffer], { type: fileType });
    FileSaver.saveAs(data, "دلایل کنسلی" + fileExtension);
  };
  const getExcelData = (resp, name) => {
    setShowError(false);
    if (
      !!name &&
      name !== "" &&
      name.split("").reverse().join("").split(".")[0] !== "xlsx" &&
      name.split("").reverse().join("").split(".")[0] !== "xls" &&
      name.split("").reverse().join("").split(".")[0] !== "mtlx"
    ) {
      setShowError(true);
      const content = (
        <div className="row w-100">
          <div className="batch-error">فرمت فایل صحیح نیست!</div>
        </div>
      );
      setErrorContent(content);
      return;
    }
    let rows = [];
    const header = resp.rows[0];
    resp.rows.slice(1).map((r) => {
      let row = [];
      let count = 0;
      for (let i in header) {
        count = i;
        if (r.length === header.length) {
          row.push(r[i] != undefined ? r[i] : "");
        }
      }

      if (!!row && row.length > 0) {
        if (row.filter((r) => r == "").length == 0) {
          rows.push(Object.values(row));
        }
      }
    });
    setCols(resp.cols);
    setRows(rows);
  };
  const batchCancelOrdersSubmit = () => {
    setBatchResponses([]);
    setShowResult(false);
    const orders = [];
    rows.map((r) => {
      orders.push({
        orderNumber: r[0],
        reasonId: r[1],
      });
      setLoading(true);
      var raw = JSON.stringify({ orders: orders });
      var url = "management/api/v1/orders/cancelBatchOrdersByManagement";
      fetchData(raw, url)
        .then((response) => response.json())
        .then((res) => {
          setLoading(false);
          if (res.status == "0") {
            setBatchResponses(res.orders);
            setShowResult(true);
          }
          //  else if (res.message == 'INVALID_INPUT') {
          //     toast.error("ورودی نامعتبر");
          // }
        })
        .catch((error) => setLoading(false));
    });
  };
  const data = [
    { index: 0, guid: "123" },
    { index: 1, guid: "123" },
  ];

  return (
    <>
      {loading ? <Spinner /> : ""}
      <div className="row justify-content-center w-100" dir="ltr">
        <Grid lg={6} md={8} sm={11} xs={12}>
          <div
            style={{
              boxShadow: "1px 1px 3px 3px rgba(14, 45, 136, 0.2)",
              paddingBottom: "30px",
              backgroundColor: "white",
            }}
          >
            <div className="row justify-content-center w-100 mt-5">
              <span
                style={{ fontSize: 16, fontWeight: "bold" }}
                className="mt-3"
              >
                لغو سفارش گروهی
              </span>
            </div>
            <div className="row justify-content-center w-100 mt-5">
              <Grid
                lg={2}
                md={2}
                sm={6}
                xs={6}
                style={{ justifyContent: "center" }}
              >
                <div className="fileHeader">
                  <a href={Sample} className="sample" download>
                    نمونه فایل
                  </a>
                </div>
              </Grid>
              <Grid
                lg={10}
                md={10}
                sm={6}
                xs={6}
                style={{ justifyContent: "center" }}
              >
                نمونه فایل را میتوانید از لینک مقایل دریافت نمایید
              </Grid>
            </div>
            <div className="row justify-content-center w-100 mt-5 pl-3 pr-3">
              <ExcelPage
                getExcelData={getExcelData}
                fileName="Excel"
                data={data}
              />
              <Button btnType="Success" clicked={batchCancelOrdersSubmit}>
                بارگذاری فایل
              </Button>
            </div>
            {showResult && (
              <>
                <div className="row justify-content-center w-100 m-0 pl-3 pr-3">
                  <div
                    style={{
                      padding: 5,
                      backgroundColor: "#007752",
                      borderTopLeftRadius: 5,
                      borderTopRightRadius: 5,
                      width: "100%",
                    }}
                  >
                    <div className="row justify-content-center w-100 m-0">
                      <Grid
                        lg={6}
                        md={6}
                        sm={6}
                        xs={6}
                        style={{
                          color: "white",
                          fontSize: 14,
                          fontWeight: "bold",
                          justifyContent: "center",
                          textAlign: "center",
                        }}
                      >
                        نتیجه
                      </Grid>
                      <Grid
                        lg={6}
                        md={6}
                        sm={6}
                        xs={6}
                        style={{
                          color: "white",
                          fontSize: 14,
                          fontWeight: "bold",
                          justifyContent: "center",
                          textAlign: "center",
                        }}
                      >
                        شماره سفارش
                      </Grid>
                    </div>
                  </div>
                </div>
                {batchResponses?.map((b) => {
                  console.log(b);
                  return (
                    <>
                      <div className="row justify-content-center w-100">
                        <Grid
                          lg={6}
                          md={6}
                          sm={6}
                          xs={6}
                          style={{
                            justifyContent: "center",
                            textAlign: "center",
                          }}
                        >
                          {b.persianResult}
                        </Grid>
                        <Grid
                          lg={6}
                          md={6}
                          sm={6}
                          xs={6}
                          style={{
                            justifyContent: "center",
                            textAlign: "center",
                          }}
                        >
                          {b.orderNumber}
                        </Grid>
                      </div>

                      <div className="row justify-content-center w-100 m-0 pl-3 pr-3">
                        <div
                          style={{
                            padding: 5,
                            borderTopLeftRadius: 5,
                            borderTopRightRadius: 5,
                            width: "100%",
                          }}
                        >
                          <div className="row justify-content-center w-100 m-0">
                            <span
                              style={{
                                borderBottom: "1px solid gray",
                                width: "100%",
                                height: "1px",
                              }}
                            ></span>
                          </div>
                        </div>
                      </div>
                    </>
                  );
                })}
              </>
            )}
          </div>
        </Grid>
      </div>
    </>
  );
};
export default CancelBatchOrders;
