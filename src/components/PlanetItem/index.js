// Write your code here
import {Component} from 'react'

class PlanetItem extends Component {
  render() {
    const {data} = this.props
    const {imageUrl, name, description} = data
    return (
      <div className="item">
        <img src={imageUrl} alt={`planet ${name}`} className="img" />
        <h1>{name}</h1>
        <p>{description}</p>
      </div>
    )
  }
}

export default PlanetItem
