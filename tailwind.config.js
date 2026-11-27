/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{html,js}"],
  theme: {
    //ravesh aval
    padding:{
      22:'90px',
    },

    extend: {
          color:{
      gray:'#b2b2b2b2',
      red:{
        50:'rgba(0,255,0,.1)',
        75:'',
        100:'',  
      }
    },
    //ravesh dovom
    // spacing:{

    // },
    },
    fontFamily:{
      vazir:["vazir"]
    },
  },
  plugins: [],
}

