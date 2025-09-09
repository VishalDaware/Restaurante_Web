import React from 'react'
import "./App.css"


import  ReactDOM  from 'react-dom';
import Home from './Home';
import First from './First';
import Services from './Services';
import Contactme from './Contactme';
import Notfound from './Notfound';
import Header from './Header';
import Publish from './Publish';
import RestCard from './RestCard';
import Publish1 from './Publish1';
import Option from './Option';
import Menuitem from './Menuitem';
import Form from './Form';
import Team from './Team';
import Footer from './Footer';
import "./Style.css"
export default function App() {
  return (
    <div>
      <Header></Header>
<Publish w1="Enjoy Meal" w2="Delicious Meal" w3="Lorem ipsum dolor sit, amet consectetur adipisicing elit."
        w4="Voluptatem beatae a id amet facere sapiente assumenda,
         provident necessitatibus deleniti quibusdam" w5="BOOK A TABLE" ></Publish>
<RestCard d1="Master Chefs"
      d2="Diam elitr kasd sed at elitr sed ipsum justo dolor sed clita amet diam"
      d3="Quality Food"
      d4="Online Order"
      d5="24/7 Service">

      </RestCard>
      
<Publish1></Publish1>
<Option></Option>
<Menuitem></Menuitem>
<Form></Form>
<Team></Team>
<Footer></Footer>
    </div>
  )
}
