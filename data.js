// Elite Motors - Car Data
const carsData = [
  {
    id: 1,
    brand: "Ferrari",
    model: "SF90 Stradale",
    year: 2024,
    price: 625000,
    image: "https://images.unsplash.com/photo-1592198084033-aade902d1aae?w=800&q=80",
    images: [
      "https://images.unsplash.com/photo-1592198084033-aade902d1aae?w=800&q=80",
      "https://images.unsplash.com/photo-1583121274602-3e2820c69888?w=800&q=80"
    ],
    horsepower: 986,
    topSpeed: "211 mph",
    acceleration: "2.5s",
    fuel: "Hybrid",
    transmission: "8-Speed DCT",
    drivetrain: "AWD",
    featured: true,
    new: true,
    description: "The Ferrari SF90 Stradale represents the pinnacle of Ferrari's technological achievement, combining a twin-turbocharged V8 with three electric motors for unprecedented performance."
  },
  {
    id: 2,
    brand: "Lamborghini",
    model: "Revuelto",
    year: 2024,
    price: 608358,
    image: "https://images.unsplash.com/photo-1544636331-e26879cd4d9b?w=800&q=80",
    images: [
      "https://images.unsplash.com/photo-1544636331-e26879cd4d9b?w=800&q=80",
      "https://images.unsplash.com/photo-1511919884226-fd3cad34687c?w=800&q=80"
    ],
    horsepower: 1001,
    topSpeed: "217 mph",
    acceleration: "2.5s",
    fuel: "Hybrid",
    transmission: "8-Speed DCT",
    drivetrain: "AWD",
    featured: true,
    new: true,
    description: "The Lamborghini Revuelto is the first V12 hybrid supercar from Sant'Agata, featuring a naturally aspirated engine paired with three electric motors."
  },
  {
    id: 3,
    brand: "Rolls-Royce",
    model: "Phantom",
    year: 2024,
    price: 493000,
    image: "https://images.unsplash.com/photo-1563720360172-67b8f3dce741?w=800&q=80",
    images: [
      "https://images.unsplash.com/photo-1563720360172-67b8f3dce741?w=800&q=80"
    ],
    horsepower: 563,
    topSpeed: "155 mph",
    acceleration: "5.1s",
    fuel: "Petrol",
    transmission: "8-Speed Auto",
    drivetrain: "RWD",
    featured: true,
    new: false,
    description: "The Phantom is the pinnacle of luxury motoring, offering an unparalleled experience of refinement, craftsmanship, and presence."
  },
  {
    id: 4,
    brand: "Porsche",
    model: "911 GT3 RS",
    year: 2024,
    price: 223800,
    image: "https://images.unsplash.com/photo-1614162692292-7ac56d7f7f1e?w=800&q=80",
    images: [
      "https://images.unsplash.com/photo-1614162692292-7ac56d7f7f1e?w=800&q=80",
      "https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=800&q=80"
    ],
    horsepower: 518,
    topSpeed: "184 mph",
    acceleration: "3.0s",
    fuel: "Petrol",
    transmission: "7-Speed PDK",
    drivetrain: "RWD",
    featured: true,
    new: false,
    description: "The 911 GT3 RS is the most track-focused road-legal 911 ever built, featuring motorsport-derived aerodynamics and a high-revving naturally aspirated engine."
  },
  {
    id: 5,
    brand: "McLaren",
    model: "750S",
    year: 2024,
    price: 324000,
    image: "https://images.unsplash.com/photo-1621135802920-133df287f89c?w=800&q=80",
    images: [
      "https://images.unsplash.com/photo-1621135802920-133df287f89c?w=800&q=80"
    ],
    horsepower: 740,
    topSpeed: "206 mph",
    acceleration: "2.8s",
    fuel: "Petrol",
    transmission: "7-Speed SSG",
    drivetrain: "RWD",
    featured: true,
    new: true,
    description: "The McLaren 750S delivers supercar performance with everyday usability, featuring advanced aerodynamics and lightweight engineering."
  },
  {
    id: 6,
    brand: "Bentley",
    model: "Continental GT",
    year: 2024,
    price: 238325,
    image: "https://images.unsplash.com/photo-1580414057403-c5f451f30e1c?w=800&q=80",
    images: [
      "https://images.unsplash.com/photo-1580414057403-c5f451f30e1c?w=800&q=80"
    ],
    horsepower: 650,
    topSpeed: "208 mph",
    acceleration: "3.5s",
    fuel: "Petrol",
    transmission: "8-Speed DCT",
    drivetrain: "AWD",
    featured: true,
    new: false,
    description: "The Continental GT combines extraordinary performance with handcrafted luxury, offering the ultimate grand touring experience."
  },
  {
    id: 7,
    brand: "Mercedes-AMG",
    model: "GT 63 S",
    year: 2024,
    price: 182050,
    image: "https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?w=800&q=80",
    images: [
      "https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?w=800&q=80"
    ],
    horsepower: 630,
    topSpeed: "196 mph",
    acceleration: "3.1s",
    fuel: "Petrol",
    transmission: "9-Speed MCT",
    drivetrain: "AWD",
    featured: false,
    new: false,
    description: "The AMG GT 63 S combines four-door practicality with race-bred performance, featuring AMG's handcrafted twin-turbo V8."
  },
  {
    id: 8,
    brand: "BMW",
    model: "M8 Competition",
    year: 2024,
    price: 143000,
    image: "https://images.unsplash.com/photo-1555215695-3004980ad54e?w=800&q=80",
    images: [
      "https://images.unsplash.com/photo-1555215695-3004980ad54e?w=800&q=80"
    ],
    horsepower: 617,
    topSpeed: "189 mph",
    acceleration: "3.0s",
    fuel: "Petrol",
    transmission: "8-Speed Auto",
    drivetrain: "AWD",
    featured: false,
    new: false,
    description: "The M8 Competition delivers exhilarating performance with BMW's signature driving dynamics and luxurious appointments."
  },
  {
    id: 9,
    brand: "Audi",
    model: "RS e-tron GT",
    year: 2024,
    price: 164400,
    image: "https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?w=800&q=80",
    images: [
      "https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?w=800&q=80"
    ],
    horsepower: 637,
    topSpeed: "155 mph",
    acceleration: "3.1s",
    fuel: "Electric",
    transmission: "2-Speed Auto",
    drivetrain: "AWD",
    featured: false,
    new: true,
    description: "The RS e-tron GT showcases Audi's electric performance capabilities with stunning design and innovative technology."
  },
  {
    id: 10,
    brand: "Bugatti",
    model: "Chiron Super Sport",
    year: 2024,
    price: 3900000,
    image: "https://images.unsplash.com/photo-1600712242805-5f78671b24da?w=800&q=80",
    images: [
      "https://images.unsplash.com/photo-1600712242805-5f78671b24da?w=800&q=80"
    ],
    horsepower: 1578,
    topSpeed: "273 mph",
    acceleration: "2.3s",
    fuel: "Petrol",
    transmission: "7-Speed DSG",
    drivetrain: "AWD",
    featured: false,
    new: false,
    description: "The Chiron Super Sport is the ultimate expression of Bugatti's engineering excellence, delivering unprecedented speed and luxury."
  },
  {
    id: 11,
    brand: "Ferrari",
    model: "296 GTB",
    year: 2024,
    price: 322986,
    image: "https://images.unsplash.com/photo-1583121274602-3e2820c69888?w=800&q=80",
    images: [
      "https://images.unsplash.com/photo-1583121274602-3e2820c69888?w=800&q=80"
    ],
    horsepower: 819,
    topSpeed: "205 mph",
    acceleration: "2.9s",
    fuel: "Hybrid",
    transmission: "8-Speed DCT",
    drivetrain: "RWD",
    featured: false,
    new: true,
    description: "The 296 GTB introduces Ferrari's new V6 hybrid powertrain, combining exceptional power with improved efficiency."
  },
  {
    id: 12,
    brand: "Lamborghini",
    model: "Huracán Tecnica",
    year: 2024,
    price: 261274,
    image: "https://images.unsplash.com/photo-1511919884226-fd3cad34687c?w=800&q=80",
    images: [
      "https://images.unsplash.com/photo-1511919884226-fd3cad34687c?w=800&q=80"
    ],
    horsepower: 631,
    topSpeed: "202 mph",
    acceleration: "3.2s",
    fuel: "Petrol",
    transmission: "7-Speed LDF",
    drivetrain: "RWD",
    featured: false,
    new: false,
    description: "The Huracán Tecnica bridges the gap between street and track, offering pure driving excitement with everyday usability."
  }
];

// Brand data
const brandsData = [
  { name: "Ferrari", count: 12, logo: "F", country: "Italy" },
  { name: "Lamborghini", count: 8, logo: "L", country: "Italy" },
  { name: "Rolls-Royce", count: 6, logo: "RR", country: "UK" },
  { name: "Bentley", count: 7, logo: "B", country: "UK" },
  { name: "Porsche", count: 15, logo: "P", country: "Germany" },
  { name: "McLaren", count: 5, logo: "M", country: "UK" },
  { name: "Mercedes-AMG", count: 18, logo: "MB", country: "Germany" },
  { name: "BMW", count: 14, logo: "BMW", country: "Germany" },
  { name: "Audi", count: 11, logo: "A", country: "Germany" },
  { name: "Bugatti", count: 3, logo: "EB", country: "France" }
];

// Testimonials data
const testimonialsData = [
  {
    name: "James Mitchell",
    title: "CEO, Tech Innovations",
    avatar: "JM",
    rating: 5,
    text: "The attention to detail and personalized service at Elite Motors exceeded all my expectations. Found my dream Porsche 911 GT3 within days."
  },
  {
    name: "Sarah Chen",
    title: "Investment Director",
    avatar: "SC",
    rating: 5,
    text: "Exceptional service from start to finish. The team helped me acquire a rare Lamborghini Aventador SVJ. Couldn't be happier with my purchase."
  },
  {
    name: "Alexander Ross",
    title: "Entrepreneur",
    avatar: "AR",
    rating: 5,
    text: "Elite Motors delivered my Rolls-Royce Phantom across the globe with impeccable care. Their white-glove service is truly world-class."
  }
];