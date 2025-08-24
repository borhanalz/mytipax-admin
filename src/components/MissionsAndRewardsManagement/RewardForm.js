import React, { useEffect, useState } from "react";
import Input from "../../components/UI/Input/Input";
import Button from "../../components/UI/Button/Button";
import DatePicker from "../../components/UI/DatePicker/DatePicker";
import fetchData from "../../shared/fetchData";

const RewardForm = ({ reward, onClose, onSuccess }) => {
    const [title, setTitle] = useState("");
    const [type, setType] = useState("");
    const [description, setDescription] = useState("");
    const [fromDate, setFromDate] = useState("");
    const [toDate, setToDate] = useState("");
    const [point, setPoint] = useState("");
    const [document, setDocument] = useState("");
    const [docId, setDocId] = useState("");
    const [rewardLink, setRewardLink] = useState("");
    const [currentTab, setCurrentTab] = useState(0);

    const [error, setError] = useState("");

    useEffect(() => {
        if (reward) {
            setTitle(reward.rewardTitle || "");
            setType(reward.rewardType || "");
            setDescription(reward.description || "");
            setFromDate(reward.fromDate || "");
            setToDate(reward.toDate || "");
            setPoint(reward.point || "");
            setDocId(reward.docId || "");
            setRewardLink(reward.rewardLink || "");
            setCurrentTab(reward.currentTab || 0);

            if (reward.docId) {
                const raw = JSON.stringify({ document: { id: reward.docId } });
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
    }, [reward]);

    const onFileChange = async (event) => {
        const file = event.target.files[0];
        if (!file) return;

        const fileTypeStr = file.name.split(".");
        const fileType = fileTypeStr.length > 1 ? fileTypeStr.pop() : "";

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
            reward: {
                id: reward?.id || "",
                rewardTitle: title,
                rewardType: type,
                description,
                fromDate,
                toDate,
                point,
                docId,
                document,
                rewardLink,
                currentTab,
            },
        };

        const raw = JSON.stringify(info);
        const url = "management/api/v1/rewards/updateReward";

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
            .catch(() => setError("خطا در ثبت جایزه"));
    };

    return (
        <div className="row justify-content-center mt-3" style={{ direction: "rtl" }}>
            <div className="discount-form">
                <div className="row pl-4 pr-4">
                    <Input
                        elementType="input"
                        elementConfig={{ type: "text", placeholder: "عنوان جایزه" }}
                        value={title}
                        changed={(e) => setTitle(e.target.value)}
                        col="6 mt-2"
                    />
                    <Input
                        elementType="input"
                        elementConfig={{ type: "text", placeholder: "نوع جایزه" }}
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
                        elementConfig={{ type: "text", placeholder: "لینک جایزه" }}
                        value={rewardLink}
                        changed={(e) => setRewardLink(e.target.value)}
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
                        <input type="file" onChange={onFileChange} />
                    </div>
                    <div className="col-12 mt-3 text-center">
                        {document && document.content && (
                            <img src={document.content} alt="reward-doc" height="150" />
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

export default RewardForm;
