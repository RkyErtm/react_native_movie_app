import {Stack} from "expo-router";
import "./global.css";
import {StatusBar} from "react-native";
import {useEffect} from "react";
import {client} from "@/services/appwrite";

export default function RootLayout() {
    useEffect(() => {
        client
            .ping()
            .then(() => console.log("Appwrite ping OK"))
            .catch((error) => console.error("Appwrite ping failed:", error));
    }, []);

    return (
        <>
            <StatusBar hidden={true}/>

            <Stack>
                <Stack.Screen
                    name="(tabs)"
                    options={{
                        headerShown: false,
                    }}
                />
                <Stack.Screen
                    name="movies/[id]"
                    options={{
                        headerShown: false,
                    }}
                />
            </Stack>
        </>
    );
}
