import Image from "next/image";


export default function Home() {
  return (
    <div className="container my-5 size-80 bg-red-300 relative object-cover">
      <Image className="mx-auto object-contain" fill ={true}  src="https://images.pexels.com/photos/31256342/pexels-photo-31256342.jpeg?cs=srgb&dl=pexels-optical-chemist-340351297-31256342.jpg&fm=jpg" alt="Sunflower" />
    </div>
  );
}
