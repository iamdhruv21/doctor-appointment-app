// import { Link } from 'react-router-dom';
// import { Card, CardContent } from "@/components/ui/card";
// import { specialityData } from '../assets/assets';
//
// const SpecialityMenu = () => {
//     return (
//         <div id="speciality" className="flex flex-col items-center gap-4 py-16 text-foreground mx-auto max-w-7xl px-4 sm:px-6">
//             <h1 className="text-3xl font-medium">Find by Speciality</h1>
//             <p className="sm:w-1/3 text-center text-sm text-muted-foreground">
//                 Simply browse through our extensive list of trusted doctors, schedule your appointment hassle-free.
//             </p>
//             <div className="flex gap-4 pt-5 w-full overflow-x-auto sm:justify-center">
//                 {specialityData.map((item, index) => (
//                     <Card
//                         key={index}
//                         asChild
//                         className="flex-shrink-0 w-24 sm:w-32 border border-border rounded-lg text-center cursor-pointer hover:shadow-md hover:-translate-y-2 transition-all duration-300"
//                     >
//                         <Link to={`/doctors/${item.speciality}`} onClick={() => window.scrollTo(0, 0)}>
//                             <CardContent className="p-4 flex flex-col items-center gap-2">
//                                 <img className="w-16 sm:w-20 h-16 sm:h-20 object-contain" src={item.image} alt={item.speciality} />
//                                 <p className="text-xs sm:text-sm text-foreground">{item.speciality}</p>
//                             </CardContent>
//                         </Link>
//                     </Card>
//                 ))}
//             </div>
//         </div>
//     );
// };
//
// export default SpecialityMenu;