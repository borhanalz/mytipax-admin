import React, { useState } from "react";
import "./MissionAndRewardsManagement.css";
import TabbedPanel from "../../components/UI/Tab/Tab";
import MissionsManagement from "../../components/MissionsAndRewardsManagement/MissionsManagement";
import RewardsManagement from "../../components/MissionsAndRewardsManagement/RewardsManagement";

const MissionsAndRewardsManagement = () => {
    const [permissions, setPermissions] = useState(
        sessionStorage.getItem("permission")
    );

    const tabs = [
        {
            index: 0,
            label: "مدیریت ماموریت ها",
            value: <MissionsManagement />,
            requiredPermission: "MISSION_READ",
        },
        {
            index: 1,
            label: "مدیریت جوایز",
            value: <RewardsManagement />,
            requiredPermission: "REWARD_READ",
        },
    ];

    const allowedTabs = tabs.filter((tab) =>
        permissions.includes(tab.requiredPermission)
    );

    console.log(allowedTabs)

    return <TabbedPanel tabs={allowedTabs} />;
};

export default MissionsAndRewardsManagement;
