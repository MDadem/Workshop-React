
import React, { Component } from "react";

class CompoBouton extends Component {
    state = { value:0 } 
    handleClick = () => {
        value: this.setState({value: this.state.value + 1});
    }
    render() { 
        return (
            <button style={{color: "green", fontSize: "20px"}} onClick={this.handleClick}>Incrementer {this.state.value}</button>
        );
    }
}
 
export default CompoBouton;