'use client'
import React from 'react'
import { LineChart, Line, CartesianGrid, YAxis, XAxis } from 'recharts';

interface Props {
    session: []
    user: []
}
const Chart = ({session: {user, datausage}}, {user: any}: Props) => {
  // console.log(session)

    const demoGraphicData = [
  {
    "name": "Page A",
    "uv": 4000,
    "pv": 2400,
    "amt": 2400
  },
  {
    "name": "Page B",
    "uv": 3000,
    "pv": 1398,
    "amt": 2210
  },
  {
    "name": "Page C",
    "uv": 2000,
    "pv": 9800,
    "amt": 2290
  },
  {
    "name": "Page D",
    "uv": 2780,
    "pv": 3908,
    "amt": 2000
  },
  {
    "name": "Page E",
    "uv": 1890,
    "pv": 4800,
    "amt": 2181
  },
  {
    "name": "Page F",
    "uv": 2390,
    "pv": 3800,
    "amt": 2500
  },
  {
    "name": "Page G",
    "uv": 3490,
    "pv": 4300,
    "amt": 2100
  }
]

  return (
    <div>
        <div>

        <LineChart width={500} height={300} data={user.series}>
    <XAxis dataKey="name"/>
    <YAxis/>
    <CartesianGrid stroke="#eee" strokeDasharray="5 5"/>
    <Line type="monotone" dataKey="data" stroke="#8884d8" />
    <Line type="monotone" dataKey="data" stroke="#82ca9d" />
  </LineChart>
        </div>
        <div>

        <LineChart width={500} height={300} data={datausage.series}>
    <XAxis dataKey="name"/>
    <YAxis/>
    <CartesianGrid stroke="#eee" strokeDasharray="5 5"/>
    <Line type="monotone" dataKey="data" stroke="#8884d8" />
    <Line type="monotone" dataKey="data" stroke="#82ca9d" />
  </LineChart>
        </div>
      

     <div>

        {/* <LineChart width={500} height={300} data={demoGraphicData}>
    <XAxis dataKey="name"/>
    <YAxis/>
    <CartesianGrid stroke="#eee" strokeDasharray="5 5"/>
    <Line type="monotone" dataKey="uv" stroke="#8884d8" />
    <Line type="monotone" dataKey="pv" stroke="#82ca9d" />
  </LineChart> */}
        </div>

    </div>
  )
}

export default Chart
