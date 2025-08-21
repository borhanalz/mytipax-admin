import React, { useEffect, useState } from "react";
import { toast } from "react-toastify";
import FetchData from "../../../shared/fetchData";
import Button from "../../UI/Button/Button";
import SelectBox from "../../UI/Select/Select";

const ChangeBranch = (props) => {
  const [branches, setBranches] = useState([]);
  const [orderBranch, setOrderBranch] = useState("");
  const [invalidForm, setInvalidForm] = useState(false);
  const [rerender, setRerender] = useState(false);

  useEffect(() => {
    var cInfo = {
      pl: "1000",
      pn: "1",
    };
    var cRaw = JSON.stringify(cInfo);
    var cUrl = "management/api/v1/orders/getBranches";
    FetchData(cRaw, cUrl)
      .then((response) => response.json())
      .then((result) => {
        if (result.status == "0") {
          setBranches(result.branches);
        }
      })
      .catch((error) => console.log(error));
  }, []);

  const changeBranchSubmit = (event) => {
    if (orderBranch == null || orderBranch == "") {
      setInvalidForm(true);
      setRerender(!rerender);
    }
    if (orderBranch != "" && props.orderId != "") {
      var info = {
        branchId: orderBranch.value,
        orderId: props.orderId,
        version: "mtpx001",
      };
      var raw = JSON.stringify(info);
      var url = "management/api/v1/orders/changeBranchMonitorOrder";
      FetchData(raw, url)
        .then((response) => response.json())
        .then((result) => {
          if (result.status == "0") {
            props.closeModal();
          } else {
            toast.error(result.persianMessage);
          }
        })
        .catch((error) => console.log(error));
    }
  };

  const changeBranchOrder = (selectedOption) => {
    setOrderBranch(selectedOption);
  };
  let branchList = [];
  if (branches != null && branches.length != 0) {
    branches.map((b) => {
      branchList.push({
        value: b.id,
        label: b.name,
      });
    });
  }
  return (
    <div className="FinalOrdrsModal">
      <div className="row justify-content-center">
        <div className="col-md-8 mt-4">
          <SelectBox
            name="form-field-name"
            value={orderBranch}
            placeholder="شعبه مبدا"
            options={branchList}
            inModal={true}
            onChange={changeBranchOrder}
            className="FinalOrdrsSelectBox"
          />
        </div>
      </div>
      <div className="row justify-content-center mt-5">
        <Button btnType="Success" clicked={changeBranchSubmit}>
          ثبت
        </Button>
      </div>
    </div>
  );
};

export default ChangeBranch;
