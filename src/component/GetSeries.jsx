import React, { Component } from "react";
import Global from "../Global";
import NavbarSeriesPersonajes from "./NavbarSeriesPersonajes";
import { NavLink } from "react-router-dom";
import axios from "axios";
import DeleteSeries from "./DeleteSeries";

export default class GetSeries extends Component {
  url = Global.urlSeriesPersonajes;
  state = { series: [], idSerie: -1, bandera: false };
  loadSeries = () => {
    var solicitud = "api/Series";
    axios.get(this.url + solicitud).then((respuesta) => {
      this.setState({ series: respuesta.data });
    });
  };

  componentDidMount = () => {
    this.loadSeries();
  };

  componentDidUpdate = () => {
    if (this.state.bandera == true) {
      this.loadSeries();
    }
  };
  render() {
    return (
      <>
        <NavbarSeriesPersonajes />

        <div class="relative overflow-x-auto shadow-md sm:rounded-lg">
          <table class="w-full text-sm text-left rtl:text-right text-gray-500 dark:text-gray-400">
            <thead class="text-xs text-gray-700 uppercase bg-gray-50 dark:bg-gray-700 dark:text-gray-400">
              <tr>
                <th scope="col" class="px-6 py-3">
                  idSerie{" "}
                </th>
                <th scope="col" class="px-6 py-3">
                  nombre
                </th>
                <th scope="col" class="px-6 py-3">
                  puntuacion
                </th>
                <th scope="col" class="px-6 py-3">
                  imagen
                </th>
                <th scope="col" class="px-6 py-3">
                  anyo
                </th>
                <th scope="col" class="px-6 py-3"></th>
              </tr>
            </thead>
            <tbody>
              {this.state.series.map((valor, index) => {
                return (
                  <>
                    <tr class="odd:bg-white odd:dark:bg-gray-900 even:bg-gray-50 even:dark:bg-gray-800 border-b dark:border-gray-700 border-gray-200">
                      <th
                        scope="row"
                        className="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white"
                      >
                        {valor.idSerie}
                      </th>
                      <td className="px-6 py-4">{valor.nombre}</td>
                      <td className="px-6 py-4">{valor.puntuacion}</td>
                      <td className="px-6 py-4">
                        <img src={valor.imagen} className="h-10 w-10" />
                      </td>
                      <td class="px-6 py-4">{valor.pais}</td>
                      <td class="px-6 py-4 ">
                        <br />
                        <button
                          className="inline-block bg-red-600 text-white py-2 px-4 rounded-md hover:bg-red-700 transition duration-200"
                          onClick={() => {
                            console.log(valor.idSerie);
                            this.setState({
                              idSerie: valor.idSerie,
                              bandera: true,
                            });
                          }}
                        >
                          DELETE
                        </button>
                      </td>
                    </tr>
                  </>
                );
              })}
            </tbody>
          </table>
        </div>

        {this.state.idSerie !== -1 && (
          <DeleteSeries idSerie={this.state.idSerie} />
        )}
      </>
    );
  }
}
