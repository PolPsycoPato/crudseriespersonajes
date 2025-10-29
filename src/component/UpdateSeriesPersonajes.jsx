import React, { Component } from "react";
import axios, { Axios } from "axios";
import Global from "../Global";

import NavbarSeriesPersonajes from "./NavbarSeriesPersonajes";

export default class UpdateSeriesPersonajes extends Component {
  url = Global.urlSeriesPersonajes;
  cajaIdPersonaje = React.createRef();
  cajaIdSerie = React.createRef();

  state = {
    personaje: [],
    idSerie: -1,
  };

  loadPersonaje = () => {
    let solicitud = "api/Personajes" + this.props.idPersonajes;

    axios.get(this.url + solicitud).then((respuesta) => {
      this.setState({
        personaje: respuesta.data,
      });
    });
  };

  componentDidMount = () => {
    this.loadPersonaje();
  };

  editarPersonaje = (e) => {
    e.preventDefault();

    
    let personajes = {
      idPersonaje: parseInt(this.cajaIdPersonaje.current.value),
      idSerie: parseInt(this.cajaIdSerie.current.value),
    };
    console.log(personajes);

    let solicitud =
      "api/Personajes/" +
      this.props.idPersonaje +
      "/" +
      this.state.personaje.idSerie;

    axios.put(this.url + solicitud, personajes).then((respuesta) => {
      console.log(respuesta.data + "editado");
    });
  };

  render() {
    return (
      <>
        <NavbarSeriesPersonajes />

        <div className="m-10 p-4">
          <form className="bg-white shadow-md rounded-lg p-6 w-full max-w-md space-y-4">
            <h2 className="text-2xl font-bold text-center text-gray-800 mb-4">
              Creación de Personaje
            </h2>

            <div>
              <label
                for="idPersonaje"
                className="block text-gray-700 font-medium mb-1"
              >
                ID Personaje:
              </label>
              <input
                type="number"
                id="idPersonaje"
                name="idPersonaje"
                placeholder="1111 requerido"
                className="w-full border border-gray-300 rounded-md px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:outline-none"
                ref={this.cajaIdPersonaje}
              />
            </div>

            <div>
              <label
                for="fechaNacimiento"
                className="block text-black-700 font-medium mb-1"
              >
                ID Serie:
              </label>
              <input
                type="number"
                id="idSerie"
                name="idSerie"
                placeholder="1-10 required"
                className="w-full border border-gray-300 rounded-md px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:outline-none"
                ref={this.cajaIdSerie}
              />
            </div>

            <div class="pt-4">
              <button
                onClick={this.editarPersonaje}
                className="w-full bg-blue-700 text-white py-2 rounded-md hover:bg-cyan-500 transition duration-200"
              >
               editarPersonaje
              </button>
            </div>
          </form>
        </div>
      </>
    );
  }
}
