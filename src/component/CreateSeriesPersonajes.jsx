import React, { Component } from "react";
import axios from "axios";
import Global from "../Global";
import NavbarSeriesPersonajes from "./NavbarSeriesPersonajes";

export default class CreateSeriesPersonajes extends Component {
  url = Global.urlSeriesPersonajes;
  cajaIdPersonaje = React.createRef();
  cajaNombre = React.createRef();
  cajaImagen = React.createRef();
  cajaIdSerie = React.createRef();

  createPersonajes = (e) => {
    e.preventDefault();

    let solicitud = "api/Personajes";

    let personajes = {
      idPersonaje: parseInt(this.cajaIdPersonaje.current.value),
      nombre: this.cajaNombre.current.value,
      imagen: this.cajaImagen.current.value,
      idSerie: parseInt(this.cajaIdSerie.current.value),
    };

    axios.post(this.url + solicitud, personajes).then((respuesta) => {
      console.log(respuesta.data);
      console.log("Personaje creado con exito");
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
              <label for="nombre" class="block text-gray-700 font-medium mb-1">
                Nombre:
              </label>
              <input
                type="text"
                id="nombre"
                name="nombre"
                placeholder="Jinx Powder"
                className="w-full border border-gray-300 rounded-md px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:outline-none"
                ref={this.cajaNombre}
              />
            </div>

            <div>
              <label for="imagen" class="block text-gray-700 font-medium mb-1">
                URL de Imagen
              </label>
              <input
                type="url"
                id="imagen"
                name="imagen"
                placeholder="https://www.google.com/url?sa=i&url=https%3A%2F%2Fwww.leagueoflegends.com%2Fes-es%2Fnews%2Fdev%2Fan-update-on-arcane%2F&psig=AOvVaw3bUpLyV1VDa74lo7oCCkRp&ust=1761816429798000&source=images&cd=vfe&opi=89978449&ved=0CBUQjRxqFwoTCOjd7eeLyZADFQAAAAAdAAAAABAE"
                className="w-full border border-gray-300 rounded-md px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:outline-none"
                ref={this.cajaImagen}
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
                onClick={this.createPersonajes}
                className="w-full bg-blue-700 text-white py-2 rounded-md hover:bg-cyan-500 transition duration-200"
              >
                GUARDAR PERSONAJE
              </button>
            </div>
          </form>
        </div>
        
      </>
    );
  }
}
