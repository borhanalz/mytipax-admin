import React, { Component } from "react";
import { DateTimeInput, DateTimeInputSimple, DateInput, DateInputSimple } from 'react-hichestan-datetimepicker'
import './DatePicker.css'
import moment from 'moment-jalaali'

        const DatePickerClass = (props) => {

    const [date, setDate] = React.useState(null)

    React.useEffect(() => {
        if (props.value != null && props.value != '') {
            setDate(props.value != null && props.value != '' ? moment(props.value, 'jYYYY/jMM/jDD').format('YYYY/MM/DD') : '')
        } else {
            setDate(null)
        }
    }, [props.value])
    const handleChange = (event) => {
        setDate(moment(event.target.value).format('jYYYY/jMM/jDD'))
        props.change("", moment(event.target.value).format('jYYYY/jMM/jDD'))
    }
    const mButton = props.search == true ? '' : 'mb-3'
    return (
            <div className={`col-md-${props.col} ${mButton}`}>
                <div className="floatLabel">
                    <div>
                        <div className={["DatePicker", props.className].join(' ')}>
                            <DateInput value={date} name={'myDateTime'} readOnly={true} autoOk={true} onChange={(event) => {
                                    handleChange(event)
                                           }} />
            
                        </div>
                    </div>
                    <label htmlFor='car_group' className={props.value !== '' ? 'floatLabelWhenValue' : 'label'}>
                        {props.placeHolder}
                    </label>
                </div>
            </div>
            )
}
export default DatePickerClass