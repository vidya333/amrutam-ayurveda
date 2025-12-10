import React from 'react'
import Header from '../components/Header'
import SearchBox from '../components/SearchBox'
import Tools from '../components/Tools'
import SummerCollection from '../components/SummerCollection'
import DownloadApp from '../components/DownloadApp'
import Footer from '../components/Footer'

function Shop() {
  return (
    <div className='bg-cream pt-5'>
      <Header/>
      <SearchBox/>
      <Tools/>
      <h2 className="section-title text-center mt-5">Summer Collection</h2>
      <SummerCollection/>
      <h2 className="section-title text-center mt-5">Summer Collection</h2>
      <SummerCollection/>
      <DownloadApp/>
      <Footer/>
    </div>
  )
}

export default Shop;
