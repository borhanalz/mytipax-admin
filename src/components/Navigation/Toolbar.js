import React, { useState, useEffect } from 'react'
import FetchData from '../../shared/fetchData'
import './Toolbar.css'

const Toolbar = (props) => {

    const [name, setName] = useState('')

    useEffect(() => {
        const token = sessionStorage.getItem("token")
        if (token !== null && token !== '') {
            var raw = JSON.stringify({ "user": {} })
            var url = 'management/api/v1/users/getMyInfo'
            FetchData(raw, url).then(response => response.json())
                .then(result => {
                    setName(result.user.name + ' ' + result.user.lastname)
                })
                .catch(error => console.log(error))
        }
    }, [])
    return (
        <div className="Toolbar">
            <div className="UserInfo">
                {name}
            </div>
        </div>
    )
}

export default Toolbar;