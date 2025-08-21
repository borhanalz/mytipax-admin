import React, { useEffect, useRef, useState } from "react";
import FetchData from "../../shared/fetchData";
import ParcelList from "./ParcelList/ParcelList";
import InfiniteScroll from "react-infinite-scroll-component";
import "./FavouriteParcels.css";
import Spinner from "../UI/Spinner/Spinner";
import Modal from "../UI/Modal/Modal";
import ParcelForm from "./ParcelForm/ParcelForm";
import Add from "@material-ui/icons/Add";

const FavouriteParcels = (props) => {
  const [parcels, setParcels] = useState([]);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(false);
  const [total, setTotal] = useState(0);
  const [editFavParcel, setEditFavParcel] = useState("");
  const [searchText, setSearchText] = useState("");
  const childRef = useRef();

  useEffect(() => {
    setLoading(true);
    const token = sessionStorage.getItem("token");
    var raw = JSON.stringify({ pl: 4 * page, pn: "1", token: token });
    var url = "management/api/v1/parcels/getFavouriteParcels";
    FetchData(raw, url)
      .then((response) => response.json())
      .then((result) => {
        let prcs = [];
        for (let key in result.favouriteParcels) {
          prcs.push(result.favouriteParcels[key]);
        }
        setParcels(prcs);
        setLoading(false);
        setTotal(result.count);
      })
      .catch((error) => setLoading(false));
  }, []);
  const loadDate = () => {
    let newPage = page;
    newPage++;
    setPage(newPage);
    const token = sessionStorage.getItem("token");

    let count = 4 * newPage > total ? total : 4 * newPage;
    var raw = JSON.stringify({ pl: count, pn: "1", token: token });
    var url = "management/api/v1/parcels/getFavouriteParcels";
    FetchData(raw, url)
      .then((response) => response.json())
      .then((result) => {
        let prcs = [];
        for (let key in result.favouriteParcels) {
          prcs.push(result.favouriteParcels[key]);
        }
        setParcels(prcs);
      })
      .catch((error) => setLoading(false));
  };

  const deleteFavParcel = (id) => {
    const token = sessionStorage.getItem("token");
    var raw = JSON.stringify({ favouriteParcel: { id: id }, token: token });
    var url = "management/api/v1/parcels/deleteFavouriteParcel";
    FetchData(raw, url)
      .then((response) => response.json())
      .then((result) => {
        setLoading(true);
        const token = sessionStorage.getItem("token");
        var raw = JSON.stringify({ pl: 4 * page, pn: "1", token: token });
        var url = "management/api/v1/parcels/getFavouriteParcels";
        FetchData(raw, url)
          .then((response) => response.json())
          .then((result) => {
            setLoading(false);
            let prcs = [];
            for (let key in result.favouriteParcels) {
              prcs.push(result.favouriteParcels[key]);
            }
            setParcels(prcs);
          })
          .catch((error) => setLoading(false));
      })
      .catch((error) => setLoading(false));
  };
  const editParcel = (id) => {
    const parcel = parcels.filter((c) => c.id == id)[0];
    setEditFavParcel(parcel);
    childRef.current.openModal();
  };
  const addNewParcels = (id) => {
    setEditFavParcel("");
    childRef.current.openModal();
  };
  const closeParcelModal = (event) => {
    childRef.current.closeModal();
    setLoading(true);
    const token = sessionStorage.getItem("token");
    var raw = JSON.stringify({ pl: 4 * page, pn: "1", token: token });
    var url = "management/api/v1/parcels/getFavouriteParcels";
    FetchData(raw, url)
      .then((response) => response.json())
      .then((result) => {
        let prcs = [];
        for (let key in result.favouriteParcels) {
          prcs.push(result.favouriteParcels[key]);
        }
        setParcels(prcs);
        setLoading(false);
        setTotal(result.count);
      })
      .catch((error) => setLoading(false));
  };
  const searchHandleChange = (event) => {
    setSearchText(event.target.value);
    const token = sessionStorage.getItem("token");
    var raw = JSON.stringify({
      favouriteParcel: { displayName: event.target.value },
      pl: 4 * page,
      pn: "1",
      token: token,
    });
    var url = "management/api/v1/parcels/getFavouriteParcels";
    FetchData(raw, url)
      .then((response) => response.json())
      .then((result) => {
        let prcs = [];
        for (let key in result.favouriteParcels) {
          prcs.push(result.favouriteParcels[key]);
        }
        setParcels(prcs);
        setTotal(result.count);
      })
      .catch((error) => setLoading(false));
  };
  let prsList = parcels.map((p) => {
    return (
      <div className="row justify-content-center pt-4">
        <ParcelList
          editParcel={editParcel}
          deleteFavParcel={deleteFavParcel}
          favId={p.id}
          name={p.displayName}
          parcel={p.parcels}
        />
      </div>
    );
  });
  let content =
    (parcels === null || parcels.length) && (loading === false) === 0 ? (
      <div
        className="row justify-content-center"
        style={{ marginTop: "200px" }}
      >
        مرسوله ای یافت نشد
      </div>
    ) : (
      <div>
        <div className="row justify-content-center mt-5 pt-3 ml-3">
          <div className="FavPrclsGeneralBtn">
            <div onClick={addNewParcels} className="Add">
              <Add className="FavPrclsIcon" />
            </div>
          </div>
        </div>
        <div className="row justify-content-center pt-4">
          <div className="FavPrclsHeader">
            <div className="row justify-content-center" style={{ height: "0" }}>
              <div className="FavPrclsHeaderText">مرسوله های منتخب</div>
            </div>
            <div className="col-4 text-right">
              <input
                type="text"
                onChange={searchHandleChange}
                className="FavPrclsInputSearch"
                placeholder="جستجو..."
                name="searchText"
                value={searchText}
              />
            </div>
          </div>
        </div>
        {prsList}
      </div>
    );
  const afterCloseModal = (event) => {};
  const modalContent = (
    <div className="FavPrclsModal">
      <ParcelForm parcel={editFavParcel} closeModal={closeParcelModal} />
    </div>
  );
  let spinner = loading == true ? <Spinner /> : "";
  return (
    <div className="pt-5">
      {spinner}
      <InfiniteScroll
        className="Infinit"
        dataLength={3 * page} //This is important field to render the next data
        next={loadDate}
        hasMore={true}
        refreshFunction={loadDate}
        pullDownToRefresh
        pullDownToRefreshThreshold={1000}
      >
        {content}
      </InfiniteScroll>
      <Modal
        content={modalContent}
        ref={childRef}
        closePermission="true"
        closeModal={(event) => afterCloseModal(event)}
      />
    </div>
  );
};
export default FavouriteParcels;
