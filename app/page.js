import CategoryWise from "@/components/HomeComponents/CategoryWise";
import MainHighlights from "@/components/HomeComponents/Shared/MainHighlights";

export default function Home() {
  return (
    <div className="container mx-auto px-4 py-10">
      <MainHighlights
        tag="प्रत्यक्ष प्रशारण"
        title="प्रतिनिधि सभाको बैठक प्रतिनिधि सभाको बैठक"
        authorName="First News"
        publishedAt="मङ्गलबार, २९ वैशाख २०८३"
        imageSrc="/high.jpeg"
      />
      <hr />
      <MainHighlights
        tag="राजनीति"
        title="सरकारद्वारा नयाँ आर्थिक वर्षको बजेट सार्वजनिक"
        authorName="First News"
        publishedAt="बुधबार, ३० वैशाख २०८३"
        imageSrc="/high1.jpeg"
      />
      <hr />
      <MainHighlights
        tag="खेलकुद"
        title="नेपालले अन्तर्राष्ट्रिय क्रिकेट प्रतियोगितामा ऐतिहासिक जित हासिल गर्‍यो"
        authorName="First News"
        publishedAt="बिहिबार, ३१ वैशाख २०८३"
        imageSrc="/high2.jpeg"
      />
      <hr />
      <MainHighlights
        tag="प्रविधि"
        title="काठमाडौंमा स्टार्टअप सम्मेलन सम्पन्न, युवाको सहभागिता उल्लेखनीय"
        authorName="First News"
        publishedAt="शुक्रबार, १ जेठ २०८३"
        imageSrc="/high3.jpg"
      />
      <hr />
      <CategoryWise />
    </div>
  );
}
