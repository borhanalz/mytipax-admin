import React from 'react';
import PropTypes from 'prop-types';
import SwipeableViews from 'react-swipeable-views';
import { makeStyles, useTheme, MuiThemeProvider, createMuiTheme } from '@material-ui/core/styles';
import AppBar from '@material-ui/core/AppBar';
import Tabs from '@material-ui/core/Tabs';
import Tab from '@material-ui/core/Tab';
import Typography from '@material-ui/core/Typography';
import Inquiry from '../../../containers/Inquiry/Inquiry'
import { orange, pink, green, cyan } from "@material-ui/core/colors"
import './TabbedPanel.css'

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


    return (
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
                        <Tab label="ارسال بین شهری" />
                        <Tab label="رهگیری بسته" />
                    </Tabs>
                </AppBar>
                <SwipeableViews
                    // axis={theme.direction === 'rtl' ? 'x-reverse' : 'x'}
                    axis={'x-reverse'}
                    style={{
                        fontFamily: 'iranyekan!important'
                    }}
                    index={value}
                    onChangeIndex={handleChangeIndex}
                >
                    <TabContainer dir="rtl"><Inquiry /></TabContainer>
                    <TabContainer dir="rtl">{props.retriveOrder}</TabContainer>
                </SwipeableViews>
            </div>
        </MuiThemeProvider>
    );
}
export default FullWidthTabs