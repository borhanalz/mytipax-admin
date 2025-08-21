import React from 'react'
import './IconMessages.css'
import Warning from '@material-ui/icons/Warning'
import Error from '@material-ui/icons/Error'
import CheckBox from '@material-ui/icons/CheckBox'

const IconMessage = (props) => {
    if (props.type == 'warning') {
        return (
            <Warning className={[props.className, "IconWarning"].join(' ')} />
        )
    }
    else if (props.type == 'error') {
        return (
            <Error className={[props.className, "IconError"].join(' ')} />
        )
    }
    else if (props.type == 'success') {
        return (
            <CheckBox className={[props.className, "IconSuccess"].join(' ')} />
        )
    }
    else {
        return (
            <div></div>
        )
    }
}

export default IconMessage