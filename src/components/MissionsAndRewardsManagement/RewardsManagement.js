import React, { useEffect, useState } from "react";
import Button from "../../components/UI/Button/Button";
import Spinner from "../../components/UI/Spinner/Spinner";
import RewardForm from "./RewardForm";
import fetchData from "../../shared/fetchData";
import * as FileSaver from "file-saver";
import * as XLSX from "xlsx";
import "./MissionAndRewardsManagement.css";

const RewardsManagement = () => {
    const [loading, setLoading] = useState(false);
    const [rewards, setRewards] = useState([]);
    const [editingReward, setEditingReward] = useState(null);
    const [permissions, setPermissions] = useState(
        sessionStorage.getItem("permission")
    );
    useEffect(() => {
        getRewardsData();
    }, []);

    const getRewardsData = () => {
        const raw = JSON.stringify({});
        const url = "management/api/v1/rewards/getRewards";
        setLoading(true);
        fetchData(raw, url)
            .then((response) => response.json())
            .then((result) => {
                setLoading(false);
                if (result.status === 0) {
                    setRewards(result.rewards);
                }
            })
            .catch(() => setLoading(false));
    };

    const exportToCSV = () => {
        setLoading(true);
        let count = 0;
        let exportOrder = rewards.map((p) => ({
            ردیف: ++count,
            "عنوان جایزه": p.rewardTitle,
            "نوع جایزه": p.rewardType,
            توضیحات: p.description,
            "از تاریخ": p.fromDate,
            "تا تاریخ": p.toDate,
            امتیاز: p.point,
            "لینک جایزه": p.rewardLink,
            وضعیت: p.isActive,
        }));

        const fileType =
            "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet;charset=UTF-8";
        const fileExtension = ".xlsx";
        const ws = XLSX.utils.json_to_sheet(exportOrder);
        const wb = { Sheets: { data: ws }, SheetNames: ["data"] };
        const excelBuffer = XLSX.write(wb, { bookType: "xlsx", type: "array" });
        const data = new Blob([excelBuffer], { type: fileType });
        FileSaver.saveAs(data, "Rewards" + fileExtension);
        setLoading(false);
    };

    const rewardChangeState = (reward) => {
        setLoading(true);
        const raw = JSON.stringify({ reward });
        const url = "management/api/v1/rewards/rewardChangeState";
        fetchData(raw, url)
            .then((response) => response.json())
            .then((result) => {
                setLoading(false);
                if (result.status === 0) {
                    getRewardsData();
                } else {
                    alert(result.message);
                }
            })
            .catch(() => setLoading(false));
    };


    if (editingReward) {
        return (
            <>
                {loading && <Spinner />}
                <div className="row justify-content-center mt-5" dir="rtl">
                    <div className="col-8">
                        <div className="row m-0 mb-3" style={{ justifyContent: "end" }}>
                            <div className="col-2 p-0" style={{ textAlign: "left" }}>
                                <Button btnType="General" clicked={() => setEditingReward(null)}>
                                    برگشت به لیست
                                </Button>
                            </div>
                        </div>

                        <RewardForm
                            reward={editingReward}
                            onClose={() => setEditingReward(null)}
                            onSuccess={() => {
                                getRewardsData();
                                setEditingReward(null);
                            }}
                        />
                    </div>
                </div>
            </>
        );
    }

    return (
        <>
            {loading && <Spinner />}
            <div className="row justify-content-center mt-5">
                <div className="col-8 text-center">
                    <table className="table pickupTable">
                        <tbody>
                        <tr>
                            <td className="pickupTd"></td>
                            <td className="pickupTd">وضعیت</td>
                            <td className="pickupTd">لینک جایزه</td>
                            <td className="pickupTd">امتیاز</td>
                            <td className="pickupTd">تا تاریخ</td>
                            <td className="pickupTd">از تاریخ</td>
                            <td className="pickupTd">توضیحات</td>
                            <td className="pickupTd">نوع جایزه</td>
                            <td className="pickupTd">عنوان جایزه</td>
                            <td className="pickupTd">ردیف</td>
                        </tr>
                        {rewards.map((p, index) => (
                            <tr key={index}>
                                <td>
                                    <Button disabled={!permissions?.includes("REWARD_WRITE")} btnType="Success" clicked={() => setEditingReward(p)}>
                                        ویرایش
                                    </Button>
                                </td>
                                <td>
                                    <Button
                                        btnType={p.isActive === "0" ? "Success" : "Danger"}
                                        clicked={() => rewardChangeState(p)}
                                        disabled={!permissions?.includes("REWARD_WRITE")}
                                    >
                                        {p.isActive === "0" ? "فعال کردن" : "غیرفعال کردن"}
                                    </Button>
                                </td>
                                <td>{p.rewardLink}</td>
                                <td>{p.point}</td>
                                <td>{p.toDate}</td>
                                <td>{p.fromDate}</td>
                                <td>{p.description}</td>
                                <td>{p.rewardType}</td>
                                <td>{p.rewardTitle}</td>
                                <td>{index + 1}</td>
                            </tr>
                        ))}
                        </tbody>
                    </table>

                    <div className="row m-0 mt-4" style={{ justifyContent: "end" }}>
                        <div className="col-2 p-0" style={{ textAlign: "left" }}>
                            <Button btnType="Success" clicked={getRewardsData}>
                                بروزرسانی
                            </Button>
                        </div>
                        <div className="col-2 p-0" style={{ textAlign: "left" }}>
                            <Button btnType="Success" clicked={exportToCSV}>
                                خروجی اکسل
                            </Button>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
};

export default RewardsManagement;
