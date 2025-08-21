import React from 'react'
import './ContentForm.css'

        const ContentForm = (props) => {
    return (
            <div className="cntnt-form">
                {props.children}
            </div>
            )
}
export default ContentForm