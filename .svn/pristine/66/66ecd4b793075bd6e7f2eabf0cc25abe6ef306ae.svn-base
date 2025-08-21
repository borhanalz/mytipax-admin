
import React, { Component } from 'react'
import { OutTable, ExcelRenderer } from 'react-excel-renderer'

const ExcelPage = (props) => {

    const fileHandler = (event) => {
        let fileObj = event.target.files[0];

        //just pass the fileObj as parameter
        ExcelRenderer(fileObj, (err, resp) => {
            if (err) {
            }
            else {
                props.getExcelData(resp)
            }
        });

    }

    return (
        <input type="file" onChange={fileHandler} style={{ "padding": "10px" }} />
    )
}
export default ExcelPage