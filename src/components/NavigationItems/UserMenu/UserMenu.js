import React, { useRef, useState, useEffect } from 'react'
// import RaiseCredit from '../../Credit/RaiseCredit'
import Modal from '../../UI/Modal/Modal'
import './UserMenu.css'
import FetchData from '../../../shared/fetchData'
import { useHistory } from 'react-router-dom'

const UserMenu = (props) => {

    const [token, setToken] = useState(sessionStorage.getItem("token"))
    const [balance, setBalance] = useState()
    const [content, setContent] = useState()
    const [loading, setLoading] = useState(false)
    const childRef = useRef()

    useEffect(() => {
        if (token !== null && token !== '') {
            setLoading(true)
            var raw = JSON.stringify({})
            var url = 'management/api/v1/accounts/getProfileInfo'
            FetchData(raw, url).then(response => response.json())
                .then(result => {
                    setLoading(false)
                    setBalance(result.account.balance.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ","))
                })
                .catch(error => setLoading(false))
        }
    }, []);
    let history = useHistory();


    const getOngoingOrders = (event) => {
        history.push('/ONGOING-ORDERS');
    }

    const getFinishedOrders = (event) => {
        history.push('/FINISHED-ORDERS');
    }

    const getFavouriteOrders = (event) => {
        history.push('/FAVOURITE-ORDERS');
    }
    const getProfileInfo = (event) => {
        history.push('/PROFILE')
    }
    const getFavouriteParcels = (event) => {
        history.push('/FAVOURITE-PARCELS')
    }

    const closeModal = (event) => {
        childRef.current.closeModal()
    }

    const raiseCredit = (event) => {
        // let content = <RaiseCredit closeModal={closeModal} />
        // setContent(content)
        // childRef.current.openModal()
    }
    const afterCloseModal = (event) => {
    }
    const menu = token != '' && token != null ? <div>

        <div className="row">

            <div className="UserContent" onClick={getProfileInfo}>
                اطلاعات حساب
            </div>
        </div>
        <div className="row" onClick={getFinishedOrders}>
            <div className="UserContent">
                سفارشات تحویل شده
            </div>
        </div>
        <div className="row" onClick={getOngoingOrders}>
            <div className="UserContent">
                سفارشات جاری
            </div>
        </div>
        <div className="row" onClick={getFinishedOrders}>
            <div className="UserContent">
                سفارشات تحویل شده
            </div>
        </div>
        <div className="row" onClick={getFavouriteOrders}>
            <div className="UserContent">
                سفارشات منتخب
            </div>
        </div>
        <div className="row" onClick={getFavouriteParcels}>
            <div className="UserContent">
                مرسوله های منتخب
            </div>
        </div>
        < Modal
            content={content}
            ref={childRef}
            closePermission={true}
            closeModal={(event) => afterCloseModal(event)}
        />
    </div> : ''
    return (
        menu
    )
}

export default UserMenu