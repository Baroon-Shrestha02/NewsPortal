import React from "react";
import NewsSection from "./Shared/Newssection";

export default function CategoryWise() {
  return (
    <>
      <section className="py-12">
        <NewsSection
          sectionTitle="खेलकुद"
          moreHref="/khelkud"
          viewMoreHref="/khelkud"
          articles={[
            {
              title:
                "महिला राष्ट्रिय कबड्डी प्रतियोगिता : नेपाल प्रहरी र सशस्त्र प्रहरी आमनेसामने",
              imageSrc: "/images/kabaddi.jpg",
              href: "/khelkud/kabaddi-1",
            },
            {
              title: "राष्ट्रिय आर्चरीमा नेपाल पुलिस क्लब च्याम्पियन",
              imageSrc: "/images/archery.jpg",
              href: "/khelkud/archery",
            },
            {
              title: "टोटनहम र लीइसबिच १-१ गोलको बराबरी",
              imageSrc: "/images/tottenham.jpg",
              href: "/khelkud/tottenham",
            },
            {
              title: "महिला राष्ट्रिय कबड्डीको फाइनलमा नेपाल प्रहरी",
              imageSrc: "/images/kabaddi-2.jpg",
              href: "/khelkud/kabaddi-2",
            },
            {
              title: "अन्तर्राष्ट्रिय प्याराग्लाइडिङ प्रिमियर लिगको विजेता अमन",
              imageSrc: "/images/paragliding.jpg",
              href: "/khelkud/paragliding",
            },
          ]}
        />
      </section>
    </>
  );
}
