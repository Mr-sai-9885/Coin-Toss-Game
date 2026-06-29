import {Component} from 'react'
import './index.css'

class CoinToss extends Component {
  state = {toss: 0, heads: 0, tails: 0}

  toss = () => {
    const x = Math.floor(Math.random() * 2)
    if (x) {
      this.setState(prev => ({tails: prev.tails + 1, toss: x}))
    } else {
      this.setState(prev => ({heads: prev.heads + 1, toss: x}))
    }
  }

  render() {
    const {toss, heads, tails} = this.state
    const img = toss
      ? 'https://assets.ccbp.in/frontend/react-js/tails-img.png'
      : 'https://assets.ccbp.in/frontend/react-js/heads-img.png'
    return (
      <div className="container">
        <div className="inner">
          <h1 className="head">Coin Toss Game</h1>
          <p className="para">Heads (or) Tails</p>
          <img className="img" src={img} alt="toss result" />
          <button className="toss" type="button" onClick={this.toss}>
            Toss Coin
          </button>
          <div className="list">
            <p className="item">Total: {heads + tails}</p>
            <p className="item">Heads: {heads}</p>
            <p className="item">Tails: {tails}</p>
          </div>
        </div>
      </div>
    )
  }
}
export default CoinToss
