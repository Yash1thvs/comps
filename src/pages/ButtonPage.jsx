import Button from "../components/Button.jsx";

function ButtonPage() {
    return <div>
        <div>
            <Button success outline rounded className="mb-5">Hi THere</Button>
        </div>
        <div>
            <Button secondary>Hi THere</Button>
        </div>
    </div>;
}

export default ButtonPage;