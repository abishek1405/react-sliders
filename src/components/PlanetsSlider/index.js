// Write your code here
import {Component} from 'react'
import Slider from 'react-slick'
import PlanetItem from '../PlanetItem'

class PlanetsSlider extends Component {
  render() {
    const settings = {
      dots: true,
      slidesToShow: 1,
      slidesToScroll: 1,
    }

    const {planetsList} = this.props
    return (
      <div className="main">
        <h1 className="head">PLANETS</h1>
        <div data-testid="planets" className="slider-container">
          <Slider {...settings}>
            {planetsList.map(each => (
              <PlanetItem key={each.id} data={each} />
            ))}
          </Slider>
        </div>
      </div>
    )
  }
}

export default PlanetsSlider
