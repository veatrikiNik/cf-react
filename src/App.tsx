import ClassComponent from "./components/ClassComponent.tsx";
import FunctionalComponent from "./components/FunctionalComponent.tsx";
import ArrowFunctionalComponent from "./components/ArrowFunctionalComponent.tsx";
import ProductComponent from "./components/ProductComponent.tsx";
import ArrowFunctionalComponentWithProps from "./components/ArrowFunctionalComponentWithProps.tsx";

function App() {


  return (
    <>
        {/*Χρήση του ClassComponent.tsx που δημιούργησα*/}
        <ClassComponent/>
       {/*  Χρηση του FunctionalComponent που δημιούργησα*/}
        <FunctionalComponent/>
    {/*   Χρηση του Arrow Functional Component που δημιούργησα */}
      <ArrowFunctionalComponent/>
    {/*    Χρηση του ProductComponent που δημιούργησα */}
        <ProductComponent name="Laptop" price={1200} />
        <ProductComponent name="Monitor" price={300} />
        <ProductComponent name="Keyboard" price={80} />
        <ArrowFunctionalComponentWithProps title="I am an Arrow Functional Component with Props"/>

    </>
  )
}

export default App
