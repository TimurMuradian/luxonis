import { useProduct } from "@/contexts/ProductContext";
import type { Section } from "@/types/index";

export function useScrollNavigation() {
    
    const { setActiveSection, setIsProgrammaticScroll } = useProduct();

    const scrollToSection = (id?: Section) => {
        setIsProgrammaticScroll(true);

        if (id) {
            setActiveSection(id);
            const element = document.getElementById(id);
            if (element) {
                element.scrollIntoView({
                    behavior: "smooth",
                    block: "start",
                });
            }
        } else {
            setActiveSection("");
            window.scrollTo({
                top: 0,
                behavior: "smooth",
            });
        }

        setTimeout(() => {
            setIsProgrammaticScroll(false);
        }, 800);
    };

    return { scrollToSection };
}