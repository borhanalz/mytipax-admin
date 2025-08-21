import { useEffect } from "react";
import { useState } from "react";
import fetchData from "../../../shared/fetchData";

const ShowTicketResponses = (props) => {
  const [ticketResponses, setTicketResponses] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    setLoading(true);
    var info = {
      ticketResponse: {
        ticketId: props.ticketId,
      },
    };
    var raw = JSON.stringify(info);
    var url = "management/api/v1/tickets/getTicketResponses";
    fetchData(raw, url)
      .then((response) => response.json())
      .then((result) => {
        if (result.status == "0") {
          setLoading(false);
          setTicketResponses(result.ticketResponses);
        } else {
          setLoading(false);
        }
      })
      .catch((error) => setLoading(false));
  }, []);
  return (
    <>
      {!!ticketResponses && ticketResponses.length > 0 ? (
        <>
          {ticketResponses?.map((t, index) => {
            return (
              <div
                key={index}
                className="row justify-content-center w-100 ml-0 mr-0 mt-2"
              >
                <div
                  style={{
                    width: "100%",
                    border: "1px solid gray",
                    borderRadius: "5px",
                    padding: "5px",
                  }}
                >
                  {index + 1} - {t.description}
                </div>
              </div>
            );
          })}
        </>
      ) : (
        <>
          {!loading ? (
            <div className="row justify-content-center w-100 ml-0 mr-0 mt-2">
              <div
                style={{
                  width: "100%",
                  border: "1px solid gray",
                  borderRadius: "5px",
                  padding: "5px",
                }}
              >
                پاسخی برای تیکت ثبت نشده است!
              </div>
            </div>
          ) : (
            ""
          )}
        </>
      )}
    </>
  );
};

export default ShowTicketResponses;
