import profile from "./assets/profile.jpg"
import user11 from "./assets/user11.jpg"
import user22 from "./assets/user22.jpg"
import user1 from "./assets/user1.jpg"
import user2 from "./assets/user2.jpg"
import user3 from "./assets/user3.jpg"
import user4 from "./assets/user4.jpg"
import user5 from "./assets/user5.jpg"
import user6 from "./assets/user6.jpg"

export default function ImageGallery() {
  
    const images = [user1, user2, user3, user4, user5, user6,profile, user11, user22,]

  return (
    <div className="min-h-screen bg-gray-100 py-10 px-4">
      <h1 className="text-3xl font-bold text-center mb-8">Responsive Image Gallery</h1>

      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {images.map((src, index) => (
          <div
            key={index}
            className="overflow-hidden rounded-lg shadow-lg hover:scale-105 transition"
          >
            <img
              src={src}
              alt={`Gallery ${index + 1}`}
              className="w-full h-auto object-cover"
            />
          </div>
        ))}
      </div>
    </div>
  );
}
