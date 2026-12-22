import ClassComponent from "./components/ClassComponent.tsx";
import FunctionalComponent from "./components/FunctionalComponent.tsx";
import ArrowFunctionalComponent from "./components/ArrowFunctionalComponent.tsx";

function App() {


  return (
    <>
      {/*Χρήση του ClassComponent.tsx που δημιούργησα*/}
      <ClassComponent/>
      {/*  Χρηση του FunctionalComponent που δημιούργησα*/}
      <FunctionalComponent/>
    {/*   Χρηση του Arrow Functional Component που δημιούργησα */}
      <ArrowFunctionalComponent/>

    </>
  )
}

export default App
