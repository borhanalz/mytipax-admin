import { useEffect, useState } from "react";
import Button from "../../components/UI/Button/Button";
import Spinner from "../../components/UI/Spinner/Spinner";
import fetchData from "../../shared/fetchData";
import * as FileSaver from "file-saver"
import * as XLSX from "xlsx"
import "./PickupReports.css";

const PickupReports = () => {

    const [loading, setLoading] = useState(false);
    const [pickupReports, setPickupReports] = useState([]);

    useEffect(() => {
        getPickupReportsData();
    }, [])
    const getPickupReportsData = (event) => {
        var raw = JSON.stringify({})
        var url = 'management/api/v1/orders/getPickupReports'
        setLoading(true)
        fetchData(raw, url).then(response => response.json())
            .then(result => {
                setLoading(false)
                if (result.status == 0) {
                    setPickupReports(result.pickupReports);
                }
            })
            .catch(error => setLoading(false))
    }
    const exportToCSV = (event) => {
        setLoading(true);
        let count = 0;
        let exportOrder = []
        pickupReports?.map(p => {
            count++;
            exportOrder.push({
                'ردیف': count,
                'دوره': p.registerDate,
                'محدوده': p.polygonName,
                'ثبت شده': p.registerCount,
                'جمع آوری شده': p.pickupCount,
                'کنسل شده': p.cancelCount,
                'درصد جمع آوری': ((parseInt(p.pickupCount) / parseInt(p.registerCount)) * 100).toFixed(2),
                'سطح سرویس': ((parseInt(p.pickupCount) / (parseInt(p.registerCount) - parseInt(p.cancelCount))) * 100).toFixed(2),
            })
        })

        const fileType =
            "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet;charset=UTF-8";
        const fileExtension = ".xlsx";
        const ws = XLSX.utils.json_to_sheet(exportOrder);
        const wb = { Sheets: { data: ws }, SheetNames: ["data"] };
        const excelBuffer = XLSX.write(wb, { bookType: "xlsx", type: "array" });
        const data = new Blob([excelBuffer], { type: fileType });
        FileSaver.saveAs(data, 'Orders' + fileExtension)
        setLoading(false);
    }
    return (
        <>
            {loading ? <Spinner /> : ''}
            <div className="row justify-content-center mt-5">
                <div className="col-8 text-center">
                    <table className="table pickupTable">
                        <td className="pickupTd" style={{ borderTopRightRadius: '9px' }}>دوره</td>
                        <td className="pickupTd">محدوده</td>
                        <td className="pickupTd">ثبت شده</td>
                        <td className="pickupTd">جمع آوری شده</td>
                        <td className="pickupTd">کنسل شده</td>
                        <td className="pickupTd">درصد جمع آوری</td>
                        <td className="pickupTd" style={{ borderTopLeftRadius: '9px' }}>سطح سرویس</td>
                        {
                            pickupReports.map(p => {
                                return (
                                    <>
                                        <tr>
                                            <td>
                                                {p.registerDate}
                                            </td>
                                            <td>
                                                {p.polygonName}
                                            </td>
                                            <td>
                                                {p.registerCount}
                                            </td>
                                            <td>
                                                {p.pickupCount}
                                            </td>
                                            <td>
                                                {p.cancelCount}
                                            </td>
                                            <td>
                                                {((parseInt(p.pickupCount) / parseInt(p.registerCount)) * 100).toFixed(2)}
                                            </td>
                                            <td>
                                                {((parseInt(p.pickupCount) / (parseInt(p.registerCount) - parseInt(p.cancelCount))) * 100).toFixed(2)}
                                            </td>
                                        </tr>
                                    </>
                                )
                            })
                        }
                    </table>
                    <div className="row m-0 mt-4" style={{ justifyContent: 'end' }}>
                        <div className="col-2 p-0" style={{ textAlign: 'left' }}>
                            <Button btnType="Success" clicked={getPickupReportsData} >بروزرسانی</Button>
                        </div>
                        <div className="col-2 p-0" style={{ textAlign: 'left' }}>
                            <Button btnType="Success" clicked={exportToCSV} >خروجی اکسل</Button>
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}

export default PickupReports;