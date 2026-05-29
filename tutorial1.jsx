import './test.css'

function MyButton() { 
    return(
        <button> I'am a button </button>
    );
}

export default function MyApp() {
    return(
        <div className="app">
            <h1>Welcome to my app</h1>
            <MyButton />
            <AboutPage />
            <img className="avatar" src="assets/hero.png" alt="Avatar" />

        </div>
    );
}

function AboutPage() {
    return(
        <div className="aboutPage">
            <h1>About</h1>
            <p>Hello there. <br/> How do you do?</p>
        </div>
    );
}