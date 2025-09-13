'use client';
import {
  ScrollVelocityContainer,
  ScrollVelocityRow,
} from "@/components/ui/scroll-based-velocity";
import {motion} from 'framer-motion';
import Image from "next/image";

// "/icons/aws.png",
// "/icons/cloudtrail.png",
// "/icons/docs.png",
// "/icons/drive.png",
// "/icons/excel.png",
// "/icons/gmail.png",
// "/icons/jira.png",
// "/icons/notion.png",
// "/icons/oracle.png",
// "/icons/powerbi.png",
// "/icons/sap.png",
// "/icons/slack.png",
// "/icons/tableau.png",
// "/icons/teams.png",
// "/icons/thingworx.png",
// "/icons/zoom.png",
const IMAGES_ROW_A = [
  "/icons/aws.png",
  "/icons/tableau.png",
  "/icons/jira.png",
  "/icons/powerbi.png",
  "/icons/excel.png",
  "/icons/sap.png",
  "/icons/cloudtrail.png",
  "/icons/oracle.png"
];

const IMAGES_ROW_B = [
  "/icons/gmail.png",
  "/icons/drive.png",
  "/icons/teams.png",
  "/icons/zoom.png",
  "/icons/slack.png",
  "/icons/docs.png",
  "/icons/thingworx.png",
  "/icons/notion.png"
];

export function ScrollIcons() {
  return (
    <div className="relative flex w-full flex-col items-center justify-center overflow-hidden py-8">
      <ScrollVelocityContainer className="w-full">
        <ScrollVelocityRow baseVelocity={6} direction={1} className="py-4">
          {IMAGES_ROW_A.map((src, idx) => (
            <Image
              key={idx}
              src={`${src}`}
              alt="Unsplash sample"
              width={256}
              height={256}
              loading="lazy"
              decoding="async"
              className="mx-4 inline-block w-20 rounded-lg object-cover shadow-sm"
            />
          ))}
        </ScrollVelocityRow>
        <div>
            <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, ease: "easeOut" }}
                viewport={{ once: true }}
                className="text-center max-w-3xl mx-auto my-4 px-8"
                >
                {/* <h3 className="text-neutral-500 text-md tracking-wider">About</h3> */}
                <h2 className="text-3xl md:text-4xl font-bold mb-6">
                    Integrates with all your <span className="text-emerald-500">Apps</span>
                </h2>
                <p className="text-neutral-400 text-lg">
                    Whether Structured or Unstructured
                </p>
            </motion.div>
        </div>
        <ScrollVelocityRow baseVelocity={6} direction={-1} className="py-4">
          {IMAGES_ROW_B.map((src, idx) => (
            <Image
              key={idx}
              src={src}
              alt="Unsplash sample"
              width={256}
              height={256}
              loading="lazy"
              decoding="async"
              className="mx-4 inline-block w-20 rounded-lg object-cover shadow-sm"
            />
          ))}
        </ScrollVelocityRow>
      </ScrollVelocityContainer>

      <div className="pointer-events-none absolute inset-y-0 left-0 w-1/4 bg-gradient-to-r from-background"></div>
      <div className="pointer-events-none absolute inset-y-0 right-0 w-1/4 bg-gradient-to-l from-background"></div>
    </div>
  );
}
