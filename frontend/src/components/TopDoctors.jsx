// import { useContext } from 'react';
// import { useNavigate } from 'react-router-dom';
// import { AppContext } from '../context/AppContext';
// import { Card, CardContent, CardHeader } from "@/components/ui/card";
// import { Button } from "@/components/ui/button";
// import { Circle } from 'lucide-react';
//
// const TopDoctors = () => {
//     const navigate = useNavigate();
//     const { doctors } = useContext(AppContext);
//
//     return (
//         <div className="flex flex-col items-center gap-4 my-16 text-foreground mx-auto max-w-7xl px-4 sm:px-6">
//             <h1 className="text-3xl font-medium">Top Doctors to Book</h1>
//             <p className="sm:w-1/3 text-center text-sm text-muted-foreground">
//                 Simply browse through our extensive list of trusted doctors.
//             </p>
//             <div className="w-full grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 pt-5">
//                 {doctors.slice(0, 10).map((item, index) => (
//                     <Card
//                         key={index}
//                         onClick={() => { navigate(`/appointment/${item._id}`); window.scrollTo(0, 0); }}
//                         className="border border-border rounded-lg overflow-hidden cursor-pointer hover:shadow-lg hover:-translate-y-2 transition-all duration-300"
//                     >
//                         <CardHeader className="p-0">
//                             <img className="w-full h-48 object-cover bg-muted" src={item.image} alt={item.name} />
//                         </CardHeader>
//                         <CardContent className="p-4">
//                             <div className="flex items-center gap-2 text-sm">
//                                 <Circle
//                                     className={`w-2 h-2 ${item.available ? 'text-green-500 fill-green-500' : 'text-gray-500 fill-gray-500'}`}
//                                 />
//                                 <span className={item.available ? 'text-green-500' : 'text-gray-500'}>
//                   {item.available ? 'Available' : 'Not Available'}
//                 </span>
//                             </div>
//                             <h3 className="text-lg font-medium text-foreground">{item.name}</h3>
//                             <p className="text-sm text-muted-foreground">{item.speciality}</p>
//                         </CardContent>
//                     </Card>
//                 ))}
//             </div>
//             <Button
//                 onClick={() => { navigate('/doctors'); window.scrollTo(0, 0); }}
//                 variant="outline"
//                 className="mt-10 px-12 py-3 rounded-full text-foreground hover:bg-accent hover:text-accent-foreground"
//             >
//                 More
//             </Button>
//         </div>
//     );
// };
//
// export default TopDoctors;