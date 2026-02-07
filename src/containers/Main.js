import React, { Component } from "react";
import { Route, Routes, BrowserRouter } from "react-router-dom";
import Home from "../pages/home/HomeComponent";
import Splash from "../pages/splash/Splash";
import Education from "../pages/education/EducationComponent";
import Experience from "../pages/experience/Experience";
import Opensource from "../pages/opensource/Opensource";
import Contact from "../pages/contact/ContactComponent";
import Projects from "../pages/projects/Projects";
import { settings } from "../portfolio.js";
import Error404 from "../pages/errors/error404/Error";
import ResumePage from "../pages/resume/Resume.js";

export default class Main extends Component {
  componentDidMount() {
    document.documentElement.style.setProperty(
      "--scrollbar-color",
      this.props.theme.imageHighlight
    );
  }
  componentDidUpdate(prevProps) {
    if (
      prevProps.theme &&
      this.props.theme &&
      prevProps.theme.imageHighlight !== this.props.theme.imageHighlight
    ) {
      document.documentElement.style.setProperty(
        "--scrollbar-color",
        this.props.theme.imageHighlight
      );
    }
  }
  render() {
    return (
      <BrowserRouter basename="/">
        <Routes>
          <Route
            path="/"
            element={
              settings.isSplash ? (
                <Splash theme={this.props.theme} />
              ) : (
                <Home theme={this.props.theme} />
              )
            }
          />
          <Route
            path="/home"
            element={<Home theme={this.props.theme} />}
          />
          <Route
            path="/experience"
            element={
              <Experience theme={this.props.theme} />
            }
          />
          <Route
            path="/education"
            element={
              <Education theme={this.props.theme} />
            }
          />
          <Route
            path="/opensource"
            element={
              <Opensource theme={this.props.theme} />
            }
          />
          <Route
            path="/contact"
            element={<Contact theme={this.props.theme} />}
          />

          {settings.isSplash && (
            <Route
              path="/splash"
              element={<Splash theme={this.props.theme} />}
            />
          )}

          <Route
            path="/projects"
            element={<Projects theme={this.props.theme} />}
          />
          <Route
            path="/resume"
            element={<ResumePage theme={this.props.theme} />}
          />
          <Route
            path="*"
            element={<Error404 theme={this.props.theme} />}
          />
        </Routes>
      </BrowserRouter>
    );
  }
}
