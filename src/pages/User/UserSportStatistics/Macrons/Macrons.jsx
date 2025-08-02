import React, { use, useState } from "react";
import './Macrons.css'
import SectionTitle from "../../../../Component/sectionTitle/SectionTitle";
import userEvent from "@testing-library/user-event";
import { users } from "../../../../Component/Assets/assets";
const Macrons=({id})=>{
    const user=users.find(user=>user.id===id)
    const [macrons,setMacrons]=useState(user.macrons)
  return(
    <div className="macrons">
        <div className="section-content">
            <SectionTitle h1={'macrons quantity'}/>
            <div className="table-wrapper">
                <table className="table">
                  <thead>
                  {macrons.map(macron=>(
                        <th>{macron.name}</th>
                    ))}
                  </thead>
                  <tbody>
                    {macrons.map(macron=>(
                            <td>{macron.quantity}g</td>
                    ))}
                  </tbody>
                </table>
            </div>
        </div>
    </div>
  )
}
export default Macrons