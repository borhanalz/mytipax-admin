import { useEffect, useState } from "react";
import fetchData from "../../../shared/fetchData";
import Select from "../../../components/UI/Select/Select";
import Button from "../../../components/UI/Button/Button";
import { toast } from "react-toastify";

const ChangeBranch = (props) => {
  const [branches, setBranches] = useState([]);
  const [orderBranch, setOrderBranch] = useState("");

  useEffect(() => {
    var cInfo = {
      pl: "1000",
      pn: "1",
    };
    var cRaw = JSON.stringify(cInfo);
    var cUrl = "management/api/v1/orders/getBranches";
    fetchData(cRaw, cUrl)
      .then((response) => response.json())
      .then((result) => {
        setBranches(result.branches);
      })
      .catch((error) => console.log(error));
  }, []);
  const changeBranchOrder = (selectedOption) => {
    setOrderBranch(selectedOption);
  };
  const changeBranchSubmit = (id) => {
    if (orderBranch != "" && id != "") {
      var info = {
        branchId: orderBranch.value,
        orderId: props.orderId,
      };
      var raw = JSON.stringify(info);
      var url = "management/api/v1/orders/changeBranch";
      fetchData(raw, url)
        .then((response) => response.json())
        .then((result) => {
          if (result.status == "0") {
            props.reloadGrid();
          } else {
            toast.error(result.persianMessage);
          }
        })
        .catch((error) => console.log(error));
    }
  };
  let branchesList = [];
  if (branches != null && branches.length != 0) {
    let branchList = [...branches];
    branchList.map((b) => {
      branchesList.push({
        value: b.id,
        label: b.name,
      });
    });
  }
  return (
    <div className="FinalOrdrsModal">
      <div className="row justify-content-center">
        <div className="col-md-8 mt-4">
          <Select
            name="form-field-name"
            value={orderBranch}
            placeholder="شعبه مبدا"
            options={branchesList}
            inModal={true}
            onChange={changeBranchOrder}
            className="FinalOrdrsSelectBox"
          />
        </div>
      </div>
      <div className="row justify-content-center mt-5">
        <Button btnType="Success" clicked={() => changeBranchSubmit()}>
          ثبت
        </Button>
      </div>
    </div>
  );
};
export default ChangeBranch;
