import React from "react";
import MessageComponent from "./components/MessageComponent";

function App() {
    return (
        <div
            style={{
                minHeight: "100vh",
                display: "flex",
                flexDirection: "column",
                justifyContent: "center",
                alignItems: "center",
                background: "#f8f9fa",
                fontFamily: "Montserrat, sans-serif"
            }}
            >
            <MessageComponent />
        </div>
    );
}

export default App;