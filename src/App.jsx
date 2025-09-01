import Accordion from "./components/Accordion.jsx";

function App() {
    const items = [
        {
            id: '1',
            label: "Can i use react on a project?",
            content: "You can use react on a project"
        },
        {
            id: '2',
            label: "Can i use Javascript on a project?",
            content: "You can use Javascript on a project"
        },
        {
            id: '3',
            label: "Can i use CSS on a project?",
            content: "You can use CSS on a project"
        },
    ]

    return <Accordion items={items} />
}

export default App;