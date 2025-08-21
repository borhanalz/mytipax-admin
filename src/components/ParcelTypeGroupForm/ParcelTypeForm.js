import React from "react";
import Modal from "../UI/Modal/Modal";
import Button from "../UI/Button/Button";
import Select from "../UI/Select/Select";
import FetchData from "../../shared/fetchData";
import "./ParcelTypeGroupForm.css";
import Delete from "@material-ui/icons/Delete";

const ParcelTypeForm = (props) => {
  const [parcelType, setParcelType] = React.useState("");
  const [loading, setLoading] = React.useState(false);
  const [edit, setEdit] = React.useState(false);
  const [isValid, setIsValid] = React.useState(true);
  const [rerender, setRerender] = React.useState(true);
  const [errorContent, setErrorContent] = React.useState("");
  const [allParcelTypes, setAllParcelTypes] = React.useState([]);
  const [parcelTypes, setParcelTypes] = React.useState([]);
  const childRef = React.useRef();

  React.useEffect(() => {
    setEdit(props.editParcelTypeGroup);
    var info = {
      pl: "1000000",
      pn: "1",
    };
    var raw = JSON.stringify(info);
    var url = "management/api/v1/parceltypes/getActiveParcelTypes";
    FetchData(raw, url)
      .then((response) => response.json())
      .then((pResult) => {
        setAllParcelTypes(pResult.parcelTypes);
        if (props.editParcelTypeGroup != null && props.editParcelTypeGroup) {
          var info = {
            parcelTypeGroup: {
              id: props.parcelTypeGroup.id,
            },
          };
          var raw = JSON.stringify(info);
          var url = "management/api/v1/parceltypegroups/getParcelTypeGroupInfo";
          FetchData(raw, url)
            .then((response) => response.json())
            .then((result) => {
              setLoading(false);
              if (result.status == 0) {
                const pTypes = result.parcelTypeGroup.parcelTypes;
                const oltPtypes = [];
                let index = 0;
                pTypes.map((p) => {
                  oltPtypes.push({
                    index: index + 1,
                    id: p.id,
                    description: p.description,
                    maxLength: p.maxLength,
                    maxWidth: p.maxWidth,
                    maxHeight: p.maxHeight,
                    maxWeight: p.maxWeight,
                    minValue: p.minValue.replace(/\B(?=(\d{3})+(?!\d))/g, ","),
                    maxValue: p.maxValue.replace(/\B(?=(\d{3})+(?!\d))/g, ","),
                    envelopSupport: p.envelopSupport,
                    packageSupport: p.packageSupport,
                  });
                  index++;
                });
                setParcelTypes(oltPtypes);
              } else {
              }
            })
            .catch((error) => setLoading(false));
          const dsct = parcelType;
        }
      })
      .catch((error) => setLoading(false));
  }, []);
  const closeModal = (event) => {
    childRef.current.closeModal();
  };
  const addParcelType = (event) => {
    const prclTypes = [...parcelTypes];
    let valid = true;
    if (parcelType == "" || parcelType == null) {
      valid = false;
    }
    if (!valid) {
      setIsValid(false);
      return null;
    } else {
      let index = 0;
      if (prclTypes != null) {
        prclTypes.map((p) => {
          if (p.index > index) {
            index = p.index;
          }
        });
      }
      let pType = allParcelTypes.filter((p) => p.id === parcelType.value);
      if (pType != null && pType.length != 0) {
        pType = pType[0];
        const prcl = {
          index: index + 1,
          id: parcelType.value,
          description: pType.description,
          maxLength: pType.maxLength,
          maxWidth: pType.maxWidth,
          maxHeight: pType.maxHeight,
          maxWeight: pType.maxWeight,
          minValue: pType.minValue.replace(/\B(?=(\d{3})+(?!\d))/g, ","),
          maxValue: pType.maxValue.replace(/\B(?=(\d{3})+(?!\d))/g, ","),
          envelopSupport: pType.envelopSupport,
          packageSupport: pType.packageSupport,
        };
        prclTypes.push(prcl);
        setParcelTypes(prclTypes);
        setParcelType("");
        setRerender(!rerender);
      }
    }
  };
  const afterCloseModal = (event) => {};
  const insertParcelTypeGroup = (event) => {
    if (parcelTypes == null || parcelTypes.length == 0) {
      setErrorContent(
        <div>
          <div className="row justify-content-center p-4">
            افزودن حداقل يک نوع کالا الزامي است
          </div>
          <div className="row justify-content-center p-4">
            <Button
              btnType="Success"
              clicked={() => {
                closeModal();
              }}
            >
              بستن
            </Button>
          </div>
        </div>
      );
      childRef.current.openModal();
    } else {
      parcelTypes.map((p) => {
        p.minValue = p.minValue.toString().replace(/[^0-9]/g, "");
        p.maxValue = p.maxValue.toString().replace(/[^0-9]/g, "");
      });
      props.insertParcelTypeGroup(event, parcelTypes);
    }
  };
  const deleteParcelType = (event, id) => {
    const prcl = parcelTypes.filter((p) => p.index !== id);
    setParcelTypes(prcl);
    setRerender(!rerender);
  };
  const parcelTypeChange = (selectedOption) => {
    setParcelType(selectedOption);
  };
  let parcelTypeList = [];
  allParcelTypes.map((p) => {
    parcelTypeList.push({
      value: p.id,
      label: p.description,
    });
  });
  return (
    <div className="row justify-content-center mt-3">
      <div className="row justify-content-center w-100 pl-4 pr-4">
        <Select
          name="form-field-name"
          value={parcelType}
          placeholder="نوع بسته بندی"
          options={parcelTypeList}
          onChange={parcelTypeChange}
          col="8"
        />
      </div>
      <div className="row w-100 pl-4 pr-4 mt-4">
        <div className="col-12 text-center">
          <Button
            className="parcel-type-btn"
            btnType="General"
            clicked={(event) => addParcelType(event)}
          >
            ثبت نوع کالا
          </Button>
        </div>
      </div>
      <div className="row w-100 pl-4 pr-4 mt-4">
        <div className="col-12 text-center">
          {parcelTypes == null || parcelTypes.length == 0 ? (
            <div className="parcel-types-cntnr">
              <div className="row justify-content-center">
                مرسوله هاي مورد نظر را ثبت کنيد
              </div>
            </div>
          ) : (
            <div>
              {parcelTypes != null
                ? parcelTypes.map((p) => {
                    return (
                      <div className="row justify-content-center mt-4">
                        <div className="col-12">
                          <div className="parcel-type-cntnr">
                            <div className="row w-100" dir="ltr">
                              <Delete
                                onClick={(event) => {
                                  deleteParcelType(event, p.index);
                                }}
                              />
                            </div>
                            <div className="row">
                              <div className="col-3 mt-2 text-right">
                                شرح نوع کالا:
                              </div>
                              <div className="col-3 mt-2 text-right">
                                {p.description}
                              </div>
                              <div className="col-3 mt-2 text-right">
                                حداکثر طول مرسوله:
                              </div>
                              <div className="col-3 mt-2 text-right">
                                {p.maxLength}
                              </div>
                              <div className="col-3 mt-2 text-right">
                                حداکثر عرض مرسوله:
                              </div>
                              <div className="col-3 mt-2 text-right">
                                {p.maxWidth}
                              </div>
                              <div className="col-3 mt-2 text-right">
                                حداکثر ارتفاع مرسوله:
                              </div>
                              <div className="col-3 mt-2 text-right">
                                {p.maxHeight}
                              </div>
                              <div className="col-3 mt-2 text-right">
                                حداکثر وزن مرسوله:
                              </div>
                              <div className="col-3 mt-2 text-right">
                                {p.maxWeight}
                              </div>
                              <div className="col-3 mt-2 text-right">
                                حداقل ارزش مرسوله:
                              </div>
                              <div className="col-3 mt-2 text-right">
                                {p.minValue}
                              </div>
                              <div className="col-3 mt-2 text-right">
                                حداکثر ارزش مرسوله:
                              </div>
                              <div className="col-3 mt-2 text-right">
                                {p.maxValue}
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    );
                  })
                : ""}
            </div>
          )}
        </div>
      </div>
      <div className="row pl-4 pr-4 mt-4">
        <div className="col-6 text-center">
          <Button
            btnType="General"
            clicked={(event) => props.showParcelFormToggle(event, false)}
          >
            برگشت
          </Button>
        </div>
        <div className="col-6 text-center">
          <Button btnType="Success" clicked={insertParcelTypeGroup}>
            ثبت
          </Button>
        </div>
      </div>
      <Modal
        content={errorContent}
        ref={childRef}
        closePermission={true}
        closeModal={(event) => afterCloseModal(event)}
      />
    </div>
  );
};

export default ParcelTypeForm;
