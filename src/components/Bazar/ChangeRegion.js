import { useEffect } from "react";
import { useState } from "react";
import fetchData from "../../shared/fetchData";
import ContentForm from "../UI/ContentForm/ContentForm";
import Select from "../UI/Select/Select";
import Button from "../UI/Button/Button";

const ChangeRegion = (props) => {
    const [regions, setRegions] = useState([]);
    const [region, setRegion] = useState('');
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        var info = {
            "pn": "1", "pl": "1000000"
        }
        var raw = JSON.stringify(info)
        var url = 'management/api/v1/bazarRegions/getRegions'
        fetchData(raw, url).then(response => response.json())
            .then(result => {
                setLoading(false)
                if (result.status == 0) {
                    result.regions.map((r) => {
                        r.description = r.regionName + "-" + r.regionCode
                    })
                    setRegions(result.regions);
                }
            })
            .catch(error => setLoading(false))
    }, [])
    const cancelOrderSubmit = () => {
        var info = {
            orderId: props.orderId, regionId: region?.value
        }
        var raw = JSON.stringify(info)
        var url = 'management/api/v1/bazarOrders/changeOrderRegion'
        fetchData(raw, url).then(response => response.json())
            .then(result => {
                setLoading(false)
                if (result.status == 0) {
                    props.closeModalAndUpdate();
                }
            })
            .catch(error => setLoading(false))
    }
    let regionList = []
    regions.map(r => {
        regionList.push({
            value: r.id,
            label: r.description
        })
    })
    return (

        <ContentForm>
            <div className="row w-100 ml-0 mr-0 pl-4 pr-4 mt-4">

                <Select
                    name="form-field-name"
                    value={region}
                    placeholder="ناحیه"
                    options={regionList}
                    onChange={(value) => setRegion(value)}
                    col="12 mt-4"
                />
            </div>
            <div className="row pl-4 pr-4 mt-4">
                <div className="col-6 text-center">
                    <Button btnType="General" clicked={(event) => props.closeModal()} >برگشت</Button>
                </div>
                <div className="col-6 text-center">
                    <Button btnType="Success" clicked={cancelOrderSubmit} >ثبت</Button>
                </div>
            </div>
        </ContentForm>
    )
}

export default ChangeRegion;