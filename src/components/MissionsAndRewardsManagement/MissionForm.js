import React, { useEffect, useState } from "react";
import Input from "../../components/UI/Input/Input";
import Button from "../../components/UI/Button/Button";
import DatePicker from "../../components/UI/DatePicker/DatePicker";
import ContentForm from "../../components/UI/ContentForm/ContentForm";
import fetchData from "../../shared/fetchData";

const MissionForm = ({ mission, onClose, onSuccess }) => {
    const [title, setTitle] = useState("");
    const [type, setType] = useState("");
    const [description, setDescription] = useState("");
    const [fromDate, setFromDate] = useState("");
    const [toDate, setToDate] = useState("");
    const [point, setPoint] = useState("");
    const [document, setDocument] = useState("");
    const [docId, setDocId] = useState("");
    const [missionLink, setMissionLink] = useState("");
    const [currentTab, setCurrentTab] = useState(0);

    const [error, setError] = useState("");

    useEffect(() => {
        if (mission) {
            setTitle(mission.missionTitle || "");
            setType(mission.missionType || "");
            setDescription(mission.description || "");
            setFromDate(mission.fromDate || "");
            setToDate(mission.toDate || "");
            setPoint(mission.point || "");
            setDocId(mission.docId || "");
            setMissionLink(mission.missionLink || "");
            setCurrentTab(mission.currentTab || 0);

            if (mission.docId) {
                const raw = JSON.stringify({ document: { id: mission.docId } });
                const url = "management/api/v1/documents/getDocumentInfo";

                fetchData(raw, url)
                    .then((res) => res.json())
                    .then((result) => {
                        if (result.status === 0 && result.document) {
                            const doc = result.document;
                            doc.content = "data:image/png;base64," + result.document.content;
                            setDocument(doc);
                        }
                    })
                    .catch((e) => console.error("Failed to load document:", e));
            }
        }
    }, [mission]);

    const onFileChange = async (event) => {
        const file = event.target.files[0];
        if (!file) return;

        let fileTypeStr = file.name.split(".");
        let fileType = fileTypeStr.length > 1 ? fileTypeStr.pop() : "";

        const base64File = await toBase64(file);
        const doc = {
            content: base64File,
            fileName: file.name,
            fileType: fileType,
        };
        setDocument(doc);
        setDocId("");
    };

    const toBase64 = (file) =>
        new Promise((resolve, reject) => {
            if (file.size > 0) {
                const reader = new FileReader();
                reader.onload = (e) => resolve(e.target.result);
                reader.onerror = (err) => reject(err);
                reader.readAsDataURL(file);
            }
        });

    const submitHandler = () => {
        const info = {
            mission: {
                id: mission?.id || "",
                missionTitle: title,
                missionType: type,
                description,
                fromDate,
                toDate,
                point,
                docId,
                document,
                missionLink,
                currentTab,
            },
        };

        const raw = JSON.stringify(info);
        const url ="management/api/v1/missions/updateMission"

        fetchData(raw, url)
            .then((res) => res.json())
            .then((result) => {
                if (result.status === 0) {
                    onSuccess();
                    onClose();
                } else {
                    setError(result.message);
                }
            })
            .catch((e) => setError("خطا در ثبت ماموریت"));
    };

    return (
        <div className="row justify-content-center mt-3" style={{direction:'rtl'}}>
            <div className="discount-form">
                <div className="row pl-4 pr-4">
                    <Input
                        elementType="input"
                        elementConfig={{ type: "text", placeholder: "عنوان ماموریت" }}
                        value={title}
                        changed={(e) => setTitle(e.target.value)}
                        col="6 mt-2"
                    />
                    <Input
                        elementType="input"
                        elementConfig={{ type: "text", placeholder: "نوع ماموریت" }}
                        value={type}
                        changed={(e) => setType(e.target.value)}
                        col="6 mt-2"
                    />
                    <Input
                        elementType="input"
                        elementConfig={{ type: "text", placeholder: "توضیحات" }}
                        value={description}
                        changed={(e) => setDescription(e.target.value)}
                        col="12 mt-2"
                    />
                    <DatePicker
                        col="6 mt-2"
                        search={true}
                        value={fromDate}
                        placeHolder="از تاریخ"
                        change={(unix, formatted) => setFromDate(formatted)}
                    />
                    <DatePicker
                        col="6 mt-2"
                        value={toDate}
                        search={true}
                        placeHolder="تا تاریخ"
                        change={(unix, formatted) => setToDate(formatted)}
                    />
                    <Input
                        elementType="input"
                        elementConfig={{ type: "number", placeholder: "امتیاز" }}
                        value={point}
                        changed={(e) => setPoint(e.target.value)}
                        col="6 mt-2"
                    />
                    <Input
                        elementType="input"
                        elementConfig={{ type: "text", placeholder: "لینک ماموریت" }}
                        value={missionLink}
                        changed={(e) => setMissionLink(e.target.value)}
                        col="12 mt-2"
                    />
                    <div className="col-12 mt-2">
                        <label>
                            <input
                                type="checkbox"
                                checked={currentTab === "1"}
                                onChange={(e) => setCurrentTab(e.target.checked ? 1 : 0)}
                            />{" "}
                            باز کردن در تب جاری
                        </label>
                    </div>
                    <div className="col-6 mt-3">
                        <input type="file" onChange={(e) => onFileChange(e)} />
                    </div>
                    <div className="col-12 mt-3 text-center">
                        {document && document.content && (
                            <img src={document.content} alt="mission-doc" height="150" />
                        )}
                    </div>
                </div>
                {error && (
                    <div>
                        <div>
                            <p>{error}</p>
                            <Button btnType="General" clicked={() => setError("")}>
                                بستن
                            </Button>
                        </div>
                    </div>
                )}
                <div className="row pl-4 pr-4 mt-4">
                    <div className="col-6 text-center">
                        <Button btnType="General" clicked={onClose}>
                            برگشت
                        </Button>
                    </div>
                    <div className="col-6 text-center">
                        <Button btnType="Success" clicked={submitHandler}>
                            ثبت
                        </Button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default MissionForm;
