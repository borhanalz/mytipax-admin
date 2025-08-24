import React, { useEffect, useState } from "react";
import Button from "../../components/UI/Button/Button";
import Spinner from "../../components/UI/Spinner/Spinner";
import MissionForm from "./MissionForm";
import fetchData from "../../shared/fetchData";
import * as FileSaver from "file-saver";
import * as XLSX from "xlsx";
import "./MissionAndRewardsManagement.css";

const MissionsManagement = () => {
    const [loading, setLoading] = useState(false);
    const [missions, setMissions] = useState([]);
    const [editingMission, setEditingMission] = useState(null);
    const [permissions, setPermissions] = useState(
        sessionStorage.getItem("permission")
    );
    useEffect(() => {
        getMissionsData();
    }, []);

    const getMissionsData = () => {
        const raw = JSON.stringify({});
        const url = "management/api/v1/missions/getMissions";
        setLoading(true);
        fetchData(raw, url)
            .then((response) => response.json())
            .then((result) => {
                setLoading(false);
                if (result.status === 0) {
                    setMissions(result.missions || []);
                }
            })
            .catch(() => setLoading(false));
    };

    const exportToCSV = () => {
        setLoading(true);
        let count = 0;
        const exportOrder = missions.map((p) => ({
            "ردیف": ++count,
            "عنوان ماموریت": p.missionTitle,
            "نوع ماموریت": p.missionType,
            "توضیحات": p.description,
            "از تاریخ": p.fromDate,
            "تا تاریخ": p.toDate,
            "لینک ماموریت": p.missionLink,
            "امتیاز": p.point,
            "وضعیت": p.isActive,
        }));

        const fileType = "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet;charset=UTF-8";
        const fileExtension = ".xlsx";
        const ws = XLSX.utils.json_to_sheet(exportOrder);
        const wb = { Sheets: { data: ws }, SheetNames: ["data"] };
        const excelBuffer = XLSX.write(wb, { bookType: "xlsx", type: "array" });
        const data = new Blob([excelBuffer], { type: fileType });
        FileSaver.saveAs(data, "Missions" + fileExtension);
        setLoading(false);
    };

    const missionChangeState = (mission) => {
        setLoading(true);
        const raw = JSON.stringify({ mission });
        const url = "management/api/v1/missions/missionChangeState";
        fetchData(raw, url)
            .then((response) => response.json())
            .then((result) => {
                setLoading(false);
                if (result.status === 0) {
                    getMissionsData();
                } else {
                    alert(result.message);
                }
            })
            .catch(() => setLoading(false));
    };

    if (editingMission) {
        return (
            <>
                {loading && <Spinner />}
                <div className="row justify-content-center mt-5">
                    <div className="col-8">
                        <div className="row m-0 mb-3" style={{ justifyContent: "end" }}>
                            <div className="col-2 p-0" style={{ textAlign: "left" }}>
                                <Button btnType="General" clicked={() => setEditingMission(null)}>
                                    برگشت به لیست
                                </Button>
                            </div>
                        </div>

                        <MissionForm
                            mission={editingMission}
                            onClose={() => setEditingMission(null)}
                            onSuccess={() => {
                                getMissionsData();
                                setEditingMission(null);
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
                            <td className="pickupTd">امتیاز</td>
                            <td className="pickupTd">لینک ماموریت</td>
                            <td className="pickupTd">تا تاریخ</td>
                            <td className="pickupTd">از تاریخ</td>
                            <td className="pickupTd">توضیحات</td>
                            <td className="pickupTd">نوع ماموریت</td>
                            <td className="pickupTd">عنوان ماموریت</td>
                            <td className="pickupTd">ردیف</td>
                        </tr>
                        {missions.map((p, index) => (
                            <tr key={index}>
                                <td>
                                    <Button disabled={!permissions?.includes("MISSION_WRITE")} btnType="Success" clicked={() => setEditingMission(p)}>
                                        ویرایش
                                    </Button>
                                </td>
                                <td>
                                    <Button
                                        btnType={p.isActive === "0" ? "Success" : "Danger"}
                                        clicked={() => missionChangeState(p)}
                                        disabled={!permissions?.includes("MISSION_WRITE")}
                                    >
                                        {p.isActive === "0" ? "فعال کردن" : "غیرفعال کردن"}
                                    </Button>
                                </td>
                                <td>{p.point}</td>
                                <td>{p.missionLink}</td>
                                <td>{p.toDate}</td>
                                <td>{p.fromDate}</td>
                                <td>{p.description}</td>
                                <td>{p.missionType}</td>
                                <td>{p.missionTitle}</td>
                                <td>{index + 1}</td>
                            </tr>
                        ))}
                        </tbody>
                    </table>

                    <div className="row m-0 mt-4" style={{ justifyContent: "end" }}>
                        <div className="col-2 p-0" style={{ textAlign: "left" }}>
                            <Button btnType="Success" clicked={getMissionsData}>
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

export default MissionsManagement;
