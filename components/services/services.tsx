import React from 'react'
import Navbar from '../Navbar'
import HeaderMain from '../HeaderMain'
import UrlScanner from '../services/servicesbtn'

const Services = () => {
  return (
    <div>
      <HeaderMain/>
      <Navbar/>
      <div>
        <UrlScanner/>
      </div>
      <div>This is the service page</div>
    </div>
  )
}

export default Services
