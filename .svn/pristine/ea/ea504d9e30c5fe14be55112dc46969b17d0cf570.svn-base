import React from "react";
import TabbedPanel from "../UI/Tab/Tab";
import OrderAccount from "./OrderAccount/OrderAccount";
import Tooltip from "../UI/Tooltip/Tooltip";
import WithPickupOrders from "./WithPickupOrders/WithPickupOrders";
import WithoutOrder from "./WithoutOrder/WithoutOrder";
import LastOrderNotPickup from "./LastOrderNotPickup/LastOrderNotPickup";
import WithoutOrderBetweenDates from "./WithoutOrderBetweenDates/WithoutOrderBetweenDates";
import WithOrder from "./WithOrder/WithOrder";
import HasOrderWithCustomDate from "./HasOrderWithCustomDate/HasOrderWithCustomDate";
import FirstOrder from "./FirstOrder/FirstOrder";

const AccountReports = (props) => {
    const tabs = [
        {
            index: 0,
            label: "تراکم سفارش هر مشتری",
            value: <OrderAccount />
        },
        {
            index: 1,
            label: "اولین سفارش مشتریان",
            value: <FirstOrder />
        },
        {
            index: 2,
            label: <Tooltip text="مشتریانی که حداقل یک سفارش آنها جمع آوری شده است" head="با سفارش جمع آوری شده" />,
            value: <WithPickupOrders />
        },
        {
            index: 3,
            label: <Tooltip text="مشتریانی که تا کنون هیچ سفارشی ثبت نکرده اند" head="مشتریان بدون سفارش" />,
            value: <WithoutOrder />
        },
        {
            index: 4,
            label: <Tooltip text="مشتریانی که در یک بازه زمانی سفارش ثبت کرده اند و در یک بازه زمانی سفارشی ثبت نکرده اند." head="ثبت شده ها و نشده ها" />,
            value: <HasOrderWithCustomDate />
        },
        {
            index: 5,
            label: "آخرین سفارش جمع نشده",
            value: <LastOrderNotPickup />
        },
        {
            index: 6,
            label: <Tooltip text="مشتریانی که در یک بازه زمانی مشخص هیچ سفارشی ثبت نکرده اند" head="مشتریان بدون سفارش در بازه" />,
            value: <WithoutOrderBetweenDates />
        },
        {
            index: 7,
            label: "مشتریان با بیش از یک سفارش",
            value: <WithOrder />
        },
    ]
    return (
        <TabbedPanel tabs={tabs} />
    )
}

export default AccountReports;