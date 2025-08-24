import React, { useEffect, useState } from "react";
import { Route, Switch, withRouter } from "react-router-dom";

import "bootstrap/dist/css/bootstrap.min.css";
// import 'react-pro-sidebar/dist/css/styles.css'
import "./App.css";
import AccountReports from "./components/AccountReports/AccountReports";
import InquiryForm from "./components/InquiryForm/InquiryForm";
import Layout from "./components/Layout/Layout";
import MarketerReports from "./components/MarketerReports/MarketerReports";
import OnlinePaymentSuccess from "./components/Order/OnlinePayment/OnlinePaymentSuccess";
import Options from "./components/Order/Options/Options";
import OrderOption from "./components/Order/OrderOption/OrderOption";
import Receiver from "./components/Order/Receiver/Receiver";
import Sender from "./components/Order/Sender/Sender";
import Accounts from "./containers/Accounts/Accounts";
import Announcements from "./containers/Announcement/Announcements";
import Banner from "./containers/Banner/Banner";
import MainBanner from "./containers/MainBanner/MainBanner";
import BazarMonitorOrders from "./containers/Bazar/BazarMonitorOrders";
import BazarUnitOrders from "./containers/Bazar/BazarUnitOrders";
import Carriers from "./containers/Bazar/Carriers";
import Regions from "./containers/Bazar/Regions";
import CarrierManagement from "./containers/CarrierMannagement/CarrierManagement";
import CarrierTariffManagement from "./containers/CarrierTariffManagement/CarrierTariffManagement";
import CashBacks from "./containers/CashBacks/CashBack";
import ChangeDestinationOrders from "./containers/ChangeDestinationOrders.js/ChangeDestinationOrders";
import CityGroups from "./containers/CityGroups/CityGroups";
import Content from "./containers/Content/Content";
import DiscountCodes from "./containers/DiscountCodes/DiscountCodes";
import DiscountDashboard from "./containers/DiscountDashboard/DiscountDashboard";
import FinalOrders from "./containers/FinalOrders/FinalOrders";
import FortuneWheels from "./containers/FortuneWheels/FortuneWheels";
import GeoNames from "./containers/GeoNames/GeoNames";
import LastMileOrders from "./containers/LastMileOrders/LastMileOrders";
import LockerOrders from "./containers/LockerOrders/LockerOrders";
import Login from "./containers/Login/Login";
import MainContent from "./containers/MainContent/MainContent";
import Monitors from "./containers/Monitors/Monitors";
import Orders from "./containers/Orders/Orders";
import ParcelTypeGroups from "./containers/ParcelTypeGroups/ParcelTypeGroups";
import ParcelTypes from "./containers/ParcelTypes/ParcelTypes";
import PickupOrders from "./containers/PickupOrders/PickupOrders";
import CarierOrdersReport from "./containers/CarierOrdersReport/CarierOrdersReport";
import PickupReports from "./containers/PickupReports/PickupReports";
import Polygons from "./containers/Polygons/Polygons";
import Order from "./containers/RegisterOrder/Order";
import ReturnCash from "./containers/ReturnCash/Container";
import Tickets from "./containers/Tickets/Tickets";
import Users from "./containers/Users/Users";
import Container from "./containers/VoiceOrders/Container";
import CancelBatchOrders from "./containers/CancelBatchOrders/CancelBatchOrders";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import MissionsAndRewardsManagement from "./containers/MissionsAndRewardsManagement/MissionsAndRewardsManagement";

const App = () => {
  const [token, setToken] = useState("");
  const setTokenApp = (token) => {
    setToken(token);
  };
  useEffect(() => {
    var sessionStorage_transfer = function (event) {
      // event.newValue != null && event.newValue != 'foobar' ? sessionStorage.setItem('token', Object.values(event.newValue)) : ''
      if (!event) {
        event = window.event;
      } // ie suq
      if (!event.newValue) return; // do nothing if no value to work with
      if (event.key == "getSessionStorage") {
        // another tab asked for the sessionStorage -> send it
        localStorage.setItem("sessionStorage", JSON.stringify(sessionStorage));
        // the other tab should now have it, so we're done with it.
        localStorage.removeItem("sessionStorage"); // <- could do short timeout as well.
      } else if (event.key == "sessionStorage" && !sessionStorage.length) {
        // another tab sent data <- get it
        var data = JSON.parse(event.newValue);
        let tkn = "";
        for (var key in data) {
          if (key == "token") {
            tkn = data[key];
          }
          sessionStorage.setItem(key, data[key]);
          window.sessionStorage.setItem(key, data[key]);
        }
        setTokenApp(tkn);
      }
    };

    // listen for changes to localStorage
    if (window.addEventListener) {
      window.addEventListener("storage", sessionStorage_transfer, false);
    } else {
      window.attachEvent("onstorage", sessionStorage_transfer);
    }
    // Ask other tabs for session storage (this is ONLY to trigger event)
    if (!sessionStorage.length) {
      localStorage.setItem("getSessionStorage", "foobar");
      localStorage.removeItem("getSessionStorage", "foobar");
    }
  }, [window.sessionStorage.getItem("token")]);

  return (
    <>
      <ToastContainer
        position="bottom-right"
        style={{ zIndex: 999999 }}
        autoClose={3000}
        hideProgressBar
        newestOnTop={false}
        closeOnClick
        rtl={true}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        closeButton={false}
        theme="colored"
      />
      {window.sessionStorage.getItem("token") != null &&
      window.sessionStorage.getItem("token") != "" ? (
        <Layout>
          <Switch>
            <Route path="/" exact component={MainContent} />
            <Route path="/Main" component={MainContent} />
            <Route path="/Users" component={Users} />
            <Route path="/Final-Orders" component={FinalOrders} />
            <Route path="/Orders" component={Orders} />
            <Route path="/Last-Mile-Orders" component={LastMileOrders} />
            <Route path="/Locker-Orders" component={LockerOrders} />
            <Route
              path="/change-dest-Orders"
              component={ChangeDestinationOrders}
            />
            <Route path="/Voice-Orders" component={Container} />
            <Route path="/Accounts" component={Accounts} />
            <Route path="/Content" component={Content} />
            <Route path="/GeoNames" component={GeoNames} />
            <Route path="/Register-Order" component={InquiryForm} />
            <Route path="/OPTIONS" component={Options} />
            <Route path="/INQUIRY" component={InquiryForm} />
            <Route path="/ORDER" exact component={Order} />
            <Route path="/ORDER-OPTION" component={OrderOption} />
            <Route path="/SUCCESS-PAYMENT" component={OnlinePaymentSuccess} />
            <Route path="/sender" component={Sender} />
            <Route path="/receiver" component={Receiver} />
            <Route path="/discount-code" component={DiscountCodes} />
            <Route path="/main-banner" component={MainBanner} />
            <Route path="/banner" component={Banner} />
            <Route path="/parcel-type-groups" component={ParcelTypeGroups} />
            <Route path="/city-groups" component={CityGroups} />
            <Route path="/discount-dashboard" component={DiscountDashboard} />
            <Route path="/Tickets" component={Tickets} />
            <Route path="/Account-reports" component={AccountReports} />
            <Route path="/Marketer-reports" component={MarketerReports} />
            <Route path="/Cash-back" component={CashBacks} />
            <Route path="/Return-cash" component={ReturnCash} />
            <Route path="/Monitors" component={Monitors} />
            <Route path="/ParcelTypes" component={ParcelTypes} />
            <Route path="/Polygons" component={Polygons} />
            <Route path="/Carriers" component={CarrierManagement} />
            <Route path="/Carrier-tariff" component={CarrierTariffManagement} />
            <Route path="/Pickup_Orders" component={PickupOrders} />
            <Route path="/Cancel_Batch_Orders" component={CancelBatchOrders} />
            <Route path="/Missions-Rewards-Management" component={MissionsAndRewardsManagement} />
            <Route
              path="/Carier-Orders-Report"
              component={CarierOrdersReport}
            />
            <Route path="/fortune-wheels" component={FortuneWheels} />
            <Route path="/Pickup_Reports" component={PickupReports} />
            <Route path="/bzr-mntr-ords" component={BazarMonitorOrders} />
            <Route path="/bzr-my-ords" component={BazarUnitOrders} />
            <Route path="/bzr-rgns" component={Regions} />
            <Route path="/bzr-crs" component={Carriers} />
            <Route path="/announcements" component={Announcements} />
          </Switch>
        </Layout>
      ) : (
        <Switch>
          <Route path="/" component={Login} />
        </Switch>
      )}
    </>
  );
};

export default withRouter(App);
