/** @type {import('tailwindcss').Config} */
export default {
 content:[
   "./index.html",
   "./src/**/*.{js,ts,jsx,tsx}",
 ],
 theme:{
   extend:{
      colors:{
         romanticRed:"#ff4d6d",
         cinematicBlue:"#4f7cff",
         softGreen:"#00c896",
         dreamyPink:"#ff9ae6"
      },

      backgroundImage:{
        hero:
        "linear-gradient(135deg,#ff4d6d,#4f7cff,#00c896,#ff9ae6)"
      }
   }
 },
 plugins:[]
}