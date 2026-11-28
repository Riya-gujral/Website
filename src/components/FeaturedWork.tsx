// import { ImageWithFallback } from "./figma/ImageWithFallback";
// import {
//   Carousel,
//   CarouselContent,
//   CarouselItem,
//   CarouselNext,
//   CarouselPrevious,
// } from "./ui/carousel";
// import Autoplay from "embla-carousel-autoplay";
// import { useRef } from "react";

// const featuredWorks = [
//   {
//     id: 1,
//     image: "/wed.JPG",

//     // title: "Summer Garden Wedding",
//     category: "Wedding Photography",
//     description: "A celebration of love — captured through our lens.",
//   },
//   {
//     id: 2,    
//      image: "/IMG_5116.JPG",
    
//     // title: "Romantic Couple Portrait",
//     category: "Portrait Photography",
//     description: "Capturing elegance and emotion through the art of natural portraiture",
//   },
//   {
//     id: 3,
//     image: "/Standimg.jpg",
//     title: "Corporate Event Coverage",
//     category: "Event Photography",
//     description: "Dynamic and engaging coverage of professional gatherings",
//   },
  
//   {
//     id: 4,
//     image: "https://images.unsplash.com/photo-1758613654186-6ce234bf94ab?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmYXNoaW9uJTIwcGhvdG9ncmFwaHklMjBzdHVkaW98ZW58MXx8fHwxNzYxMDMwMTgzfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
//     title: "Fashion Editorial",
//     category: "Fashion Photography",
//     description: "Bold and creative studio photography for fashion brands",
//   },
// ];

// export function FeaturedWork() {
//   const plugin = useRef(
//     Autoplay({ delay: 4000, stopOnInteraction: true })
//   );

//   return (
//     <section className="py-20 px-4 bg-gray-900 text-white">
//       <div className="container mx-auto max-w-7xl">
//         <div className="text-center mb-12">
//           {/* <h2>ROHIT CHAWLA PHOTOGRAPHY </h2> */}
//           {/* <h2>BEST CINEMATOGRAPGER</h2> */}
//           <h2 className="mb-4 tracking-wider">FEATURED WORK</h2>
//           <p className="max-w-2xl mx-auto opacity-70">
//             A showcase of recent projects that highlight my passion and expertise in photography.
//           </p>
//         </div>

//         <Carousel
//           opts={{
//             align: "start",
//             loop: true,
//           }}
//           plugins={[plugin.current]}
//           className="w-full"
//         >
//           <CarouselContent>
//             {featuredWorks.map((work) => (
//               <CarouselItem key={work.id}>
//                 <div className="relative h-[500px] md:h-[600px]">

                  
//                   <ImageWithFallback
//                     src={work.image}
//                     alt={work.title}
//                     className="w-full h-full object-cover"
//                   />
//                   <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent flex items-end">
//                     <div className="p-8 md:p-12 max-w-3xl">
//                       <p className="opacity-70 mb-2 tracking-wider">{work.category}</p>
//                       <h3 className="mb-3">{work.title}</h3>
//                       <p className="opacity-80">{work.description}</p>
//                     </div>
//                   </div>
//                 </div>
//               </CarouselItem>
//             ))}
//           </CarouselContent>
//           <CarouselPrevious className="left-4 bg-white/90 hover:bg-white text-black border-none" />
//           <CarouselNext className="right-4 bg-white/90 hover:bg-white text-black border-none" />
//         </Carousel>
//       </div>
//     </section>
//   );
// }





import { ImageWithFallback } from "./figma/ImageWithFallback";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "./ui/carousel";
import Autoplay from "embla-carousel-autoplay";
import { useRef } from "react";

const featuredWorks = [

  
   {
    id: 1,
     image: "/haldi.jpeg", 
   text: "Where Laughter Meets Golden Hues",
subtitle: "MOMENTS OF JOY & TOGETHERNESS",
    
//     image: "/y-bride.webp",

//     text: "Wrapped in Grace, Written in Love",
// subtitle: "HER STORY, HER MOMENT",
//   position: "center 70%",

    
  },
  {
    id:2,
      image: "/y-bride.webp",

   text: "Wrapped in Grace, Written in Love",
 subtitle: "HER STORY, HER MOMENT",
//   position: "center 70%",
 
     
  },
   {
   id: 3,
   image: "/new-pewed.webp",
     text: "A Beautiful Pause Before Forever",
      subtitle: "LOVE IN EVERY FRAME",
        position: "center 70%",
  },


   {
    id: 4,
     image: "/new-bride.jpeg", 
  text: "A Chapter Called Us",
subtitle: "THE BEGINNING OF SOMETHING BEAUTIFUL",
   
  },
  {
    id: 5,
    image: "/IMG_1054.webp",
    text: "A Glimpse of Beauty, A Story of Soul",
subtitle: "CAPTURING THE ESSENCE OF YOU",
   
  },
  
  {
    id: 6,
    image: "/black-white-img.webp",
    text: "Beauty Beyond the Colours",
    subtitle: "A STORY IN MONOCHROME",
  
   },
  {
   id: 7,
    image: "/coupleee (1).webp", 
    text: "A Beautiful Legacy of Love, Culture & Togetherness",
subtitle: "CELEBRATING THE HEART OF TRADITION",
    //  category: "Elegant Wedding Photography",
    //   description: "Capturing timeless moments with grace, style, and creativity.",
  },

  {
   id: 8,
     image: "/ybride1.webp", 
     text: "Before the Vows, A Thousand Beautiful Memories",
subtitle: "CAPTURING THE MAGIC BEFORE FOREVER",
  
  },
  {
   id: 9,

    image: "/new-engagement1.webp", 
     text: "Some Stories Don't Need Colour",
subtitle: "JUST LIGHT, SHADOW & EMOTION",
//      image: "/new-bride.jpeg", 
//     text: "In Her Own Kind of Beautiful",
// subtitle: "THE BEAUTY OF HER BEGINNING",
  
  },
  {
   id: 10,
     image: "/stand-bride.webp", 
    text: "The Art of Her Elegance",
subtitle: "A BRIDAL PORTRAIT",
  
  },
   {
   id: 11,
     image: "/new-engagement.webp", 
     text: "Some Stories Don't Need Colour",
subtitle: "JUST LIGHT, SHADOW & EMOTION",
  
  }, 

];

export function FeaturedWork() {
  const plugin = useRef(
    Autoplay({ delay: 3000, stopOnInteraction: true })
  );

  return (
  //  <section className="py-20 px-4 bg-[#f7f3ed] text-black">
    <section id="featured work"
    className="pt-5 pb-20 px-4 bg-[#f7f3ed] text-black">
  <div className="container mx-auto max-w-3xl">

    <div className="text-center mb-12">
      {/* <h2 className="mb-4 tracking-wider">FEATURED WORK</h2> */}
      <p className="max-w-2xl mx-auto opacity-70">
        A showcase of recent projects that highlight my passion and expertise in photography.
      </p>
    </div>

    <Carousel
      opts={{ align: "start", loop: true }}
      plugins={[plugin.current]}
      className="w-full"
    >
      <CarouselContent>
        {featuredWorks.map((work) => (
          <CarouselItem key={work.id}>

            <div className="relative h-[420px] md:h-[520px] overflow-hidden rounded-xl">

              <ImageWithFallback
                src={work.image}
                // alt={work.category}
                className="w-full h-full object-cover object-center"

                 style={{ objectPosition: work.position || "center"}}
              />

              {/* <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent flex items-end"> */}
                {/* <div className="p-8 md:p-12 max-w-3xl"> */}
                  {/* <p className="opacity-70 mb-2 tracking-wider">{work.category}</p>
                  <p className="opacity-80">{work.description}</p> */}
                {/* </div> */}
              {/* </div> */}


            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent flex items-end">
  <div className="pl-24 pb-12 md:pl-20 md:pb-16 text-white">

    <p className="text-xs md:text-sm uppercase tracking-[5px] mb-3 opacity-90">
      {work.subtitle}
    </p>

    <h2
      className="text-4xl md:text-6xl lg:text-7xl font-normal italic leading-tight"
      style={{ fontFamily: "Cormorant Garamond, serif" }}
    >
      {work.text}
    </h2>

    <div className="w-12 h-[1px] bg-white/70 mt-4"></div>

  </div>
</div>
            </div>

          </CarouselItem>
        ))}
      </CarouselContent>

      <CarouselPrevious className="left-4 bg-white/90 hover:bg-white text-black border-none" />
      <CarouselNext className="right-4 bg-white/90 hover:bg-white text-black border-none" />

    </Carousel>

  </div>
</section>

     
  );
}



