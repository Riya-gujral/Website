// import { ImageWithFallback } from "./figma/ImageWithFallback";
// import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";

// const portfolioImages = {
//   all: [
//     {
//       id: 1,
//       url: "/YN4.JPG",
//       category: "weddings",
//       title: "Wedding Photography",
//     },
//     {
//       id: 2,
//       url: "https://images.unsplash.com/photo-1654738344031-441757e8818d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsYW5kc2NhcGUlMjBuYXR1cmUlMjBwaG90b2dyYXBoeXxlbnwxfHx8fDE3NjEwNzY0NjN8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
//       category: "landscapes",
//       title: "Landscape Photography",
//     },
//     {
//       id: 3,
//       url: "https://images.unsplash.com/photo-1713783770546-87b61c241f53?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx1cmJhbiUyMGFyY2hpdGVjdHVyZSUyMHBob3RvZ3JhcGh5fGVufDF8fHx8MTc2MTEyOTE5MXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
//       category: "architecture",
//       title: "Architecture Photography",
//     },
//     {
//       id: 4,
//       url: "https://images.unsplash.com/photo-1758613654186-6ce234bf94ab?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmYXNoaW9uJTIwcGhvdG9ncmFwaHklMjBzdHVkaW98ZW58MXx8fHwxNzYxMDMwMTgzfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
//       category: "portraits",
//       title: "Fashion Photography",
//     },
//     {
//       id: 5,
//       url: "https://images.unsplash.com/photo-1661787726842-9f1e47734aca?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzdHJlZXQlMjBwaG90b2dyYXBoeSUyMGJsYWNrJTIwd2hpdGV8ZW58MXx8fHwxNzYxMDgwNTM2fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
//       category: "street",
//       title: "Street Photography",
//     },
//     {
//       id: 6,
//       url: "https://images.unsplash.com/photo-1594171549465-a28ba0220a1b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBwaG90b2dyYXBoeSUyMHBvcnRyYWl0fGVufDF8fHx8MTc2MTEyOTE5MHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
//       category: "portraits",
//       title: "Portrait Photography",
//     },
//   ],
// };

// export function Portfolio() {
//   const getFilteredImages = (category: string) => {
//     if (category === "all") return portfolioImages.all;
//     return portfolioImages.all.filter((img) => img.category === category);
//   };

//   const ImageGrid = ({ images }: { images: typeof portfolioImages.all }) => (
//     <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
//       {images.map((image) => (
//         <div
//           key={image.id}
//           className="group relative aspect-square overflow-hidden bg-gray-100 cursor-pointer"
//         >
//           <ImageWithFallback
//             src={image.url}
//             alt={image.title}
//             className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
//           />
//           <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
//             <p className="text-white tracking-wider">{image.title}</p>
//           </div>
//         </div>
//       ))}
//     </div>
//   );

//   return (
//     <section id="portfolio" className="py-20 px-4 bg-gray-50">
//       <div className="container mx-auto max-w-7xl">
//         <div className="text-center mb-12">
//           <h2 className="mb-4 tracking-wider">PORTFOLIO</h2>
//           <p className="max-w-2xl mx-auto opacity-70">
//             Explore a curated selection of my work across different photography styles and genres.
//           </p>
//         </div>

//         <Tabs defaultValue="all" className="w-full">
//           <TabsList className="w-full justify-center mb-12 flex-wrap h-auto">
//             <TabsTrigger value="all">All</TabsTrigger>
//             <TabsTrigger value="weddings">Weddings</TabsTrigger>
//             <TabsTrigger value="portraits">Pre-Wedding</TabsTrigger>
//             <TabsTrigger value="landscapes">Celebrity Shoots</TabsTrigger>
//             <TabsTrigger value="architecture">Bridal Shoot</TabsTrigger>
//             {/* <TabsTrigger value="street">Street</TabsTrigger> */}
//           </TabsList>

//           <TabsContent value="all">
//             <ImageGrid images={getFilteredImages("all")} />
//           </TabsContent>
//           <TabsContent value="weddings">
//             <ImageGrid images={getFilteredImages("weddings")} />
//           </TabsContent>
//           <TabsContent value="portraits">
//             <ImageGrid images={getFilteredImages("Pre-Wedding")} />
//           </TabsContent>
//           <TabsContent value="landscapes">
//             <ImageGrid images={getFilteredImages("Celebrity Shoot")} />
//           </TabsContent>
//           <TabsContent value="architecture">
//             <ImageGrid images={getFilteredImages("Bridal Shoots")} />
//           </TabsContent>
//           {/* <TabsContent value="street">
//             <ImageGrid images={getFilteredImages("street")} />
//           </TabsContent> */}
//         </Tabs>
//       </div>
//     </section>
//   );
// }






// import { ImageWithFallback } from "./figma/ImageWithFallback";
// import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";

// const portfolioImages = {
//   all: [
//     {
//       id: 1,
//       url: "/YN4.JPG",
//       category: "weddings",
//       title: "Wedding Photography",
//     },
//     {
//       id: 2,
//       url: "/IMG_5116.JPG",
//       category: "portraits",
//       title: "Pre-Wedding Shoot",
//     },
//     {
//       id: 3,
//       url: "/Standimg.jpg",
//       category: "celebrity",
//       title: "Celebrity Shoot",
//     },
//     {
//       id: 4,
//       url: "/YN3.JPG",
//       category: "bridal",
//       title: "Bridal Shoot",
//     },
//     {
//       id: 5,
//       url: "/wed.JPG",
//       category: "weddings",
//       title: "Wedding Shoot",
//     },
//   ],
// };

// export function Portfolio() {
//   const getFilteredImages = (category: string) => {
//     if (category === "all") return portfolioImages.all;
//     return portfolioImages.all.filter((img) => img.category === category);
//   };

//   const ImageGrid = ({ images }: { images: typeof portfolioImages.all }) => (
//     <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
//       {images.map((image) => (
//        <div
//   key={image.id}
//   className="group relative w-full h-[350px] overflow-hidden rounded-xl bg-gray-100"
// >
//   <ImageWithFallback
//     src={image.url}
//     alt={image.title}
//     className="w-full h-full object-cover object-center transition-transform duration-300 group-hover:scale-110"
//   />

//   <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
//     <p className="text-white tracking-wider">{image.title}</p>
//   </div>
// </div>

//       ))}
//     </div>
//   );

//   return (
//     <section id="portfolio" className="py-20 px-4 bg-gray-50">
//       <div className="container mx-auto max-w-7xl">

//         <div className="text-center mb-12">
//           <h2 className="mb-4 tracking-wider">PORTFOLIO</h2>
//           <p className="max-w-2xl mx-auto opacity-70">
//             Explore a curated selection of my work across different photography styles and genres.
//           </p>
//         </div>

//         <Tabs defaultValue="all" className="w-full">

//           <TabsList className="w-full justify-center mb-12 flex-wrap h-auto">
//             <TabsTrigger value="all">All</TabsTrigger>
//             <TabsTrigger value="weddings">Weddings</TabsTrigger>
//             <TabsTrigger value="portraits">Pre-Wedding</TabsTrigger>
//             <TabsTrigger value="celebrity">Celebrity Shoots</TabsTrigger>
//             <TabsTrigger value="bridal">Bridal Shoot</TabsTrigger>
//           </TabsList>

//           <TabsContent value="all">
//             <ImageGrid images={getFilteredImages("all")} />
//           </TabsContent>

//           <TabsContent value="weddings">
//             <ImageGrid images={getFilteredImages("weddings")} />
//           </TabsContent>

//           <TabsContent value="portraits">
//             <ImageGrid images={getFilteredImages("portraits")} />
//           </TabsContent>

//           <TabsContent value="celebrity">
//             <ImageGrid images={getFilteredImages("celebrity")} />
//           </TabsContent>

//           <TabsContent value="bridal">
//             <ImageGrid images={getFilteredImages("bridal")} />
//           </TabsContent>

//         </Tabs>
//       </div>
//     </section>
//   );
// }








// import { ImageWithFallback } from "./figma/ImageWithFallback";
// import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";

// const portfolioImages = {
//   all: [
//     {
//       id: 1,
//       url: "/YN4.JPG",
//       category: "weddings",
//       title: "Wedding Shoot 1",
//     },
//     {
//       id: 2,
//       url: "/pre-wed2.jpg",
//       category: "portraits",
//       title: "Pre-Wedding Shoot",
//     },
//     {
//       id: 3,
//       url: "/Pranjal.JPG",
//       category: "celebrity",
//       title: "Celebrity Shoot",
//     },
//     {
//       id: 4,
//       url: "/photos/IMG_5115.JPG",
//       category: "bridal",
//       title: "Bridal Shoot",
//     },
//     {
//       id: 5,
//       url: "/photos/portfolio5.png",
//       category: "weddings",
//       title: "Wedding Shoot 2",
//     },
//   ],
// };

// export function Portfolio() {
//   const getFilteredImages = (category: string) => {
//     if (category === "all") return portfolioImages.all;
//     return portfolioImages.all.filter((img) => img.category === category);
//   };

//   const ImageGrid = ({ images }: { images: typeof portfolioImages.all }) => (
//     <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
//       {images.map((image) => (
//         <div
//           key={image.id}
//           className="group relative aspect-square overflow-hidden bg-black rounded-lg flex items-center justify-center"
//         >
//           <ImageWithFallback
//             src={image.url}
//             alt={image.title}
//             className="max-w-full max-h-full object-contain transition duration-300 group-hover:scale-105"
//           />

//           <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition flex items-center justify-center">
//             <p className="text-white tracking-wider">{image.title}</p>
//           </div>
//         </div>
//       ))}
//     </div>
//   );

//   return (
//     <section id="portfolio" className="py-20 px-4 bg-gray-50">
//       <div className="container mx-auto max-w-7xl">

//         <div className="text-center mb-12">
//           <h2 className="mb-4 tracking-wider">PORTFOLIO</h2>
//           <p className="max-w-2xl mx-auto opacity-70">
//             Explore a curated selection of my work across different photography styles and genres.
//           </p>
//         </div>

//         <Tabs defaultValue="all" className="w-full">
//           <TabsList className="w-full justify-center mb-12 flex-wrap h-auto">
//             <TabsTrigger value="all">All</TabsTrigger>
//             <TabsTrigger value="weddings">Weddings</TabsTrigger>
//             <TabsTrigger value="portraits">Pre-Wedding</TabsTrigger>
//             <TabsTrigger value="celebrity">Celebrity Shoots</TabsTrigger>
//             <TabsTrigger value="bridal">Bridal Shoot</TabsTrigger>
//           </TabsList>

//           <TabsContent value="all">
//             <ImageGrid images={getFilteredImages("all")} />
//           </TabsContent>
//           <TabsContent value="weddings">
//             <ImageGrid images={getFilteredImages("weddings")} />
//           </TabsContent>
//           <TabsContent value="portraits">
//             <ImageGrid images={getFilteredImages("portraits")} />
//           </TabsContent>
//           <TabsContent value="celebrity">
//             <ImageGrid images={getFilteredImages("celebrity")} />
//           </TabsContent>
//           <TabsContent value="bridal">
//             <ImageGrid images={getFilteredImages("bridal")} />
//           </TabsContent>
//         </Tabs>

//       </div>
//     </section>
//   );
// }








// import { ImageWithFallback } from "./figma/ImageWithFallback";
// import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";

// const portfolioImages = {
//   all: [
//     {
//       id: 1,
//       url: "/IMG_1054.JPG",
//       category: "weddings",
//       title: "Engagement",
//     },
//     {
//       id: 2,
//       url: "/pre-wed2.jpg",
//       category: "portraits",
//       title: "Pre-Wedding Shoot",
//     },
//     {
//       id: 3,

//        url: "/haldi.jpeg",
//       category: "weddings",
//       title: "Wedding Shoot ",
//       // url: "/Pranjal.JPG",
//       // category: "celebrity",
//       // title: "Celebrity Shoot",
//     },
//     {
//       id: 4,
//       url: "/radhika.JPG",
//       category: "bridal",
//       title: "Bridal Shoot",
//     },
//     {
//       id: 5,
//       url: "/couplee.JPG",
//       category: "weddings",
//       title: "Wedding Shoot ",
//     },

//     // ⭐⭐⭐ ADDED — Your New Bridal Image 1
   
   
   
//     {
//       id: 6,
//       url: "/bridal_stand.JPG", 
//       category: "bridal",
//       title: "Bridal Shoot – Closeup",
//     },

//     {
//       id: 7,
//       url: "/stair.JPG",
//       category: "weddings",
//       title: "Wedding Shoot ",
//     },

//   {
//       id: 8,
//       url: "/couple-stand.JPG", 
//       category: "weddings",
//       title: "Wedding Shoot",
//     },

//      {
//       id: 9,
//       url: "/pre-wed3.jpg",
//       category: "portraits",
//       title: "Pre-Wedding Shoot",
//     },

//       {
//       id: 10,
//       url: "/pre-wed5.jpg",
//       category: "portraits",
//       title: "Pre-Wedding Shoot",
//     },

//       {
//       id: 11,
//       url: "/pre-wed4.jpg",
//       category: "portraits",
//       title: "Pre-Wedding Shoot",
//     },

//      {
//       id: 12,
//        url: "/wed_k.jpeg", 
//       category: "weddings",
//       title: "Wedding Shoot"
//     },

//      {
//       id: 13,
//       url: "/radhika-bride.jpg", 
//       category: "bridal",
//       title: "Bridal Shoot",
//     },

//     {
//       id: 14,
//       url: "/SIKH-WED.jpeg", 
//       category: "weddings",
//       title: "Wedding Shoot",
//     },

//     {
//       id: 15,
//       url: "/SIKH-WED2.jpeg", 
//       category: "weddings",
//       title: "Wedding Shoot",
//     },


 
//   ],
// };

// export function Portfolio() {
//   const getFilteredImages = (category: string) => {
//     if (category === "all") return portfolioImages.all;
//     return portfolioImages.all.filter((img) => img.category === category);
//   };

//   const ImageGrid = ({ images }: { images: typeof portfolioImages.all }) => (
//     <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
//       {images.map((image) => (
//         <div
//           key={image.id}
//           className="group relative aspect-square overflow-hidden bg-black rounded-lg flex items-center justify-center"
//         >
//           <ImageWithFallback
//             src={image.url}
//             alt={image.title}
//             className="max-w-full max-h-full object-contain transition duration-300 group-hover:scale-105"
//           />

//           <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition flex items-center justify-center">
//             <p className="text-white tracking-wider">{image.title}</p>
//           </div>
//         </div>
//       ))}
//     </div>
//   );

//   return (
//     // <section id="portfolio" className="py-20 px-4 bg-gray-100">

//       <section id="portfolio" className="bg-[#f7f3ed] py-16 md:py-20 px-4">
      
//       <div className="container mx-auto max-w-7xl">

//         <div className="text-center mb-12">
//           <p className="mb-4 tracking-wider">PORTFOLIO</p>
//           <p className="max-w-2xl mx-auto opacity-90">
//             Explore a curated selection of my work across different photography styles and genres.
//           </p>
//         </div>

//         <Tabs defaultValue="all" className="w-full">
//           <TabsList className="w-full justify-center mb-12 flex-wrap h-auto">
//             <TabsTrigger value="all">All</TabsTrigger>
//             <TabsTrigger value="weddings">Weddings</TabsTrigger>
//             <TabsTrigger value="portraits">Pre-Wedding</TabsTrigger>
//             {/* <TabsTrigger value="celebrity">Celebrity Shoots</TabsTrigger> */}
//             <TabsTrigger value="bridal">Bridal Shoot</TabsTrigger>
//           </TabsList>

//           <TabsContent value="all">
//             <ImageGrid images={getFilteredImages("all")} />
//           </TabsContent>
//           <TabsContent value="weddings">
//             <ImageGrid images={getFilteredImages("weddings")} />
//           </TabsContent>
//           <TabsContent value="portraits">
//             <ImageGrid images={getFilteredImages("portraits")} />
//           </TabsContent>
//           {/* <TabsContent value="celebrity">
//             <ImageGrid images={getFilteredImages("celebrity")} />
//           </TabsContent> */}
//           <TabsContent value="bridal">
//             <ImageGrid images={getFilteredImages("bridal")} />
//           </TabsContent>
//         </Tabs>

//       </div>
//     </section>
//   );
// }






import { ImageWithFallback } from "./figma/ImageWithFallback";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";

const portfolioImages = {
  all: [
    {
      id: 1,
      url: "/pre-wed777.webp",
     category: "portraits",
      title: "Pre-Wedding Shoot",
    },
    {
      id: 2,
       url: "/wed_k.jpeg",
      category: "weddings",
      title: "Wedding Shoot",
    },
    {
      id: 3,
      url: "/couple-stand.JPG",
       category: "engagement",
      title: "Engagement",
     
    },
    {
      id: 4,
      url: "/new-pewed.webp",
      category: "portraits",
      title: "Pre-Wedding Shoot",
    },
    {
      id: 5,
      url: "/coupleee (1).webp",
      category: "weddings",
      title: "Wedding Shoot ",
    },

    // ⭐⭐⭐ ADDED — Your New Bridal Image 1

    {
      id: 6,
      url: "/Br.webp",
      category: "bridal",
      title: "Bridal Shoot ",
    },

    {
      id: 7,
      // url: "/stair.JPG",
      url: "/new-engagement.webp",
      category: "engagement",
      title: "Engagement",
    },

    {
      id: 8,
      url: "/y-prewed.webp",
      category: "portraits",
      title: "Pre-Wedding Shoot",
    },

    {
      id: 9,
      url: "/new-bride.jpeg",
      category: "bridal",
      title: "Bridal Shoot",
    },

    {
      id: 10,
      url: "/ybride1.webp",
     category: "bridal",
      title: "Bridal Shoot",
    },

    {
      id: 11,
      url: "/stand-bride.webp",
        category: "bridal",
      title: "Bridal Shoot",
    },

    {
      id: 12,
      url: "/IMAGE3.webp",
      category: "weddings",
      title: "Wedding Shoot",
    },

    {
      id: 13,
      url: "/radhika-bride.jpg",
      category: "bridal",
      title: "Bridal Shoot",
    },

    {
      id: 14,
       url: "/SIKH-WED.webp",
      category: "weddings",
      title: "Wedding Shoot",
    },

    {
      id: 15,
      url: "/Standimg.webp",
      category: "weddings",
     title: "Wedding Shoot",
    },
     {
      id: 16,
       url: "/radhika.webp",
      category: "bridal",
      title: "Bridal Shoot",
    },

    {
      id: 17,
       url: "/bridal_stand.webp",
       category: "bridal",
      title: "Bridal Shoot",
    },
    {
      id: 18,
       url: "/ybride1.webp",
      category: "bridal",
      title: "Bridal Shoot",
    },
    {
      id: 19,
       url: "/black-white-img.webp",
       category: "bridal",
      title: "Bridal Shoot",
    },
    {
      id: 20,
       url: "/wed.webp",
      category: "weddings",
      title: "Wedding Shoot",

    },
     {
      id: 21,
       url: "/couplee.webp",
      category: "weddings",
      title: "Wedding Shoot",
    },

    {
      id:22,
      url:"/IMG_1054.webp",
      category: "engagement",
      title:"Engagement Shoot",
        
    },
{
      id:23,
      url:"/stair.webp",
      category: "engagement",
      title:"Engagement Shoot",
        
    },
    {
      id:24,
      url:"/poster.webp",
      category: "engagement",
      title:"Engagement Shoot",
        
    },
     {
      id:25,
      url:"/new-engagement1.webp",
      category: "engagement",
      title:"Engagement Shoot",
        
    },
     {
      id:26,
      url:"/engagement.webp",
      category: "engagement",
      title:"Engagement Shoot",
        
    },
     {
      id: 27,
    url: "/eng111.webp",
       category: "engagement",
      title:"Engagement Shoot",
     },
{
      id: 28,
      url: "/pre-wed2.webp",
      category: "portraits",
      title: "Pre-Wedding Shoot",
    },
{
      id: 29,
      url: "/pre-wed5.webp",
      category: "portraits",
      title: "Pre-Wedding Shoot",
    },
    {
      id: 30,
      url: "/pre-wed111.webp",
      category: "portraits",
      title: "Pre-Wedding Shoot",
    },
    //   {
    //   id: 31,
    //   url: "/pre-wed777.webp",
    //   category: "portraits",
    //   title: "Pre-Wedding Shoot",
    // },
      {
      id: 32,
      url: "/pre-wed666.webp",
      category: "portraits",
      title: "Pre-Wedding Shoot",
    },
      {
      id: 33,
      url: "/pre-wed222.webp",
      category: "portraits",
      title: "Pre-Wedding Shoot",
    },
      {
      id: 30,
      url: "/pre-wed333.webp",
      category: "portraits",
      title: "Pre-Wedding Shoot",
    },
      {
      id: 30,
      url: "/pre-wed 555.webp",
      category: "portraits",
      title: "Pre-Wedding Shoot",
    },
       
     {
        id: 30,
        url: "/pre-wed444.webp",
    category: "portraits",
      title: "Pre-Wedding Shoot",
 },
  {
      id: 31,
      url: "/y-bride.webp",
      category: "bridal",
      title: "Bridal Shoot ",
    },

  ],
};

export function Portfolio() {
  // const getFilteredImages = (category: string) => {
  //   if (category === "all") return portfolioImages.all;
  //   return portfolioImages.all.filter((img) => img.category === category);
  // };

  const getFilteredImages = (category: string) => {
  if (category === "all") return portfolioImages.all.slice(0, 12);

  return portfolioImages.all.filter((img) => img.category === category);
};

  const ImageGrid = ({
    images,
  }: {
    images: typeof portfolioImages.all;
  }) => (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {images.map((image) => (
        <div
          key={image.id}
          className="group relative aspect-square overflow-hidden bg-black rounded-lg flex items-center justify-center"
        >
          <ImageWithFallback
            src={image.url}
            alt={image.title}
            loading="lazy"
            decoding="async"
            className="max-w-full max-h-full object-contain transition duration-300 group-hover:scale-105"
          />

          <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition flex items-center justify-center">
            <p className="text-white tracking-wider">{image.title}</p>
          </div>
        </div>
      ))}
    </div>
  );

  return (
    // <section id="portfolio" className="py-20 px-4 bg-gray-100">

    <section id="portfolio" className="bg-[#f7f3ed] py-16 md:py-20 px-4">
      <div className="container mx-auto max-w-7xl">

        <div className="text-center mb-12">
          <p className="mb-4 tracking-wider">PORTFOLIO</p>
          <p className="max-w-2xl mx-auto opacity-90">
            Explore a curated selection of my work across different photography styles and genres.
          </p>
        </div>

        <Tabs defaultValue="all" className="w-full">
          <TabsList className="w-full justify-center mb-12 flex-wrap h-auto">
            <TabsTrigger value="all">All</TabsTrigger>
            <TabsTrigger value="weddings">Weddings</TabsTrigger>
            <TabsTrigger value="portraits">Pre-Wedding</TabsTrigger>
            <TabsTrigger value="engagement">Engagement Shoots</TabsTrigger>
            <TabsTrigger value="bridal">Bridal Shoot</TabsTrigger>
          </TabsList>

          <TabsContent value="all">
            <ImageGrid images={getFilteredImages("all")} />
          </TabsContent>

          <TabsContent value="weddings">
            <ImageGrid images={getFilteredImages("weddings")} />
          </TabsContent>

          <TabsContent value="portraits">
            <ImageGrid images={getFilteredImages("portraits")} />
          </TabsContent>

          <TabsContent value="engagement">
            <ImageGrid images={getFilteredImages("engagement")} />
          </TabsContent>

          <TabsContent value="bridal">
            <ImageGrid images={getFilteredImages("bridal")} />
          </TabsContent>
        </Tabs>

      </div>
    </section>
  );
}