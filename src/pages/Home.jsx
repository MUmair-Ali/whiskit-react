import { memo } from "react";
import HeroSection from "../components/UI/HeroSection"
import About from "./About"

const Home = memo(() => {

    return (
        <>
        <HeroSection />
        <About />
        </>
    )
})

export default Home;