import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import PhotoAccent from "@/components/PhotoAccent";
import Services from "@/components/Services";
import About from "@/components/About";
import Footer from "@/components/Footer";

// 内容板块结构：Navbar / Hero / About / Services(占位) / Footer
// 照片占位用 picsum，替换 src 为 "/photos/filename.jpg" 并把 public/photos/ 下放真实素材

export default function Home() {
  return (
    <main>
      <Navbar />
      <Hero />
      <PhotoAccent placeholder="image-tang-01" height="md" />
      <About />
      <PhotoAccent placeholder="image-tang-02" height="sm" />
      <Services />
      <Footer />
    </main>
  );
}
