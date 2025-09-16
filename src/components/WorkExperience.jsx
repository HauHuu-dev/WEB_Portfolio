import { cn } from "@/lib/utils"
import { ExperienceItem } from "./ExperienceItem"


export const WorkExpericence = ({experiences,className}) => {
    return (
        <div className={cn("bg-background px-4", className)}>
        {experiences.map((experience) => (
            <ExperienceItem key={experience.id} experience={experience} />
        ))}
        </div>
    )
}