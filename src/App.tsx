import ClassComponent from "./components/ClassComponent.tsx";
import FunctionalComponent from "./components/FunctionalComponent.tsx";
import ArrowFunctionalComponent from "./components/ArrowFunctionalComponent.tsx";
import ProductComponent from "./components/ProductComponent.tsx";
import ArrowFunctionalComponentWithProps from "./components/ArrowFunctionalComponentWithProps.tsx";
import Card from "./components/Card.tsx";
import Header from "./components/Header.tsx";
import Footer from "@/components/Footer.tsx";
import Layout from "@/components/Layout.tsx";
import LayoutWithTitle from "@/components/LayoutWithTitle.tsx";
import UserList from "./components/UserList.tsx";
import CounterWithoutState from "@/components/CounterWithoutState.tsx";
import FunctionalComponentWithState from "@/components/FunctionalComponentWithState.tsx";

function App() {
    return (
        <LayoutWithTitle pageTitle="Home Page">
            {/*Χρήση του ClassComponent.tsx που δημιούργησα*/}
            <ClassComponent />

            {/*Χρηση του FunctionalComponent που δημιούργησα*/}
            <FunctionalComponent />

            {/*Χρηση του Arrow Functional Component που δημιούργησα*/}
            <ArrowFunctionalComponent />

            {/*Χρηση του ProductComponent που δημιούργησα*/}
            {/*<ProductComponent name="Laptop" price={1200} />*/}
            {/*<ProductComponent name="Monitor" price={300} />*/}
            {/*<ProductComponent name="Keyboard" price={80} />*/}

            {/*Χρήση του ArrowFunctionalComponentWithProps που δημιούργησα*/}
            <ArrowFunctionalComponentWithProps
                title="I am an Arrow Functional Component with Props"
            />

            <Card
                title="I am a functional Card Component with Props"
                description="loremloremlorem!"
            >
                <p>I am a Class Composition</p>
            </Card>
            <UserList/>
            <CounterWithoutState/>
            <FunctionalComponentWithState/>
        </LayoutWithTitle>
    )
}

export default App