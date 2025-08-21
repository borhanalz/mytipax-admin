
import React, { useRef, useState, useEffect } from 'react'
// import {
//     usePopupState,
//     bindHover,
//     bindPopover,
// } from 'material-ui-popup-state/hooks'
// import classes from './User.css';
// import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
// import { faUser } from '@fortawesome/free-solid-svg-icons'
// import Popover from 'material-ui-popup-state/HoverPopover'
// import Typography from '@material-ui/core/Typography'
// import Button from '@material-ui/core/Button'
// import { useHistory } from 'react-router-dom'
// import FetchData from '../../../shared/fetchData'
// import Modal from '../../UI/Modal/Modal'
// import RaiseCredit from '../../Credit/RaiseCredit'

const User = (props) => {

    // const [token, setToken] = useState(window.sessionStorage.getItem("token"))
    // const [balance, setBalance] = useState()
    // const [content, setContent] = useState()
    // const [loading, setLoading] = useState(false)
    // const childRef = useRef();

    // useEffect(() => {
    //     if (token !== null && token !== '') {
    //         setLoading(true)
    //         var raw = JSON.stringify({ "token": token })
    //         var url = 'accounts/getProfileInfo'
    //         FetchData(raw, url).then(response => response.json())
    //             .then(result => {
    //                 setLoading(false)
    //                 setBalance(result.account.balance.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ","))
    //             })
    //             .catch(error => setLoading(false))
    //     }
    // }, []);
    // let history = useHistory();

    // const getOngoingOrders = (event) => {
    //     history.push('/ONGOING-ORDERS');
    // }

    // const getFinishedOrders = (event) => {
    //     history.push('/FINISHED-ORDERS');
    // }

    // const getFavouriteOrders = (event) => {
    //     history.push('/FAVOURITE-ORDERS');
    // }
    // const doLogout = (event) => {
    //     window.sessionStorage.setItem("token", "")
    //     setToken("")
    //     props.setToken()
    //     history.push('/')
    // }
    // const getProfileInfo = (event) => {
    //     history.push('/PROFILE')
    // }
    // const getFavouriteParcels = (event) => {
    //     history.push('/FAVOURITE-PARCELS')
    // }

    // const closeModal = (event) => {
    //     childRef.current.closeModal()
    // }

    // const raiseCredit = (event) => {
    //     let content = <RaiseCredit closeModal={closeModal} />
    //     setContent(content)
    //     childRef.current.openModal()
    // }
    // const afterCloseModal = (event) => {
    // }

    // const popupState = usePopupState({
    //     variant: 'popover',
    //     popupId: 'demoPopover',
    // })

    // let sideMenu = ''
    // if (token !== '' && token !== null) {
    //     sideMenu =
    //         <div>

    //             <Button className={classes.UserMenu} variant="contained" {...bindHover(popupState)}>
    //                 <FontAwesomeIcon className={classes.Icon} icon={faUser} />
    //             </Button>
    //             <Popover
    //                 {...bindPopover(popupState)}
    //                 anchorOrigin={{
    //                     vertical: 'bottom',
    //                     horizontal: 'center',
    //                 }}
    //                 transformOrigin={{
    //                     vertical: 'top',
    //                     horizontal: 'center',
    //                 }}
    //                 disableRestoreFocus
    //             >
    //                 <Typography style={{ margin: 10, fontFamily: 'iranyekan', overflow: 'hidden' }}>
    //                     <div className="row justify-content-center">
    //                         <div className="col-4" className={classes.Header}>
    //                             <div className={classes.HeaderText}>
    //                                 حساب
    //             </div>
    //                         </div>
    //                         <div className="col-4" className={classes.Header}>
    //                             <div className={classes.HeaderText}>
    //                                 سفارشات
    //         </div>
    //                         </div>
    //                         <div className="col-4" className={classes.Header}>
    //                             <div className={classes.HeaderText}>
    //                             </div>
    //                         </div>
    //                     </div>
    //                     <div className="row justify-content-center" style={{ borderTop: '1px solid gray' }}>
    //                     </div>
    //                     <div className="row justify-content-center">
    //                         <div className="col">
    //                             <div className="row">
    //                                 <div className={classes.Content} onClick={getProfileInfo}>
    //                                     اطلاعات حساب
    //         </div>
    //                             </div>
    //                         </div>
    //                         <div className="col">
    //                             <div className="row" onClick={getOngoingOrders}>
    //                                 <div className={classes.Content}>
    //                                     سفارشات جاری
    //     </div>
    //                             </div>
    //                             <div className="row" onClick={getFinishedOrders}>
    //                                 <div className={classes.Content}>
    //                                     سفارشات تحویل شده
    //     </div>
    //                             </div>
    //                             <div className="row" onClick={getFavouriteOrders}>
    //                                 <div className={classes.Content}>
    //                                     سفارشات منتخب
    //     </div>
    //                             </div>
    //                         </div>
    //                         <div className="col">
    //                             <div className="row" onClick={getFavouriteParcels}>
    //                                 <div className={classes.Content}>
    //                                     مرسوله های منتخب
    //     </div>
    //                             </div>
    //                         </div>
    //                     </div>
    //                     <div className="row justify-content-center" style={{ borderTop: '1px solid gray' }}>
    //                     </div>
    //                     <div className="row justify-content-center mt-4">

    //                         <div className="col-4">

    //                             <div className={classes.LastComponent} onClick={doLogout}>
    //                                 <div className={classes.FooterText}>
    //                                     خروج
    //         </div>
    //                             </div>
    //                         </div>



    //                         <div className="col-8">
    //                             <div className="row">
    //                                 <div className="col-7">
    //                                     <div className={classes.FooterText}>
    //                                         موجودی:&ensp;&ensp;
    //                                     <span className={classes.CreditText}>
    //                                             {balance}
    //                                         </span>&ensp;&ensp;
    //                                          تومان
    //                                     </div>
    //                                 </div>
    //                                 <div className="col-5">
    //                                     <span className={classes.HeaderText} onClick={raiseCredit}> افزایش اعتبار</span>
    //                                 </div>
    //                             </div>
    //                         </div>
    //                     </div>
    //                 </Typography>
    //             </Popover>
    //         </div>
    // }

    // const setTokenValue = () => {
    //     const tokenValue = window.sessionStorage.getItem("token")
    //     setToken(tokenValue)
    //     bindHover(popupState)
    // }

    return (
        <div>
            {/* {sideMenu}
            < Modal
                content={content}
                ref={childRef}
                closePermission={true}
                closeModal={(event) => afterCloseModal(event)}
            /> */}
        </div>
    )
}
export default User