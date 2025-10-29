import React, { Component } from "react";
import { BrowserRouter, Route, Routes, useParams } from 'react-router-dom';
import HomeSeriesPersonajes from './component/HomeSeriesPersonajes';
import CreateSeriesPersonajes from './component/CreateSeriesPersonajes';
import UpdateSeriesPersonajes from "./component/UpdateSeriesPersonajes";
import GetSeries from "./component/GetSeries";




export default class Router extends Component {
  render() {
    return (
      <BrowserRouter>
        <Routes>
            <Route path="/" element={<HomeSeriesPersonajes />} />
            <Route path="/create" element={<CreateSeriesPersonajes />} />
            <Route path="/update/:idPersonaje/:idSerie" element={<UpdateSeriesPersonajes />} />
            <Route path="/GetSeries" element={<GetSeries />} />
        </Routes>
      </BrowserRouter>
    );
  }
}
