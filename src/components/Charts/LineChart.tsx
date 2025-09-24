// import React, { Component } from "react";
// // import "../../../css/LineChart.css";
// import Chart from "react-google-charts";
// // Ref : https://developers.google.com/chart/interactive/docs/gallery/histogram

// const options = {
//   title: "Company Sales",
//   legend: { position: "right", textStyle: { color: "white", fontSize: 16 } },
//   backgroundColor: "#292828",
//   curveType: "function",
//   vAxis: {
//     title: "Unit ",
//     titleTextStyle: {
//       color: "white",
//     },

//     textStyle: {
//       color: "white",
//     },
//     minValue: 0,
//   },
//   titleTextStyle: {
//     color: "white",
//   },
//   hAxis: {
//     title: "Time in sec ",
//     titleTextStyle: {
//       color: "white",
//     },

//     textStyle: {
//       color: "white",
//     },
//     minValue: 0,
//     //format: "hh:mm:ss",

//     gridlines: { color: "white", count: 30, ticks: 30 },
//   },
//   // curveType: "function",
//   // 'legend.textStyle.color': 'white',

//   // explorer: {
//   //     axis: 'horizontal'
//   // },
//   // vAxis: {
//   //     title: "Unit ",
//   //     titleTextStyle: {
//   //         // color: "white"
//   //     },

//   //     textStyle: {
//   //         // color: "white"
//   //     },
//   //     minValue: 0,
//   // },
//   // crosshair: { trigger: 'both' },

//   chartArea: { left: 100, top: 50, width: "80%", height: "65%" },
// };

// class LineChart extends Component {
//   constructor(props) {
//     super(props);
//     this.state = {
//       data: [["Time", "AOS", "ASA"]],
//       display_data: [],
//     };
//   }
//   componentDidMount() {
//     this.interval = setInterval(() => {
//       const min = 25;
//       const max = 250;
//       let new_data = [];
//       let random = 0;
//       const present_data = this.state.data;
//       const first_n_data = [];

//       if (present_data.length < 60) {
//         for (let j = 0; j < 60; j++) {
//           new_data = [];
//           for (let i = 1, length = this.state.data[0].length; i < length; i++) {
//             random = Math.round(Math.random() * (+max - +min) + +min);
//             new_data.push(random);
//           }

//           first_n_data.push([new Date().toLocaleTimeString(), ...new_data]);
//         }

//         new_data = first_n_data;
//         new_data = [...present_data, ...new_data];
//       } else {
//         for (let i = 1, length = this.state.data[0].length; i < length; i++) {
//           random = Math.round(Math.random() * (+max - +min) + +min);
//           new_data.push(random);
//         }
//         new_data = [new Date().toLocaleTimeString(), ...new_data];
//         new_data = [...present_data, new_data];
//       }

//       const new_display_data = [new_data[0], ...new_data.slice(-60)];

//       this.setState({ data: new_data, display_data: new_display_data });
//     }, 1000);
//   }
//   componentWillUnmount() {
//     clearInterval(this.interval);
//   }

//   render() {
//     return (
//       <div className="thirteen">
//         <Chart
//           chartType="AreaChart"
//           width="100%"
//           height="100%"
//           data={this.state.display_data}
//           options={options}
//         />
//       </div>
//     );
//   }
// }

// export default LineChart;
