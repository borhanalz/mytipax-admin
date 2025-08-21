import React, { useRef, useState } from "react";
import Button from "../UI/Button/Button";
import "./Ticket.css";
import FetchData from "../../shared/fetchData";
import Modal from "../UI/Modal/Modal";
import TicketResponse from "./Operations/TicketResponse";
import ShowTicketResponses from "./Operations/ShowTicketResponses";

const Ticket = (props) => {
  const [modalContent, setModalContent] = useState("");

  const childRef = useRef();

  const tkt = props.ticket;

  const finalizeTicketSubmit = (event) => {
    var info = {
      ticket: {
        id: props.ticket.id,
      },
    };
    var raw = JSON.stringify(info);
    var url = "management/api/v1/tickets/finalizeTicket";
    FetchData(raw, url)
      .then((response) => response.json())
      .then((result) => {
        if (result.status == "0") {
          childRef.current.closeModal();
          props.reloadGrid();
        }
      })
      .catch((error) => console.log(error));
  };
  const openTicketSubmit = (event) => {
    var info = {
      ticket: {
        id: props.ticket.id,
      },
    };
    var raw = JSON.stringify(info);
    var url = "management/api/v1/tickets/openTicket";
    FetchData(raw, url)
      .then((response) => response.json())
      .then((result) => {
        if (result.status == "0") {
          childRef.current.closeModal();
          props.reloadGrid();
        }
      })
      .catch((error) => console.log(error));
  };

  const finalizeTicket = (event) => {
    setModalContent(
      <>
        <div className="row justify-content-center">
          آیا از بستن تیکت مطمئن هستید؟
        </div>
        <div className="row justify-content-center mt-4">
          <div className="col-6">
            <Button
              btnType="General"
              clicked={() => {
                childRef.current.closeModal();
              }}
            >
              خیر
            </Button>
          </div>
          <div className="col-6">
            <Button btnType="Success" clicked={finalizeTicketSubmit}>
              بله
            </Button>
          </div>
        </div>
      </>
    );
    childRef.current.openModal();
  };
  const openTicket = (event) => {
    setModalContent(
      <>
        <div className="row justify-content-center">
          آیا از باز کردن تیکت مطمئن هستید؟
        </div>
        <div className="row justify-content-center mt-4">
          <div className="col-6">
            <Button
              btnType="General"
              clicked={() => {
                childRef.current.closeModal();
              }}
            >
              خیر
            </Button>
          </div>
          <div className="col-6">
            <Button btnType="Success" clicked={openTicketSubmit}>
              بله
            </Button>
          </div>
        </div>
      </>
    );
    childRef.current.openModal();
  };
  const afterCloseModal = (event) => {};
  const ticketResponse = (event) => {
    setModalContent(
      <TicketResponse
        closeModal={() => childRef.current.closeModal()}
        reloadGrid={() => {
          childRef.current.closeModal();
          props.reloadGrid();
        }}
        ticketId={tkt.id}
      />
    );
    childRef.current.openModal();
  };
  const getTicketResponses = (event) => {
    setModalContent(<ShowTicketResponses ticketId={tkt.id} />);
    childRef.current.openModal();
  };
  const permission = sessionStorage.getItem("permission");
  return (
    <div className="row justify-content-center mt-2">
      <div className="active-discount">
        <div className="row">
          <div className="col-2 small-geo-col mt-2">موضوع تیکت</div>
          <div className="col-2 small-geo-col mt-2">{tkt.subject}</div>
          <div className="col-2 small-geo-col mt-2">نام ثبت کننده:</div>
          <div className="col-2 small-geo-col mt-2">{tkt.accountName}</div>
          <div className="col-2 small-geo-col mt-2">
            نام خانوادگی ثبت کننده:
          </div>
          <div className="col-2 small-geo-col mt-2">{tkt.accountLastName}</div>
          <div className="col-2 small-geo-col mt-2">تلفن همراه ثبت کننده:</div>
          <div className="col-2 small-geo-col mt-2">
            {tkt.accountCellNumber}
          </div>
          <div className="col-2 small-geo-col mt-2">شماره سفارش مربوطه:</div>
          <div className="col-2 small-geo-col mt-2">{tkt.orderNumber}</div>
          <div className="col-2 small-geo-col mt-2">علت:</div>
          <div className="col-2 small-geo-col mt-2">
            {tkt.ticketReasonDescription}
          </div>
          <div className="col-2 small-geo-col mt-2">وضعیت تیکت:</div>
          <div className="col-2 small-geo-col mt-2">{tkt.stateText}</div>
          <div className="col-2 small-geo-col mt-2">شرح موضوع:</div>
          <div className="col-6 small-geo-col">{tkt.description}</div>
          <div className="col-2 small-geo-col mt-2">تاریخ ثبت:</div>
          <div className="col-2 small-geo-col mt-2">{tkt.registerDate}</div>
          <div className="col-2 small-geo-col mt-2">ساعت ثبت:</div>
          <div className="col-2 small-geo-col mt-2">{tkt.registerTime}</div>
        </div>
        {!!permission && permission.includes("TICKET_WRITE") ? (
          <div className="row" dir="ltr">
            {tkt.state !== "FINAL" ? (
              <div className="col-2">
                <Button btnType="Success" clicked={finalizeTicket}>
                  بستن تیکت
                </Button>
              </div>
            ) : (
              <div className="col-2 disable-div">
                <Button btnType="Success" clicked={finalizeTicket}>
                  بستن تیکت
                </Button>
              </div>
            )}
            {tkt.state === "FINAL" ? (
              <div className="col-2">
                <Button btnType="Success" clicked={openTicket}>
                  باز کردن تیکت
                </Button>
              </div>
            ) : (
              <div className="col-2 disable-div">
                <Button btnType="Success" clicked={openTicket}>
                  باز کردن تیکت
                </Button>
              </div>
            )}
            <div className="col-2">
              <Button btnType="Success" clicked={ticketResponse}>
                پاسخ به تیکت
              </Button>
            </div>
            <div className="col-2">
              <Button btnType="Success" clicked={getTicketResponses}>
                مشاهده پاسخ ها
              </Button>
            </div>
          </div>
        ) : (
          ""
        )}
        <Modal
          content={modalContent}
          ref={childRef}
          closePermission={true}
          closeModal={(event) => afterCloseModal(event)}
        />
      </div>
    </div>
  );
};
export default Ticket;
