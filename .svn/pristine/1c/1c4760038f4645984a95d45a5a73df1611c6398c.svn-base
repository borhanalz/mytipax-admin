import React from "react";
import TabbedPanel from "../UI/Tab/Tab";
import Marketer from "./Marketer/Marketer";
import MarketerDetail from "./MarketerDetail/MarketerDetail";

const AccountReports = (props) => {
    const tabs = [
        {
            index: 0,
            label: "گزارش بازاریابان",
            value: <Marketer />
        },
        {
            index: 1,
            label: "ریز گذارش عملیات بازاریابان",
            value: <MarketerDetail />
        },
    ]
    return (
        <div className="row justify-content-center">
            <div className="col-8">
                <TabbedPanel tabs={tabs} />
            </div>
        </div>
    )
}

export default AccountReports;