import { Collapse } from "@mui/material";
import React from "react";
import ReactPaginate from 'react-paginate';
import { useHistory } from "react-router-dom";
import Carrier from "../../components/Carrier/Carrier";
import CarrierForm from "../../components/CarrierForm/CarrierForm";
import Button from "../../components/UI/Button/Button";
import Input from "../../components/UI/Input/Input";
import LocalSearch from "../../components/UI/Search/Search";
import fetchData from "../../shared/fetchData";
import { updateObject } from "../../shared/utility";

const CarrierManagement = (props) => {

    const [loading, setLoading] = React.useState(false)
    const [edit, setEdit] = React.useState(false)
    const [showForm, setShowForm] = React.useState(false)
    const [offset, setOffset] = React.useState(1)
    const [perPage, setPerPage] = React.useState(10)
    const [pageCount, setPageCount] = React.useState(0)
    const [carriers, setCarriers] = React.useState([])
    const [carrier, setCarrier] = React.useState('')
    const [search, setSearch] = React.useState({
        description: {
            type: 'input',
            elementConfig: {
                type: 'text',
                placeholder: 'شرح'
            },
            validation: {
            },
            errorMessage: 'الزامی است',
            valid: true,
            value: ''
        }
    })
    let history = useHistory();
    React.useEffect(() => {
        setLoading(true)
        var raw = JSON.stringify({
            "carrier": {},
            "pl": perPage,
            "pn": offset,
        })
        loadData(raw);
    }, []);

    const loadData = (raw) => {
        var url = 'management/api/v1/carriers/getCarriers'
        fetchData(raw, url)
            .then(response => response.json())
            .then(result => {
                setLoading(false)
                if (result.status == 0) {
                    setPageCount(result.count / parseInt(perPage))
                    setCarriers(result.carriers)
                }
            })
            .catch(error => setLoading(false))
    }

    const refresh = (event) => {
        setLoading(true)
        const srch = search
        for (let key in srch) {
            srch[key].value = ''
        }
        setSearch(srch)
        setOffset(1);
        var raw = JSON.stringify({
            "carrier": {},
            "pl": perPage,
            "pn": 1,
        })
        loadData(raw);
    }

    const searchFn = (event) => {
        setLoading(true)
        var raw = JSON.stringify({
            "carrier": {
                "description": search.description.value
            },
            "pl": perPage,
            "pn": "1",
        });
        loadData(raw);
    }
    const handlePageClick = (e) => {
        setLoading(true)
        setOffset(e.selected + 1)
        var raw = JSON.stringify({
            "carrier": {
                "description": search.description.value
            },
            "pl": perPage,
            "pn": e.selected + 1,
        });
        loadData(raw);
    }

    const editCarrier = (event, id) => {
        const cr = carriers.filter(c => c.id === id);
        if (cr != null && cr.length != 0) {
            setCarrier(cr[0]);
            setEdit(true);
            setShowForm(true);
        }
    }

    const inputChangedHandlerSearch = (event, controlName) => {
        const updatedControls = updateObject(search, {
            [controlName]: updateObject(search[controlName], {
                value: event.target.value
            })
        });
        setSearch(updatedControls)
    }

    const formElementsArray = [];
    for (let key in search) {
        formElementsArray.push({
            id: key,
            config: search[key]
        });
    }
    let formSearch = formElementsArray.map(formElement => {

        let className = '3 small-col-100'
        return (
            <Input
                key={formElement.id}
                elementType={formElement.config.elementType}
                elementConfig={formElement.config.elementConfig}
                value={formElement.config.value}
                invalid={!formElement.config.valid}
                shouldValidate={formElement.config.validation}
                placeholder={formElement.config.placeholder}
                errorMessage={formElement.config.errorMessage}
                col={className}
                changed={(event) => inputChangedHandlerSearch(event, formElement.id)} />
        )
    })
    let formS = <div>
        <div className="row pl-4" dir="ltr" style={{ height: '20px' }}>
            <Button btnType="Refresh" clicked={refresh}></Button>
        </div>
        <div className="row mt-3">
            {formSearch}
        </div>
        <div className="row pl-3 mt-3" dir="ltr" >
            <Button btnType="Search" clicked={searchFn}>جستجو</Button>
        </div>
    </div>



    const carrierList = carriers != null && carriers.length != 0 ? carriers.map(a => {
        return <Carrier editCarrier={editCarrier} carrier={a} reloadGrid={searchFn} />
    })
        : '';
    return (
        <div>
            <Collapse in={!showForm} >
                <LocalSearch form={formS} />
                <div className="mt-3">
                    {carrierList}
                </div>
                {carriers != null && carriers.length != 0 ? <div className="row justify-content-center">
                    <ReactPaginate
                        previousLabel={"→قبلی"}
                        nextLabel={"بعدی←"}
                        breakLabel={"..."}
                        breakClassName={"break-me"}
                        pageCount={pageCount}
                        marginPagesDisplayed={2}
                        pageRangeDisplayed={1}
                        onPageChange={handlePageClick}
                        containerClassName="pagination"
                        subContainerClassName={"pages pagination"}
                        forcePage={offset >= 0 ? offset - 1 : offset}
                        activeClassName={"active"} />
                </div> : ''}
            </Collapse>
            <Collapse in={showForm} >
                <CarrierForm backToGrid={() => {
                    setShowForm(false);
                    setEdit(false);
                }}
                    reloadGrid={(event) => {
                        setEdit(false);
                        setShowForm(false);
                        searchFn(event);
                    }} edit={editCarrier} carrier={carrier} />
            </Collapse>
        </div>
    )
}

export default CarrierManagement;