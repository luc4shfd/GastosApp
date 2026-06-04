import AppNavigator from '.src/navigator/AppNavigator';
import { NavigationContainer } from "@react-navigation/native";
import { useEffect } from "react";
import { initDatabase } from "./src/database/database";

export default function App(){
    useEffect(() =>{
        initDatabase();
    }, []);

    return (
    <NavigationContainer>
        <AppNavigator />
    </NavigationContainer>
)
}

