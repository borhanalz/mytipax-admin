import AppBar from '@material-ui/core/AppBar';
import { createMuiTheme, makeStyles, MuiThemeProvider } from '@material-ui/core/styles';
import Tab from '@material-ui/core/Tab';
import Tabs from '@material-ui/core/Tabs';
import Typography from '@material-ui/core/Typography';
import PropTypes from 'prop-types';
import React, { useEffect, useState } from "react";
import SwipeableViews from 'react-swipeable-views';
import './Container.css';
import SettledReturnCash from "./SettledReturnCash/SettledReturnCash";
import NotSettledReturnCash from "./NotSettledReturnCash/SettledReturnCash";

function TabContainer({ children, dir }) {
    return (
        <Typography component="div" dir={dir} style={{ padding: 8 * 3 }}>
            {children}
        </Typography>
    );
}

TabContainer.propTypes = {
    children: PropTypes.node.isRequired,
    dir: PropTypes.string.isRequired,
};

const useStyles = makeStyles(theme => ({
    root: {
        backgroundColor: theme.palette.background.paper,
        width: '100%',
        direction: 'rtl'
    },
}));


const FullWidthTabs = (props) => {
    // const classes = useStyles();
    // const theme = useTheme();
    const [value, setValue] = React.useState(0);
    const [rerender, setRerender] = useState(false);
    useEffect(() => {
    }, [rerender]);
    function handleChange(event, newValue) {
        setValue(newValue);
    }

    function handleChangeIndex(index) {
        setValue(index);
    }
    const theme = createMuiTheme({
        overrides: {
            root: {
                border: '1px solid #363232',
                borderRadius: '9px',
            },
            MuiTabs: {
                indicator: {
                    backgroundColor: '#007752'
                }
            },
            MuiTab: {
                root: {
                    fontFamily: 'iranyekan!important',
                    "&:hover": {
                        // backgroundColor: pink[100],
                        color: '#007752'
                    },
                    "&$selected": {
                        // backgroundColor: '#007752',
                        color: '#007752 !important',
                        "&:hover": {
                            // backgroundColor: cyan[500],
                            color: '#007752'
                        }
                    }
                }
            },
            MuiPaper: {
                root: {
                    borderTopRightRadius: '9px',
                    borderTopLeftRadius: '9px'
                }
            }
        }
    });
    const reloadPage = () => {
        setRerender(!rerender);
    }
    return (
        <div className="row justify-content-center">
            <div className="Content">
                <MuiThemeProvider theme={theme}>
                    <div className="Root">
                        <AppBar position="static" color="default">
                            <Tabs
                                value={value}
                                onChange={handleChange}
                                indicatorColor="primary"
                                textColor="primary"
                                variant="fullWidth"
                            >
                                <Tab label="درخواست های ثبت شده" />
                                <Tab label="درخواست های تسویه شده" />
                            </Tabs>
                        </AppBar>
                        <SwipeableViews
                            axis={'x-reverse'}
                            style={{
                                fontFamily: 'iranyekan!important'
                            }}
                            index={value}
                            onChangeIndex={handleChangeIndex}
                        >
                            <TabContainer dir="rtl"><NotSettledReturnCash rerender={rerender} reloadPage={reloadPage} /></TabContainer>
                            <TabContainer dir="rtl"><SettledReturnCash rerender={rerender} reloadPage={reloadPage} /></TabContainer>
                        </SwipeableViews>
                    </div>
                </MuiThemeProvider>
            </div>
        </div>
    )
}
export default FullWidthTabs