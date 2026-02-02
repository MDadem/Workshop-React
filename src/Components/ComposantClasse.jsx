import React, { Component } from "react";
class ComposantClass extends Component {
  state = { chaine: "text a afficher" };
  render() {
    return (
      <>
        <h1>Hello from ComposantClass</h1>
        <h2>Contenu state: {this.state.chaine}</h2>
      </>
    );
  }
}

export default ComposantClass;
