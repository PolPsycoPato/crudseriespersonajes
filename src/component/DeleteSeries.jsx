import React, { Component } from "react";
import NavbarSeriesPersonajes from "./NavbarSeriesPersonajes";
import Global from "../Global";
import axios from "axios";

export default class DeleteJugador extends Component {
  url = Global.urlSeriesPersonajes;

  eliminarSerie = () => {
    let solicitud = "api/Series/" + this.props.idSerie;

    axios.delete(this.url + solicitud).then((respuesta) => {
      console.log(
        "La serie con id: " + this.props.idJugador + " ha sido eliminada"
      );
    });
  };

  componentDidMount = () => {
    this.eliminarSerie();
  };

  render() {
    return <NavbarSeriesPersonajes />;
  }
}
