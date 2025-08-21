import React, { Component }
from 'react'
import './VoiceOrder.css'
import Button from '../UI/Button/Button'

        class VoiceOrder extends Component {

    state = {
        showVoice: "VoiceFadeOut"
    }

    componentWillReceiveProps() {
        if (this.props.order.voice === null) {
            this.setState({showVoice: "VoiceFadeOut"})
        }
    }
    getVoiceInfo = (event, id) => {
        this.props.getVoiceInfo(event, id)
    }
    render() {
        const permission = sessionStorage.getItem("permission")
        const voiceClass = this.props.showVoice
        const order = this.props.order
        const orderClass = order.isConfirmed == '1' ? "VoiceConfirmedOrder" : "VoiceOrder"
        const src = "data:audio/wav;base64," + this.props.order.voice
        const audio = this.props.order.voice !== null ? <audio controls="controls" autobuffer="autobuffer">
            <source src={src} />
        </audio> : ''
        return (
                <div>
                    <div className="row justify-content-center mt-2">
                        <div className={orderClass}>
                            <div className="row justify-content-center">
                                <div className="col-6 small-voice-ord-col">
                                    <div className="row justify-content-center">
                                        <div className="col-6">
                                            شماره سفارش صوتی:
                                        </div>
                                        <div className="col-6">
                                            {order.voiceNumber}
                                        </div>
                                    </div>
                                </div>
                                <div className="col-6 small-voice-ord-col">
                                    <div className="row justify-content-center">
                                        <div className="col-6">
                                            تاریخ ثبت:
                                        </div>
                                        <div className="col-6">
                                            {order.registerDate}
                                        </div>
                                    </div>
                                </div>
                                <div className="col-6 small-voice-ord-col">
                                    <div className="row justify-content-center">
                                        <div className="col-6">
                                            نام ثبت کننده:
                                        </div>
                                        <div className="col-6">
                                            {order.name} {order.lastName}
                                        </div>
                                    </div>
                                </div>
                                <div className="col-6 small-voice-ord-col">
                                    <div className="row justify-content-center">
                                        <div className="col-6">
                                            شماره همراه:
                                        </div>
                                        <div className="col-6">
                                            {order.cellNumber}
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <hr className="m-2"/>
                            <div className="row mt-1">
                                <div className="col-2 small-voice-ord-btn">
                                    <Button className="VoiceBtn" btnType="General" clicked={(event) => this.props.getVoiceInfo(event, order.id)}>شنیدن صدا</Button>
                                </div>
                
                                {!!permission && permission.includes('VOICEORDER_WRITE') && order.isConfirmed != '1' ?
                                    <div className="col-2 small-voice-ord-btn">
                                        <Button className="VoiceBtn" btnType="General" clicked={(event) => this.props.registerOrder(event, order.id)}>ثبت سفارش</Button>
                                    </div>
                                            :
                                    <div className="col-2 small-voice-ord-btn">
                                    </div>
                                }
                                {order.isConfirmed == '1' ?
                                    <div className="col-5 mt-1 text-left small-voice-ord-btn" style={{color: '#fe7235'}}>
                                        شماره سفارش:
                                    </div>
                                            :
                                    <div className="col-5 mt-1 text-left small-voice-ord-btn" style={{color: '#fe7235'}}>
                                    </div>
                                }
                                {order.isConfirmed == '1' ?
                                    <div className="col-3 mt-1 text-right small-voice-ord-btn" style={{color: '#fe7235'}}>
                                        {order.orderNumber}
                                    </div>
                                            :
                                    <div className="col-3 mt-1 text-left small-voice-ord-btn" style={{color: '#fe7235'}}>
                                    </div>
                                }
                            </div>
                        </div>
                    </div>
                    <div className={voiceClass}>
                        <div className="row justify-content-center mt-2">
                            {audio}
                        </div>
                    </div>
                </div>

                )
    }
}

export default VoiceOrder