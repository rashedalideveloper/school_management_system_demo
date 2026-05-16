import React, { useState } from 'react'
import { adminSidebar } from "./utility/Sidebar";
import Sidebar from './components/Sidebar';

const App = () => {
    const [menu, setMenu] = useState([]);
    const [title, setTitle] = useState("");
    console.log(adminSidebar, "side bar")
    return <>
        <div className="container">
            <Sidebar menu={adminSidebar} title="School Management System" />
        </div>
    </>
}

export default App