import { useState, useEffect } from "react";
import { makeStyles, withStyles } from "@material-ui/core/styles";
import AppBar from "@material-ui/core/AppBar";
import Toolbar from "@material-ui/core/Toolbar";
import Typography from "@material-ui/core/Typography";
import Avatar from "@material-ui/core/Avatar";
import Container from "@material-ui/core/Container";
import React from "react";
import About from "./About"; 
import Card from "@material-ui/core/Card";
import CardContent from "@material-ui/core/CardContent";
import {
  Paper,
  CardActionArea,
  CardMedia,
  Grid,
  TableContainer,
  Table,
  TableBody,
  TableHead,
  TableRow,
  TableCell,
  Button,
  CircularProgress
} from "@material-ui/core";
import cblogo from "./cblogos@.PNG";
import image from "./bg2.png";
import { DropzoneArea } from "material-ui-dropzone";
import { common } from "@material-ui/core/colors";
import Clear from "@material-ui/icons/Clear";

const ColorButton = withStyles((theme) => ({
  root: {
    color: theme.palette.getContrastText(common.white),
    backgroundColor: common.white,
    "&:hover": {
      backgroundColor: "#ffffff7a"
    }
  }
}))(Button);

const axios = require("axios").default;

const useStyles = makeStyles((theme) => ({
  grow: {
    flexGrow: 1
  },
  clearButton: {
    width: "100%",
    borderRadius: "12px",
    padding: "14px 20px",
    color: "#48a033",
    fontSize: "18px",
    fontWeight: 700,
    backgroundColor: "#ffffffcc",
    "&:hover": {
      backgroundColor: "#e8f5e9"
    },
    transition: "all 0.3s ease-in-out"
  },
  root: {
    maxWidth: 345,
    flexGrow: 1
  },
  media: {
    height: 400,
    borderTopLeftRadius: "15px",
    borderTopRightRadius: "15px"
  },
  paper: {
    padding: theme.spacing(2),
    margin: "auto",
    maxWidth: 500,
    borderRadius: "15px",
    background: "rgba(255,255,255,0.85)"
  },
  gridContainer: {
    justifyContent: "center",
    padding: "4em 1em 2em 1em"
  },
  mainContainer: {
    backgroundImage: `url(${image})`,
    backgroundRepeat: "no-repeat",
    backgroundPosition: "center",
    backgroundSize: "cover",
    height: "93vh",
    marginTop: "8px",
    display: "flex",
    alignItems: "center"
  },
  imageCard: {
    margin: "auto",
    maxWidth: 420,
    backgroundColor: "rgba(134, 150, 201, 0.8)",
    boxShadow: "0px 8px 40px rgba(0,0,0,0.2)",
    borderRadius: "20px",
    transition: "transform 0.3s ease-in-out",
    "&:hover": {
      transform: "scale(1.02)"
    }
  },
  imageCardEmpty: {
    padding: theme.spacing(2)
  },
  noImage: {
    margin: "auto",
    width: 400,
    height: 400
  },
  tableContainer: {
    backgroundColor: "transparent !important",
    boxShadow: "none !important"
  },
  table: {
    backgroundColor: "transparent !important"
  },
  tableHead: {
    backgroundColor: "transparent !important"
  },
  tableRow: {
    backgroundColor: "transparent !important"
  },
  tableCell: {
    fontSize: "20px",
    fontWeight: 600,
    color: "#333",
    padding: "12px 20px"
  },
  tableCell1: {
    fontSize: "16px",
    fontWeight: 600,
    color: "#555",
    padding: "10px 20px"
  },
  tableBody: {
    backgroundColor: "transparent !important"
  },
  text: {
    color: "#fff",
    textAlign: "center"
  },
  buttonGrid: {
    maxWidth: "420px",
    marginTop: "1em"
  },
  detail: {
    backgroundColor: "#fdfdfd",
    borderBottomLeftRadius: "15px",
    borderBottomRightRadius: "15px",
    padding: theme.spacing(2),
    textAlign: "center"
  },
  appbar: {
    background: "linear-gradient(90deg,rgb(28, 96, 164) 0%,rgb(103, 138, 190) 100%)",
    boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
    color: "white"
  },
  loader: {
    color: "#be6a77 !important",
    marginBottom: "10px"
  },
  title: {
    fontFamily: "'Poppins', sans-serif",
    fontWeight: 700,
    letterSpacing: "0.5px"
  }
}));

export const ImageUpload = () => {
  const classes = useStyles();
  const [selectedFile, setSelectedFile] = useState();
  const [preview, setPreview] = useState();
  const [data, setData] = useState();
  const [image, setImage] = useState(false);
  const [isLoading, setIsloading] = useState(false);
  let confidence = 0;

  const sendFile = async () => {
    if (image) {
      let formData = new FormData();
      formData.append("file", selectedFile);
      let res = await axios({
        method: "post",
        url: process.env.REACT_APP_API_URL,
        data: formData
      });
      if (res.status === 200) {
        setData(res.data);
      }
      setIsloading(false);
    }
  };

  const clearData = () => {
    setData(null);
    setImage(false);
    setSelectedFile(null);
    setPreview(null);
  };

  useEffect(() => {
    if (!selectedFile) {
      setPreview(undefined);
      return;
    }
    const objectUrl = URL.createObjectURL(selectedFile);
    setPreview(objectUrl);
  }, [selectedFile]);

  useEffect(() => {
    if (!preview) {
      return;
    }
    setIsloading(true);
    sendFile();
  }, [preview]);

  const onSelectFile = (files) => {
    if (!files || files.length === 0) {
      setSelectedFile(undefined);
      setImage(false);
      setData(undefined);
      return;
    }
    setSelectedFile(files[0]);
    setData(undefined);
    setImage(true);
  };

  if (data) {
    confidence = (parseFloat(data.confidence) * 100).toFixed(2);
  }

  return (
    <React.Fragment>
      <AppBar position="static" className={classes.appbar}>
        <Toolbar>
          <Typography className={classes.title} variant="h6" noWrap>
            LeafIQ
          </Typography>
          <div className={classes.grow} />
          <Avatar src={cblogo}></Avatar>
        </Toolbar>
      </AppBar>
      <Container
        maxWidth={false}
        className={classes.mainContainer}
        disableGutters={true}
      >
        <Grid
          className={classes.gridContainer}
          container
          direction="row"
          justifyContent="center"
          alignItems="center"
          spacing={2}
        >
          <Grid item xs={12}>
            <Card
              className={`${classes.imageCard} ${
                !image ? classes.imageCardEmpty : ""
              }`}
            >
              {image && (
                <CardActionArea>
                  <CardMedia
                    className={classes.media}
                    image={preview}
                    component="image"
                    title="Leaf Image"
                  />
                </CardActionArea>
              )}
              {!image && (
  <CardContent className={classes.content}>
    <Typography
      variant="h6"
      align="center"
      style={{ fontWeight: 600, marginBottom: "1rem" }}
    >
      Plant Disease Detection System
    </Typography>
    <DropzoneArea
      acceptedFiles={["image/*"]}
      dropzoneText={
        "Drag and drop an image of a potato plant leaf to process"
      }
      onChange={onSelectFile}
    />
  </CardContent>
)}

              {data && (
                <CardContent className={classes.detail}>
                  <TableContainer
                    component={Paper}
                    className={classes.tableContainer}
                  >
                    <Table
                      className={classes.table}
                      size="small"
                      aria-label="simple table"
                    >
                      <TableHead className={classes.tableHead}>
                        <TableRow className={classes.tableRow}>
                          <TableCell className={classes.tableCell1}>
                            Label:
                          </TableCell>
                          <TableCell
                            align="right"
                            className={classes.tableCell1}
                          >
                            Confidence:
                          </TableCell>
                        </TableRow>
                      </TableHead>
                      <TableBody className={classes.tableBody}>
                        <TableRow className={classes.tableRow}>
                          <TableCell
                            component="th"
                            scope="row"
                            className={classes.tableCell}
                          >
                            {data.class}
                          </TableCell>
                          <TableCell
                            align="right"
                            className={classes.tableCell}
                          >
                            {confidence}%
                          </TableCell>
                        </TableRow>
                      </TableBody>
                    </Table>
                  </TableContainer>
                </CardContent>
              )}
              {isLoading && (
                <CardContent className={classes.detail}>
                  <CircularProgress
                    color="secondary"
                    className={classes.loader}
                  />
                  <Typography
                    className={classes.title}
                    variant="h6"
                    noWrap
                  >
                    Processing
                  </Typography>
                </CardContent>
              )}
            </Card>
          </Grid>
          {data && (
            <Grid item className={classes.buttonGrid}>
              <ColorButton
                variant="contained"
                className={classes.clearButton}
                color="primary"
                component="span"
                size="large"
                onClick={clearData}
                startIcon={<Clear fontSize="large" />}
              >
                Clear
              </ColorButton>
            </Grid>
          )}
        </Grid>
      </Container>
    </React.Fragment>
  );
};
