
import React from 'react';
import Grid from '@material-ui/core/Grid';
import Favorite from '@material-ui/icons/Favorite';
import { makeStyles } from '@material-ui/core/styles';

const useStyles = makeStyles(theme => ({
    root: {
        color: theme.palette.text.primary,
    },
    icon: {
        margin: theme.spacing(1),
        fontSize: 32,
    },
}));

export default function SvgMaterialIcons() {
    const classes = useStyles();
    return (
        <Grid container className={classes.root}>
            <Favorite className={classes.icon} />
        </Grid>
    );
}