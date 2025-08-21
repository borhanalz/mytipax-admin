import React from 'react'
import './EmptyList.css'
import Error from '@material-ui/icons/Error'

const EmptyList = (props) => {
    return (
        <div className="row justify-content-center">
            <div className="EmptyContainer">

                <div className="col-4">
                    <Error className="EmptyIcon" />
                </div>
                <div className="col-8">
                    <div className="EmptyText">
                        {props.text}
                    </div>
                </div>
            </div>
        </div>
    )
}

export default EmptyList