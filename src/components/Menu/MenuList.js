import AccountCircle from "@material-ui/icons/AccountCircle";
import ArrowDropDown from "@material-ui/icons/ArrowDropDown";
import ArrowDropUp from "@material-ui/icons/ArrowDropUp";
import ChangeHistory from "@material-ui/icons/ChangeHistory";
import Dehaze from "@material-ui/icons/Dehaze";
import ExitToApp from "@material-ui/icons/ExitToApp";
import Home from "@material-ui/icons/Home";
import KeyboardArrowLeftTwoTone from "@material-ui/icons/KeyboardArrowLeftTwoTone";
import KeyboardArrowRightTwoTone from "@material-ui/icons/KeyboardArrowRightTwoTone";
import List from "@material-ui/icons/List";
import ListAlt from "@material-ui/icons/ListAlt";
import LocationSearching from "@material-ui/icons/LocationSearching";
import Money from "@material-ui/icons/Money";
import Person from "@material-ui/icons/Person";
import RecordVoiceOver from "@material-ui/icons/RecordVoiceOver";
import LocalMallIcon from "@mui/icons-material/LocalMall";
import MailOutlineIcon from "@mui/icons-material/MailOutline";
import RoomIcon from "@mui/icons-material/Room";
import ViewCarouselIcon from "@mui/icons-material/ViewCarousel";
import React, { useEffect, useRef, useState } from "react";
import { useHistory } from "react-router-dom";
import ChangePassword from "../../containers/ChangePassword/ChangePassword";
import AccountBoxIcon from "@mui/icons-material/AccountBox";
import Modal from "../UI/Modal/Modal";
import "./MenuList.css";

const MenuList = (props) => {
  const [selected, setSelected] = useState("/Main");
  const [showDiscountCodePanel, setShowDiscountCodePanel] = useState(false);
  const [showBazarPanel, setShowBazarPanel] = useState(false);
  const [permission, setPermission] = useState(
    sessionStorage.getItem("permission")
  );
  const toggleClass = props.open == true ? "open" : "close";
  const toggleMainClass = props.open == true ? "mainOpen" : "mainClose";
  const toggleTextClass = props.open == true ? "textOpen" : "textClose";
  const icon =
    props.open == true ? (
      <div className="openbtn">
        <KeyboardArrowLeftTwoTone className="icon" onClick={props.isOpen} />
      </div>
    ) : (
      <div className="openbtn">
        <KeyboardArrowRightTwoTone className="icon" onClick={props.isOpen} />
      </div>
    );
  let history = useHistory();
  useEffect(() => {
    setSelected(history.location.pathname);
  }, [history.location.pathname]);
  const childRef = useRef();

  const goToMainPanel = (event) => {
    history.push("/Main");
    setSelected("/Main");
  };

  const goToUsersPanel = (event) => {
    history.push("/Users");
    setSelected("/Users");
  };

  const goToDiscountCodesPanel = (event) => {
    history.push("/discount-code");
    setSelected("/discount-code");
  };

  const goToDiscountDashboard = (event) => {
    history.push("/discount-dashboard");
    setSelected("/discount-dashboard");
  };

  const goToPrcelTypePanel = (event) => {
    history.push("/parcel-type-groups");
    setSelected("/parcel-type-groups");
  };

  const goToCityPanel = (event) => {
    history.push("/city-groups");
    setSelected("/city-groups");
  };

  const goToBannerCodesPanel = (event) => {
    history.push("/banner");
    setSelected("/banner");
  };

  const goToMainBannersPanel = (event) => {
    history.push("/main-banner");
    setSelected("/main-banner");
  };
  const goToAnnouncementPanel = (event) => {
    history.push("/announcements");
    setSelected("/announcements");
  };

  const goToFortuneWheelsPanel = (event) => {
    history.push("/fortune-wheels");
    setSelected("/fortune-wheels");
  };

  const goToFinalOrdersPanel = (event) => {
    history.push("/Final-Orders");
    setSelected("/Final-Orders");
  };

  const goToOrdersPanel = (event) => {
    history.push("/Orders");
    setSelected("/Orders");
  };

  const goToCancelBatchOrders = (event) => {
    history.push("/Cancel_Batch_Orders");
    setSelected("/Cancel_Batch_Orders");
  };

  const goToPickupReportsPanel = (event) => {
    history.push("/Pickup_Reports");
    setSelected("/Pickup_Reports");
  };

  const goToMonitorsPanel = (event) => {
    history.push("/Monitors");
    setSelected("/Monitors");
  };

  const goToVoiceOrdersPanel = (event) => {
    history.push("/Voice-Orders");
    setSelected("/Voice-Orders");
  };

  const goToLastMileOrdersPanel = (event) => {
    history.push("/Last-Mile-Orders");
    setSelected("/Last-Mile-Orders");
  };

  const goToLockerOrdersPanel = (event) => {
    history.push("/Locker-Orders");
    setSelected("/Locker-Orders");
  };
  const gotoChangeDestinationOrdersPanel = (event) => {
    history.push("/change-dest-Orders");
    setSelected("/change-dest-Orders");
  };
  const goToAccountsPanel = (event) => {
    history.push("/Accounts");
    setSelected("/Accounts");
  };
  const goToAccountReportPanel = (event) => {
    history.push("/Account-reports");
    setSelected("/Account-reports");
  };
  const goToMarketerReportPanel = (event) => {
    history.push("/Marketer-reports");
    setSelected("/Marketer-reports");
  };
  const goToContentManagerl = (event) => {
    history.push("/Content");
    setSelected("/Content");
  };
  const goToPolygonMannager = (event) => {
    history.push("/Polygons");
    setSelected("/Polygons");
  };
  const goToCarrierMannager = (event) => {
    history.push("/Carriers");
    setSelected("/Carriers");
  };
  const goToGeonamesManagerl = (event) => {
    history.push("/GeoNames");
    setSelected("/GeoNames");
  };
  const goToParcelTypesManagerl = (event) => {
    history.push("/ParcelTypes");
    setSelected("/ParcelTypes");
  };
  const goToTicketPanel = (event) => {
    history.push("/Tickets");
    setSelected("/Tickets");
  };
  const goToCashBackPanel = (event) => {
    history.push("/Cash-back");
    setSelected("/Cash-back");
  };
  const goToReturnCashPanel = (event) => {
    history.push("/Return-cash");
    setSelected("/Return-cash");
  };
  const goToMissionsAndRewardsManagement = (event) => {
    history.push("/Missions-Rewards-Management");
    setSelected("/Missions-Rewards-Management");
  };
  const goChangePass = (event) => {
    childRef.current.openModal();
  };
  const CarrierTariffPanel = (event) => {
    history.push("/Carrier-tariff");
    setSelected("/Carrier-tariff");
  };
  const PickupOrdersPanel = (event) => {
    history.push("/Pickup_Orders");
    setSelected("/Pickup_Orders");
  };
  const CarierOrdersReportPanel = (event) => {
    history.push("/Carier-Orders-Report");
    setSelected("/Carier-Orders-Report");
  };
  const doLogout = (event) => {
    window.sessionStorage.setItem("expiration", "");
    window.sessionStorage.setItem("token", "");
    window.sessionStorage.setItem("username", "");
    window.sessionStorage.setItem("password", "");
    history.push("/");
  };
  const afterCloseModal = (event) => {};
  const showDiscountCodePanelFn = () => {
    setShowDiscountCodePanel(!showDiscountCodePanel);
  };
  const showBazarPanelFn = () => {
    setShowBazarPanel(!showBazarPanel);
  };
  const closeModal = (evet) => {
    childRef.current.closeModal();
  };
  const modalContent = <ChangePassword closeModal={closeModal} />;
  const toggleTextWithSubClass =
    props.open == true ? "textOpen-with-sub" : "textClose";
  return (
    <div id="mySidebar" className={["sidebar", toggleClass].join(" ")}>
      {icon}
      <div
        onClick={goToMainPanel}
        className={selected == "/Main" ? "selectedListItems" : "listItems"}
      >
        <div style={{ height: "100%" }}>
          <div className="row h-100">
            <div className="iconCntnr">
              <Home className="icon" />
            </div>
            <div className={toggleTextClass}>خانه</div>
          </div>
        </div>
      </div>
      {permission != null &&
      (permission.includes("ORDER_READ") ||
        permission.includes("ORDER_SUPPORT")) ? (
        <div
          onClick={goToFinalOrdersPanel}
          className={
            selected == "/Final-Orders" ? "selectedListItems" : "listItems"
          }
        >
          <div style={{ height: "100%" }}>
            {" "}
            <div className="row h-100">
              <div className="iconCntnr">
                <ListAlt className="icon" />
              </div>
              <div className={toggleTextClass}>جزئیات سفارشات</div>
            </div>
          </div>
        </div>
      ) : (
        ""
      )}
      {permission != null && permission.includes("ORDER_READ") ? (
        <div
          onClick={goToOrdersPanel}
          className={selected == "/Orders" ? "selectedListItems" : "listItems"}
        >
          <div style={{ height: "100%" }}>
            {" "}
            <div className="row h-100">
              <div className="iconCntnr">
                <List className="icon" />
              </div>
              <div className={toggleTextClass}>لیست سفارشات</div>
            </div>
          </div>
        </div>
      ) : (
        ""
      )}
      {permission != null && permission.includes("ORDER_READ") ? (
        <div
          onClick={goToCancelBatchOrders}
          className={
            selected == "/Cancel_Batch_Orders"
              ? "selectedListItems"
              : "listItems"
          }
        >
          <div style={{ height: "100%" }}>
            {" "}
            <div className="row h-100">
              <div className="iconCntnr">
                <List className="icon" />
              </div>
              <div className={toggleTextClass}>لغو گروهی سفارشات</div>
            </div>
          </div>
        </div>
      ) : (
        ""
      )}
      {permission != null &&
      (permission.includes("ORDER_READ") ||
        permission.includes("ORDER_SUPPORT")) ? (
        <div
          onClick={goToPickupReportsPanel}
          className={
            selected == "/Pickup_Reports" ? "selectedListItems" : "listItems"
          }
        >
          <div style={{ height: "100%" }}>
            {" "}
            <div className="row h-100">
              <div className="iconCntnr">
                <List className="icon" />
              </div>
              <div className={toggleTextClass}>گزارش جمع آوری</div>
            </div>
          </div>
        </div>
      ) : (
        ""
      )}
      {permission != null && permission.includes("CARRIER_ORDER_READ") ? (
        <div
          onClick={PickupOrdersPanel}
          className={
            selected.startsWith("/Pickup-Orders")
              ? "selectedListItems"
              : "listItems"
          }
        >
          <div style={{ height: "100%" }}>
            {" "}
            <div className="row h-100">
              <div className="iconCntnr">
                <List className="icon" />
              </div>
              <div className={toggleTextClass}>سفارشات پیمانکار عملیاتی</div>
            </div>
          </div>
        </div>
      ) : (
        ""
      )}
      {permission != null &&
      (permission.includes("CARRIER_ORDER_READ") ||
        permission.includes("ORDER_SUPPORT")) ? (
        <div
          onClick={CarierOrdersReportPanel}
          className={
            selected.startsWith("/Carier-Orders-Report")
              ? "selectedListItems"
              : "listItems"
          }
        >
          <div style={{ height: "100%" }}>
            {" "}
            <div className="row h-100">
              <div className="iconCntnr">
                <List className="icon" />
              </div>
              <div className={toggleTextClass}>
                گزارش جمع‌اوری پیمانکار مای‌تیپاکس
              </div>
            </div>
          </div>
        </div>
      ) : (
        ""
      )}
      {permission != null && permission.includes("ORDER_READ") ? (
        <div
          onClick={goToMonitorsPanel}
          className={
            selected == "/Monitors" ? "selectedListItems" : "listItems"
          }
        >
          <div style={{ height: "100%" }}>
            {" "}
            <div className="row h-100">
              <div className="iconCntnr">
                <List className="icon" />
              </div>
              <div className={toggleTextClass}>مدیریت پایش ها</div>
            </div>
          </div>
        </div>
      ) : (
        ""
      )}
      {/* {permission != null && permission.includes('VOICEORDER_READ') ?
                <div onClick={goToVoiceOrdersPanel} className={selected == '/Voice-Orders' ? "selectedListItems" : "listItems"}><div style={{ height: '100%' }} > <div className="row h-100"><div className="iconCntnr"><RecordVoiceOver className="icon" /></div><div className={toggleTextClass}>لیست سفارشات صوتی</div></div></div></div>
                : ''
            } */}
      {permission != null && permission.includes("ORDER_READ") ? (
        <div
          onClick={goToLastMileOrdersPanel}
          className={
            selected == "/Last-Mile-Orders" ? "selectedListItems" : "listItems"
          }
        >
          <div style={{ height: "100%" }}>
            {" "}
            <div className="row h-100">
              <div className="iconCntnr">
                <List className="icon" />
              </div>
              <div className={toggleTextClass}>سفارشات تغییر مقصد به لاکر</div>
            </div>
          </div>
        </div>
      ) : (
        ""
      )}
      {permission != null && permission.includes("ORDER_READ") ? (
        <div
          onClick={goToLockerOrdersPanel}
          className={
            selected == "/Locker-Orders" ? "selectedListItems" : "listItems"
          }
        >
          <div style={{ height: "100%" }}>
            {" "}
            <div className="row h-100">
              <div className="iconCntnr">
                <List className="icon" />
              </div>
              <div className={toggleTextClass}>سفارشات لاکر مای تیپاکس</div>
            </div>
          </div>
        </div>
      ) : (
        ""
      )}
      {permission != null && permission.includes("ORDER_READ") ? (
        <div
          onClick={gotoChangeDestinationOrdersPanel}
          className={
            selected == "/change-dest-Orders"
              ? "selectedListItems"
              : "listItems"
          }
        >
          <div style={{ height: "100%" }}>
            {" "}
            <div className="row h-100">
              <div className="iconCntnr">
                <List className="icon" />
              </div>
              <div className={toggleTextClass}>سفارشات تغییر مختصات مقصد</div>
            </div>
          </div>
        </div>
      ) : (
        ""
      )}
      {permission != null && permission.includes("ACCOUNT_READ") ? (
        <div
          onClick={goToAccountsPanel}
          className={
            selected == "/Accounts" ? "selectedListItems" : "listItems"
          }
        >
          <div style={{ height: "100%" }}>
            {" "}
            <div className="row h-100">
              <div className="iconCntnr">
                <AccountCircle className="icon" />
              </div>
              <div className={toggleTextClass}>مدیریت حساب ها</div>
            </div>
          </div>
        </div>
      ) : (
        ""
      )}
      {permission != null && permission.includes("ACCOUNT_READ") ? (
        <div
          onClick={goToAccountReportPanel}
          className={
            selected == "/Account-reports" ? "selectedListItems" : "listItems"
          }
        >
          <div style={{ height: "100%" }}>
            {" "}
            <div className="row h-100">
              <div className="iconCntnr">
                <AccountBoxIcon className="icon" />
              </div>
              <div className={toggleTextClass}>گزارش حساب ها</div>
            </div>
          </div>
        </div>
      ) : (
        ""
      )}
      {permission != null && permission.includes("ACCOUNT_READ") ? (
        <div
          onClick={goToMarketerReportPanel}
          className={
            selected == "/Marketer-reports" ? "selectedListItems" : "listItems"
          }
        >
          <div style={{ height: "100%" }}>
            {" "}
            <div className="row h-100">
              <div className="iconCntnr">
                <AccountBoxIcon className="icon" />
              </div>
              <div className={toggleTextClass}>گزارش عملکرد بازاریاب ها</div>
            </div>
          </div>
        </div>
      ) : (
        ""
      )}
      {permission != null && permission.includes("CONTENT_READ") ? (
        <div
          onClick={goToContentManagerl}
          className={selected == "/Content" ? "selectedListItems" : "listItems"}
        >
          <div style={{ height: "100%" }}>
            {" "}
            <div className="row h-100">
              <div className="iconCntnr">
                <Dehaze className="icon" />
              </div>
              <div className={toggleTextClass}>مدیریت محتوا </div>
            </div>
          </div>
        </div>
      ) : (
        ""
      )}
      {permission != null && permission.includes("POLYGON_READ") ? (
        <div
          onClick={goToPolygonMannager}
          className={
            selected == "/Polygons" ? "selectedListItems" : "listItems"
          }
        >
          <div style={{ height: "100%" }}>
            {" "}
            <div className="row h-100">
              <div className="iconCntnr">
                <Dehaze className="icon" />
              </div>
              <div className={toggleTextClass}>مدیریت محدوده</div>
            </div>
          </div>
        </div>
      ) : (
        ""
      )}
      {permission != null && permission.includes("CARRIER_READ") ? (
        <div
          onClick={goToCarrierMannager}
          className={
            selected == "/Carriers" ? "selectedListItems" : "listItems"
          }
        >
          <div style={{ height: "100%" }}>
            {" "}
            <div className="row h-100">
              <div className="iconCntnr">
                <Dehaze className="icon" />
              </div>
              <div className={toggleTextClass}>مدیریت پیمانکاران</div>
            </div>
          </div>
        </div>
      ) : (
        ""
      )}
      {permission != null && permission.includes("CARRIER_WRITE") ? (
        <div
          onClick={CarrierTariffPanel}
          className={
            selected == "/Carrier-tariff"
              ? "selectedListItems-sub"
              : "listItems-sub"
          }
        >
          <div style={{ height: "100%" }}>
            {" "}
            <div className="row h-100">
              <div className="iconCntnr">
                <Money className="icon" />
              </div>
              <div className={toggleTextClass}>تعرفه پیمانکاران عملیاتی</div>
            </div>
          </div>
        </div>
      ) : (
        ""
      )}
      {permission != null && permission.includes("GEONAME_READ") ? (
        <div
          onClick={goToGeonamesManagerl}
          className={
            selected == "/GeoNames" ? "selectedListItems" : "listItems"
          }
        >
          <div style={{ height: "100%" }}>
            {" "}
            <div className="row h-100">
              <div className="iconCntnr">
                <LocationSearching className="icon" />
              </div>
              <div className={toggleTextClass}>مدیریت مناطق جغرافیایی </div>
            </div>
          </div>
        </div>
      ) : (
        ""
      )}
      {permission != null && permission.includes("PARCEL_TYPE_READ") ? (
        <div
          onClick={goToParcelTypesManagerl}
          className={
            selected == "/ParcelTypes" ? "selectedListItems" : "listItems"
          }
        >
          <div style={{ height: "100%" }}>
            {" "}
            <div className="row h-100">
              <div className="iconCntnr">
                <LocationSearching className="icon" />
              </div>
              <div className={toggleTextClass}>مدیریت نوع کالا </div>
            </div>
          </div>
        </div>
      ) : (
        ""
      )}
      {permission != null && permission.includes("USER_READ") ? (
        <div
          onClick={goToUsersPanel}
          className={selected == "/Users" ? "selectedListItems" : "listItems"}
        >
          <div style={{ height: "100%" }}>
            {" "}
            <div className="row h-100">
              <div className="iconCntnr">
                <Person className="icon" />
              </div>
              <div className={toggleTextClass}>مدیریت کاربران</div>
            </div>
          </div>
        </div>
      ) : (
        ""
      )}

      {permission != null && permission.includes("DISCOUNT_READ") ? (
        <div onClick={showDiscountCodePanelFn} className="listItems">
          <div style={{ height: "100%" }}>
            {" "}
            <div className="row h-100">
              <div className="iconCntnr">
                <Money className="icon" />
              </div>
              <div className={toggleTextWithSubClass}>مديريت کد تخفيف</div>
              {props.open == true ? (
                <div className="menu-arrow-icon-cntnr">
                  {showDiscountCodePanel ? (
                    <ArrowDropUp className="menu-arrow-icon" />
                  ) : (
                    <ArrowDropDown className="menu-arrow-icon" />
                  )}
                </div>
              ) : (
                ""
              )}
            </div>
          </div>
        </div>
      ) : (
        ""
      )}
      <div className={showDiscountCodePanel ? "fadeInMenu" : "fadeOutMenu"}>
        {permission != null && permission.includes("DISCOUNT_READ") ? (
          <div
            onClick={goToDiscountCodesPanel}
            className={
              selected == "/Discounts"
                ? "selectedListItems-sub"
                : "listItems-sub"
            }
          >
            <div style={{ height: "100%" }}>
              {" "}
              <div className="row h-100">
                <div className="iconCntnr">
                  <Money className="icon" />
                </div>
                <div className={toggleTextClass}>کد تخفیف</div>
              </div>
            </div>
          </div>
        ) : (
          ""
        )}
      </div>
      <div className={showDiscountCodePanel ? "fadeInMenu" : "fadeOutMenu"}>
        {permission != null && permission.includes("PARCEL_TYPE_GROUP_READ") ? (
          <div
            onClick={goToPrcelTypePanel}
            className={
              selected == "/parcel-type-groups"
                ? "selectedListItems-sub"
                : "listItems-sub"
            }
          >
            <div style={{ height: "100%" }}>
              {" "}
              <div className="row h-100">
                <div className="iconCntnr">
                  <LocalMallIcon className="icon" />
                </div>
                <div className={toggleTextClass}>گروه بندي نوع کالا</div>
              </div>
            </div>
          </div>
        ) : (
          ""
        )}
      </div>
      <div className={showDiscountCodePanel ? "fadeInMenu" : "fadeOutMenu"}>
        {permission != null && permission.includes("CITY_GROUP_READ") ? (
          <div
            onClick={goToCityPanel}
            className={
              selected == "/city-groups"
                ? "selectedListItems-sub"
                : "listItems-sub"
            }
          >
            <div style={{ height: "100%" }}>
              {" "}
              <div className="row h-100">
                <div className="iconCntnr">
                  <RoomIcon className="icon" />
                </div>
                <div className={toggleTextClass}>گروه بندي شهر ها</div>
              </div>
            </div>
          </div>
        ) : (
          ""
        )}
      </div>

      {permission != null &&
      (permission.includes("ADMIN_READ") ||
        permission.includes("BAZAR_CARRIER_READ") ||
        permission.includes("BAZAR_REGION_READ") ||
        permission.includes("BAZAR_ORDER_READ")) ? (
        <div onClick={showBazarPanelFn} className="listItems">
          <div style={{ height: "100%" }}>
            {" "}
            <div className="row h-100">
              <div className="iconCntnr">
                <Money className="icon" />
              </div>
              <div className={toggleTextWithSubClass}>عملیات بازار</div>
              {props.open == true ? (
                <div className="menu-arrow-icon-cntnr">
                  {showBazarPanel ? (
                    <ArrowDropUp className="menu-arrow-icon" />
                  ) : (
                    <ArrowDropDown className="menu-arrow-icon" />
                  )}
                </div>
              ) : (
                ""
              )}
            </div>
          </div>
        </div>
      ) : (
        ""
      )}
      <div className={showBazarPanel ? "fadeInMenu" : "fadeOutMenu"}>
        {permission != null && permission.includes("ADMIN_READ") ? (
          <div
            onClick={() => {
              history.push("/bzr-mntr-ords");
              setSelected("/bzr-mntr-ords");
            }}
            className={
              selected == "/bzr-mntr-ords"
                ? "selectedListItems-sub"
                : "listItems-sub"
            }
          >
            <div style={{ height: "100%" }}>
              {" "}
              <div className="row h-100">
                <div className="iconCntnr">
                  <Money className="icon" />
                </div>
                <div className={toggleTextClass}>پایش سفارشات</div>
              </div>
            </div>
          </div>
        ) : (
          ""
        )}
      </div>
      <div className={showBazarPanel ? "fadeInMenu" : "fadeOutMenu"}>
        {permission != null && permission.includes("BAZAR_ORDER_READ") ? (
          <div
            onClick={() => {
              history.push("/bzr-my-ords");
              setSelected("/bzr-my-ords");
            }}
            className={
              selected == "/bzr-my-ords"
                ? "selectedListItems-sub"
                : "listItems-sub"
            }
          >
            <div style={{ height: "100%" }}>
              {" "}
              <div className="row h-100">
                <div className="iconCntnr">
                  <Money className="icon" />
                </div>
                <div className={toggleTextClass}>مدیریت سفارشات</div>
              </div>
            </div>
          </div>
        ) : (
          ""
        )}
      </div>
      <div className={showBazarPanel ? "fadeInMenu" : "fadeOutMenu"}>
        {permission != null && permission.includes("BAZAR_REGION_READ") ? (
          <div
            onClick={() => {
              history.push("/bzr-rgns");
              setSelected("/bzr-rgns");
            }}
            className={
              selected == "/bzr-rgns"
                ? "selectedListItems-sub"
                : "listItems-sub"
            }
          >
            <div style={{ height: "100%" }}>
              {" "}
              <div className="row h-100">
                <div className="iconCntnr">
                  <LocalMallIcon className="icon" />
                </div>
                <div className={toggleTextClass}>مدیریت ناحیه ها</div>
              </div>
            </div>
          </div>
        ) : (
          ""
        )}
      </div>
      <div className={showBazarPanel ? "fadeInMenu" : "fadeOutMenu"}>
        {permission != null && permission.includes("BAZAR_CARRIER_READ") ? (
          <div
            onClick={() => {
              history.push("/bzr-crs");
              setSelected("/bzr-crs");
            }}
            className={
              selected == "/bzr-crs" ? "selectedListItems-sub" : "listItems-sub"
            }
          >
            <div style={{ height: "100%" }}>
              {" "}
              <div className="row h-100">
                <div className="iconCntnr">
                  <RoomIcon className="icon" />
                </div>
                <div className={toggleTextClass}>مدیریت حامل ها</div>
              </div>
            </div>
          </div>
        ) : (
          ""
        )}
      </div>
      {permission != null && permission.includes("BANNER_READ") ? (
        <div
          onClick={goToMainBannersPanel}
          className={
            selected == "/main-banner" ? "selectedListItems" : "listItems"
          }
        >
          <div style={{ height: "100%" }}>
            {" "}
            <div className="row h-100">
              <div className="iconCntnr">
                <ViewCarouselIcon className="icon" />
              </div>
              <div className={toggleTextClass}>مدیریت بنرهای اصلی</div>
            </div>
          </div>
        </div>
      ) : (
        ""
      )}
      {permission != null && permission.includes("BANNER_READ") ? (
        <div
          onClick={goToBannerCodesPanel}
          className={selected == "/banner" ? "selectedListItems" : "listItems"}
        >
          <div style={{ height: "100%" }}>
            {" "}
            <div className="row h-100">
              <div className="iconCntnr">
                <ViewCarouselIcon className="icon" />
              </div>
              <div className={toggleTextClass}>مدیریت بنرها</div>
            </div>
          </div>
        </div>
      ) : (
        ""
      )}
      {permission != null && permission.includes("BANNER_READ") ? (
        <div
          onClick={goToAnnouncementPanel}
          className={
            selected == "/announcements" ? "selectedListItems" : "listItems"
          }
        >
          <div style={{ height: "100%" }}>
            {" "}
            <div className="row h-100">
              <div className="iconCntnr">
                <ViewCarouselIcon className="icon" />
              </div>
              <div className={toggleTextClass}>مدیریت اعلان ها</div>
            </div>
          </div>
        </div>
      ) : (
        ""
      )}
      {permission != null && permission.includes("BANNER_READ") ? (
        <div
          onClick={goToFortuneWheelsPanel}
          className={
            selected == "/fortune-wheels" ? "selectedListItems" : "listItems"
          }
        >
          <div style={{ height: "100%" }}>
            {" "}
            <div className="row h-100">
              <div className="iconCntnr">
                <ViewCarouselIcon className="icon" />
              </div>
              <div className={toggleTextClass}>مدیریت چرخه شانس</div>
            </div>
          </div>
        </div>
      ) : (
        ""
      )}
      {permission != null && permission.includes("TICKET_READ") ? (
        <div
          onClick={goToTicketPanel}
          className={selected == "/Tickets" ? "selectedListItems" : "listItems"}
        >
          <div style={{ height: "100%" }}>
            {" "}
            <div className="row h-100">
              <div className="iconCntnr">
                <MailOutlineIcon className="icon" />
              </div>
              <div className={toggleTextClass}>مدیریت تیکت ها</div>
            </div>
          </div>
        </div>
      ) : (
        ""
      )}
      {permission != null && permission.includes("CASH_BACK_READ") ? (
        <div
          onClick={goToCashBackPanel}
          className={
            selected == "/Cash-back" ? "selectedListItems" : "listItems"
          }
        >
          <div style={{ height: "100%" }}>
            {" "}
            <div className="row h-100">
              <div className="iconCntnr">
                <Money className="icon" />
              </div>
              <div className={toggleTextClass}>
                مدیریت بازگشت پول (کش بک) ها
              </div>
            </div>
          </div>
        </div>
      ) : (
        ""
      )}
      {permission != null && permission.includes("RETURN_CASH_READ") ? (
        <div
          onClick={goToReturnCashPanel}
          className={
            selected == "/Return-cash" ? "selectedListItems" : "listItems"
          }
        >
          <div style={{ height: "100%" }}>
            {" "}
            <div className="row h-100">
              <div className="iconCntnr">
                <Money className="icon" />
              </div>
              <div className={toggleTextClass}>مدیریت عودت وجه</div>
            </div>
          </div>
        </div>
      ) : (
        ""
      )}
      {permission != null && permission.includes("MISSION_READ") ? (
          <div
              onClick={goToMissionsAndRewardsManagement}
              className={
                selected == "/Missions-Rewards-Management" ? "selectedListItems" : "listItems"
              }
          >
            <div style={{ height: "100%" }}>
              {" "}
              <div className="row h-100">
                <div className="iconCntnr">
                  <Money className="icon" />
                </div>
                <div className={toggleTextClass}>مدیریت ماموریت و جوایز</div>
              </div>
            </div>
          </div>
      ) : (
          ""
      )}
      <div
        onClick={goChangePass}
        className={
          selected == "/Change-Pass" ? "selectedListItems" : "listItems"
        }
      >
        <div style={{ height: "100%" }}>
          {" "}
          <div className="row h-100">
            <div className="iconCntnr">
              <ChangeHistory className="icon" />
            </div>
            <div className={toggleTextClass}>تغییر رمز عبور</div>
          </div>
        </div>
      </div>
      <div onClick={doLogout} className="listItems">
        <div style={{ height: "100%" }}>
          {" "}
          <div className="row h-100">
            <div className="iconCntnr">
              <ExitToApp className="icon" />
            </div>
            <div className={toggleTextClass}>خروج</div>
          </div>
        </div>
      </div>
      <Modal
        content={modalContent}
        ref={childRef}
        closePermission="true"
        closeModal={(event) => afterCloseModal(event)}
      />
    </div>
  );
};
export default MenuList;
