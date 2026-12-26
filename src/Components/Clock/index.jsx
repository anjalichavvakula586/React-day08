import React, {Component} from "react"
class Clock extends Component{
    constructor(props){
        super(props)
        this.state={date:new Date()}
        console.log("constructor called")

    }
    componentDidMount(){
        console.log("componentDidMount called")
        this.timerID=setInterval(this.tick, 1000)
    }
     componentWillUnMount() {
        console.log('componentWillUnMount called')
        clearInterval(this.timerID)
    }
   
    tick=()=>{
        this.setState({date:new Date()})
    }
    render(){
        const {date}=this.state
        console.log("Render called",date)
        return(
            <div>
                <h1>Clock</h1>
                <p>{date.toLocaleTimeString()}</p>
            </div>
        )
    }
}
    

export default Clock;