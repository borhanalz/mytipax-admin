import React, { useRef, useState } from 'react'
import Reveal from 'react-reveal/Reveal'
import Toolbar from '../Navigation/Toolbar.js'
import './Layout.css'
import Background from '../../assets/images/back1.png'
import MenuList from '../Menu/MenuList'
import { useHistory } from 'react-router-dom'
import FetchData from '../../shared/fetchData'
import { Redirect } from 'react-router-dom'
import Stepper from '../UI/ProgressBar/Stepper'

// Configure JSS

        const Layout = (props) => {
    const [isPopoverOpen, setIsPopoverOpen] = useState(false)
    const [open, setOpen] = useState(window.innerWidth < 700 ? false : true)
    const [registerVoice, setRegisterVoice] = useState(false)
    const [voice, setVoice] = useState('')
    const [stepper, setStepper] = useState('')
    const [step, setStep] = useState('')
    const [redirectStep, setRedirectStep] = useState(false)
    const [redirectStepPath, setRedirectStepPath] = useState('')
    const [hasStepper, setHasStepper] = useState(false)

    let history = useHistory();

    React.useEffect(() => {
        const historyPath = history.location.pathname
        if (historyPath === '/Register-Order' || historyPath === '/OPTIONS' || historyPath === '/sender' || historyPath === '/receiver' || historyPath === '/ORDER-OPTION') {
            const voiceOrderId = new URLSearchParams(window.location.search).get("order") != null && new URLSearchParams(window.location.search).get("order") != '' ? JSON.parse(new URLSearchParams(window.location.search).get("order")).voiceOrderId : ''

            var raw = JSON.stringify({"voiceOrder": {"id": voiceOrderId}, "voiceOrderId": voiceOrderId})
            var url = 'api/v1/orders/getVoiceOrderInfo'
            FetchData(raw, url).then(response => response.json())
                    .then(result => {
                        setRegisterVoice(true)
                        setVoice(result.voiceOrder.voice)
                    })
                    .catch(error => console.log(error))
        } else {
            if (registerVoice === true) {
                setRegisterVoice(false)
                setVoice('')
            }
        }
        const stepBack = (index) => {
            const orderURL = new URLSearchParams(window.location.search).get("order")
            if (index == 0) {
                if (orderURL != null) {
                    setRedirectStepPath('/Register-Order?' + 'order=' + orderURL)
                    setRedirectStep(true)
                    setHasStepper(true)
                    setTimeout(() => {
                        setRedirectStep(false)
                        setRedirectStepPath('')
                    }, 3000)
                }
            } else if (index == 1) {
                setRedirectStepPath('/OPTIONS?' + 'order=' + orderURL)
                setRedirectStep(true)
                setHasStepper(true)
                setTimeout(() => {
                    setRedirectStep(false)
                    setRedirectStepPath('')
                }, 3000)
            } else if (index == 2) {
                setRedirectStepPath('/sender?' + 'order=' + orderURL)
                setRedirectStep(true)
                setHasStepper(true)
                setTimeout(() => {
                    setRedirectStep(false)
                    setRedirectStepPath('')
                }, 3000)
            } else if (index == 3) {
                setRedirectStepPath('/receiver?' + 'order=' + orderURL)
                setRedirectStep(true)
                setHasStepper(true)
                setTimeout(() => {
                    setRedirectStep(false)
                    setRedirectStepPath('')
                }, 3000)
            } else if (index == 4) {
                setRedirectStepPath('/order-option?' + 'order=' + orderURL)
                setRedirectStep(true)
                setHasStepper(true)
                setTimeout(() => {
                    setRedirectStep(false)
                    setRedirectStepPath('')
                }, 3000)
            }
        }
        if (history.location.pathname.startsWith('/Register-Order')) {
            setStepper(<Stepper step ={0} stepBack={stepBack}/>)
            setStep(0)
        } else if (history.location.pathname.startsWith('/OPTIONS')) {
            setStepper(<Stepper step ={1} stepBack={stepBack} />)
            setStep(1)
        } else if (history.location.pathname.startsWith('/sender')) {
            setStepper(<Stepper step ={2} stepBack={stepBack} />)
            setStep(2)
        } else if (history.location.pathname.startsWith('/receiver')) {
            setStepper(<Stepper step ={3} stepBack={stepBack} />)
            setStep(3)
        } else if (history.location.pathname.startsWith('/order-option')) {
            setStepper(<Stepper step ={4} stepBack={stepBack} />)
            setStep(4)
        } else {
            setStepper(<Stepper step ={0} stepBack={stepBack}/>)
            setStep(0)
        }
    }, [history.location.pathname])

    var sectionStyle = {
        // backgroundImage: `url(${Background})`,
        backgroundRepeat: 'repeat'
    }


    const setIsOpen = () => {
        open ? setOpen(false) : setOpen(true)
    }
    const mainClass = open ? "LayoutMain" : "LayoutMainWhithoutMenu"
    const src = "data:audio/wav;base64," + voice
    const redirectStepper = redirectStep ? <Redirect to={redirectStepPath}/> : ''
    return (
            <div style={{height: "100%"}}>
                {redirectStepper}
                <Toolbar token={props.token} />
                <div className="LayoutContainer">
                    <MenuList open={open} isOpen={setIsOpen} />
                    <main className={mainClass} style={sectionStyle}>
                        {registerVoice == true ? <div className="row justify-content-center">
                            <audio className="mb-4" controls="controls" autobuffer="autobuffer">
                                <source src={src} />
                            </audio>
                        </div> : ''}
                        {(history.location.pathname.startsWith('/Register-Order') ||
                                    history.location.pathname.startsWith('/OPTIONS') ||
                                    history.location.pathname.startsWith('/sender') ||
                                    history.location.pathname.startsWith('/receiver') ||
                                    history.location.pathname.startsWith('/order-option')) && step !== ''
                                    ? stepper : ''}
                        {props.children}
                    </main>
                </div >
            
            </div >
            )
}
export default Layout;
