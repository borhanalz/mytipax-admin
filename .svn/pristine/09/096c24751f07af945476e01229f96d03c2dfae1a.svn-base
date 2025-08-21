import React, { Component } from 'react'
import './NavigationItems.css'
import NavigationItem from './NavigationItem/NavigationItem'

const NavigationItems = (props) => {
    const token = sessionStorage.getItem("token")
    return (
        <div className="mainMenu">
            {token == null || token == '' ? <div className="Login" onClick={props.login}>ورود</div> : ''}
            <NavigationItem link="/" exact >خانه</NavigationItem>
            <NavigationItem link="/REGISTERORDER" >ثبت سفارش</NavigationItem>
            <NavigationItem link="/FAQ" >سوالات متداول</NavigationItem>
            <NavigationItem link="/RECORD" >ثبت سفارش صوتی</NavigationItem>
            <NavigationItem link="/GROUP-ORDERS" >ثبت سفارش گروهی</NavigationItem>
        </div>

    )
}

export default NavigationItems