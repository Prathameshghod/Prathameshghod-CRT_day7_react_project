import StudentCard from "./components/StudentCard";
export default function App() {
  return (
    <div>
       <StudentCard name="Prathamesh Ghodmare" age={21} city="Nagpur" />
      <StudentCard name="Kartik Ghodmare" age={14} city="Nagpur" />
      <StudentCard name="Sheetal Ghodmare" age={42} city="Nagpur" />  

    </div>
  )
};