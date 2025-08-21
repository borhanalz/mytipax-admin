import React from 'react'
import './PickupOption.css'

const PickupOption = (props) => {
    return (
        <div className="col-12">
            <div className="pick-up-cntnr">
                <div className="mr-4">
                    <label className="container-pickup">
                        <input onChange={(event) => props.pickupOptionChange(event, props.option.id)} checked={props.pickupOption == props.option.id} type="radio" value="option" id="flexCheckDefault" />
                        <span className="checkmark-pickup"></span>
                        <div className="co-6">
                            <div className="pickup-head-desc">
                                &ensp;&ensp;&ensp;&ensp;&ensp;&ensp;{props.option.description}
                            </div>
                        </div>
                        <div className="col-5">
                            <span className="pickup-amount">{props.option.finalAmount != null ? Math.ceil(parseInt(props.option.finalAmount)).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",") : ''}</span>&ensp;&ensp;تومان
                        </div>
                    </label>&ensp;&ensp;&ensp;
                </div>
            </div>
        </div >
    )
}
export default PickupOption