import Image from "next/image";
import { OrbitingCircles } from "@/components/ui/orbiting-circles";

// Your service icons
const services = [
    "/icons/slack.png",
    "/icons/jira.png",
    "/icons/aws.png",
    "/icons/teams.png",
    "/icons/gmail.png",
    "/icons/docs.png",
];
const services2 = [
    "/icons/excel.png",
    "/icons/powerbi.png",
    "/icons/oracle.png",
    "/icons/sap.png",
    "/icons/thingworx.png",
    "/icons/cloudtrail.png",
];
export default function BoxOne() {
    return (
        <div className="relative flex h-60 w-full flex-col items-center justify-center overflow-hidden">
            <OrbitingCircles iconSize={40} radius={150} reverse speed={0.9}>
                {services.map((src, idx) => (
                    <Image
                        key={idx}
                        src={src}
                        alt={`service-${idx}`}
                        width={40}
                        height={40}
                        className="object-contain"
                    />
                ))}
            </OrbitingCircles>

            {/* Outer Orbit */}
            <OrbitingCircles iconSize={40} radius={110} speed={0.5}>
                {services2.map((src, idx) => (
                <Image
                    key={idx}
                    src={src}
                    alt={`service-${idx}`}
                    width={40}
                    height={40}
                    className="object-contain"
                />
                ))}
            </OrbitingCircles>

            {/* Inner Orbit */}
            <OrbitingCircles iconSize={40} radius={70} reverse speed={1}>
                {services.map((src, idx) => (
                <Image
                    key={`inner-${idx}`}
                    src={src}
                    alt={`service-${idx}`}
                    width={40}
                    height={40}
                    className="object-contain"
                />
                ))}
            </OrbitingCircles>
        </div>
    );
}
