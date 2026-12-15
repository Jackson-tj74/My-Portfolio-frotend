import HomeCard from "../Components/HomeCard";
import { AboutMeCard } from "../Components/About";
import ProjectsSection from "../Components/ProjectsSection";
import ServicesSection from "../Components/ServicesSection";
import Contact from "../Components/Contact";


export function Home(){
    return(
        <>
            <HomeCard />
            <AboutMeCard />
            <ProjectsSection />
            <ServicesSection />
            <Contact />
        </>
    )
}
