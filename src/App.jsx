import React, {Component} from "react";
import Clock from "./Components/Clock";
class App extends Component{
  state={showClock:false}


  onToggleClock=()=>{
    this.setState(prevState =>{
      const {showClock}=prevState
      return{
        showClock: !showClock,
      }
    })


  }
  render(){
    const {showClock}=this.state
    return(
      <div>
        <button onClick={this.onToggleClock}>
          {showClock ? "Hide Clock" : "Show Clock"}
        </button>
        {/* it renders clock component only when showcomponent=true  */}
        {showClock && <Clock />}
      </div>
    )
  }
}
export default App;