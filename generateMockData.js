const fs = require('fs');
const path = require('path');

const generateData = () => {
  let idCounter = 11; // We start from 11 because 1-10 are the original 10 luxury items
  const auctions = [];

  const baseAuctions = [
    {
      id: "1",
      title: "Rolex Submariner Watch",
      description: "A classic 1990 Rolex Submariner in excellent condition. Features a black dial and stainless steel bracelet. Authenticity guaranteed.",
      price: 12500,
      originalPrice: 15000,
      currentBid: 12500,
      startingBid: 8000,
      bids: 28,
      rating: 4.9,
      reviews: Array(3).fill({}),
      image: "https://images.unsplash.com/photo-1523170335258-f5ed11844a49?q=80&w=2080&auto=format&fit=crop",
      images: [
        "https://images.unsplash.com/photo-1523170335258-f5ed11844a49?q=80&w=2080&auto=format&fit=crop",
        "https://images.unsplash.com/photo-1547996160-81dfa63595aa?q=80&w=1000",
        "https://images.unsplash.com/photo-1587836374828-cb4387df3b84?q=80&w=1000"
      ],
      category: "Vintage Watches",
      condition: "Excellent",
      endDate: new Date(Date.now() + 45240000).toISOString(),
      seller: { name: "Swiss Timeless", rating: 4.9 }
    },
    {
      id: "2",
      title: "Patek Philippe Nautilus",
      description: "Iconic Gerald Genta design. This Nautilus 5711 features a blue dial and is a highly sought-after collector's piece.",
      price: 48000,
      originalPrice: 55000,
      currentBid: 48000,
      startingBid: 35000,
      bids: 42,
      rating: 5.0,
      reviews: Array(5).fill({}),
      image: "https://images.unsplash.com/photo-1547996160-81dfa63595aa?q=80&w=2000&auto=format&fit=crop",
      images: [
        "https://images.unsplash.com/photo-1547996160-81dfa63595aa?q=80&w=2000&auto=format&fit=crop"
      ],
      category: "Vintage Watches",
      condition: "Like New",
      endDate: new Date(Date.now() + 86400000).toISOString(),
      seller: { name: "Geneva Vault", rating: 5.0 }
    }
  ];

  auctions.push(...baseAuctions);

  // Laptops (80 items)
  const laptopBrands = ['HP', 'Dell', 'Lenovo', 'Samsung', 'Asus', 'Acer', 'MSI', 'Apple', 'LG'];
  const laptopModels = [
    'Victus Intel Core i5', '14 AI PC Intel Core Ultra 7', 'Galaxy Book4 Metal',
    'Modern 14 AMD Ryzen 5', 'Aspire 3 Backlit AMD Ryzen 7', 'ThinkPad X1 Carbon',
    'ROG Strix G15', 'MacBook Pro M3 Max', 'XPS 15 OLED', 'ZenBook 14X',
    'Legion Pro 5i', 'Swift Go 14', 'Gram 16', 'Pavilion Aero'
  ];
  const storageSizes = ['256GB SSD', '512GB SSD', '1TB SSD', '2TB SSD'];
  const ramSizes = ['8GB RAM', '16GB RAM', '32GB RAM', '64GB RAM'];
  
  const laptopImages = [
    "https://images.unsplash.com/photo-1593642632823-8f785ba67e45?q=80&w=800", // Generic dark laptop
    "https://images.unsplash.com/photo-1603302576837-37561b2e2302?q=80&w=800", // Grey laptop top view
    "https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?q=80&w=800", // Dell XPS style
    "https://images.unsplash.com/photo-1531297172868-9f44cce6d1eb?q=80&w=800", // RGB gaming laptop
    "https://images.unsplash.com/photo-1611186871348-b1ce696e52c9?q=80&w=800", // Apple Macbook
    "https://images.unsplash.com/photo-1525547719571-a2d4ac8945e2?q=80&w=800", // Silver laptop side
    "https://images.unsplash.com/photo-1544108868-b76b2d2f7cb7?q=80&w=800", // Asus/Acer style
    "https://images.unsplash.com/photo-1629131726692-1accd0c53ce0?q=80&w=800", // Thinkpad style
    "https://images.unsplash.com/photo-1593642702821-c823b13eb295?q=80&w=800", // HP Envy style
    "https://images.unsplash.com/photo-1587614382346-4ec70e388b28?q=80&w=800"  // Workstation laptop
  ];

  for (let i = 0; i < 85; i++) {
    const brand = laptopBrands[Math.floor(Math.random() * laptopBrands.length)];
    const model = laptopModels[Math.floor(Math.random() * laptopModels.length)];
    const storage = storageSizes[Math.floor(Math.random() * storageSizes.length)];
    const ram = ramSizes[Math.floor(Math.random() * ramSizes.length)];
    
    const startingBid = Math.floor(Math.random() * 800) + 200;
    const currentBid = startingBid + Math.floor(Math.random() * 500);

    auctions.push({
      id: idCounter.toString(),
      title: `${brand} ${model} - ${ram} / ${storage}`,
      description: `High performance ${brand} laptop. Features ${model}, ${ram}, and ${storage}. Perfect for work or gaming.`,
      price: currentBid,
      originalPrice: currentBid + 300,
      currentBid: currentBid,
      startingBid: startingBid,
      bids: Math.floor(Math.random() * 40) + 1,
      rating: (Math.random() * 2 + 3).toFixed(1),
      reviews: Array(Math.floor(Math.random() * 10) + 1).fill({}),
      image: laptopImages[Math.floor(Math.random() * laptopImages.length)],
      images: [
        laptopImages[Math.floor(Math.random() * laptopImages.length)],
        laptopImages[Math.floor(Math.random() * laptopImages.length)]
      ],
      category: "Laptops",
      condition: Math.random() > 0.5 ? "New" : "Excellent",
      endDate: new Date(Date.now() + Math.floor(Math.random() * 100000000)).toISOString(),
      seller: { name: "TechHub Electronics", rating: 4.8 }
    });
    idCounter++;
  }

  // Vintage Bikes (80 items)
  const bikeBrands = ['Royal Enfield', 'Triumph', 'Harley Davidson', 'BSA', 'Norton', 'Indian', 'Vespa', 'Honda CB', 'Yamaha XS'];
  const bikeModels = ['Classic 350', 'Bonneville', 'Sportster', 'Gold Star', 'Commando 750', 'Scout', 'PX150', '750 Four', '650'];
  const bikeYears = [1955, 1960, 1965, 1970, 1975, 1980, 1985];
  
  const bikeImages = [
    "https://images.unsplash.com/photo-1558981403-c5f9899a28bc?q=80&w=800",
    "https://images.unsplash.com/photo-1568772585407-9361f9bf3a87?q=80&w=800",
    "https://images.unsplash.com/photo-1615172282427-9a57ef2d142e?q=80&w=800",
    "https://images.unsplash.com/photo-1449426468159-d96dbf08f19f?q=80&w=800",
    "https://images.unsplash.com/photo-1599819811279-d5064ce6f057?q=80&w=800"
  ];

  for (let i = 0; i < 85; i++) {
    const brand = bikeBrands[Math.floor(Math.random() * bikeBrands.length)];
    const model = bikeModels[Math.floor(Math.random() * bikeModels.length)];
    const year = bikeYears[Math.floor(Math.random() * bikeYears.length)];
    
    const startingBid = Math.floor(Math.random() * 3000) + 1500;
    const currentBid = startingBid + Math.floor(Math.random() * 2000);

    auctions.push({
      id: idCounter.toString(),
      title: `${year} ${brand} ${model} Vintage Motorcycle`,
      description: `Beautifully restored ${year} ${brand} ${model}. Features original parts, custom leather seating, and rebuilt engine.`,
      price: currentBid,
      originalPrice: currentBid + 1000,
      currentBid: currentBid,
      startingBid: startingBid,
      bids: Math.floor(Math.random() * 60) + 5,
      rating: (Math.random() * 1.5 + 3.5).toFixed(1),
      reviews: Array(Math.floor(Math.random() * 15) + 1).fill({}),
      image: bikeImages[Math.floor(Math.random() * bikeImages.length)],
      images: [
        bikeImages[Math.floor(Math.random() * bikeImages.length)],
        bikeImages[Math.floor(Math.random() * bikeImages.length)]
      ],
      category: "Vintage Bikes",
      condition: "Restored",
      endDate: new Date(Date.now() + Math.floor(Math.random() * 150000000)).toISOString(),
      seller: { name: "Classic Moto Garage", rating: 4.9 }
    });
    idCounter++;
  }

  // Vintage Cars (80 items)
  const carBrands = ['Ford', 'Chevrolet', 'Porsche', 'Jaguar', 'Mercedes-Benz', 'Aston Martin', 'Ferrari', 'Alfa Romeo'];
  const carModels = ['Mustang Fastback', 'Corvette Stingray', '911 Carrera RS', 'E-Type Series 1', '300SL Gullwing', 'DB5', '250 GTO Replica', 'Spider'];
  const carYears = [1954, 1958, 1963, 1967, 1969, 1972, 1978];
  
  const carImages = [
    "https://images.unsplash.com/photo-1494976388531-d1058494cdd8?q=80&w=800", // Classic Mustang
    "https://images.unsplash.com/photo-1541892548819-21b656cbdf91?q=80&w=800", // Vintage 50s Bel Air style
    "https://images.unsplash.com/photo-1588127333419-b9d7de223dcf?q=80&w=800", // Classic Muscle Car
    "https://images.unsplash.com/photo-1610647752706-3bb12232b3ab?q=80&w=800", // Old Chevrolet
    "https://images.unsplash.com/photo-1550508126-2581691a742d?q=80&w=800", // Classic Ford
    "https://images.unsplash.com/photo-1563720224213-9a4f4347716f?q=80&w=800", // Vintage 50s car red
    "https://images.unsplash.com/photo-1570125909232-eb263c188f7e?q=80&w=800", // Classic Red Muscle Car
    "https://images.unsplash.com/photo-1552554705-59d4f04dfa3f?q=80&w=800"  // Vintage blue car
  ];

  for (let i = 0; i < 85; i++) {
    const brand = carBrands[Math.floor(Math.random() * carBrands.length)];
    const model = carModels[Math.floor(Math.random() * carModels.length)];
    const year = carYears[Math.floor(Math.random() * carYears.length)];
    
    const startingBid = Math.floor(Math.random() * 30000) + 15000;
    const currentBid = startingBid + Math.floor(Math.random() * 15000);

    auctions.push({
      id: idCounter.toString(),
      title: `${year} ${brand} ${model} Classic`,
      description: `A stunning ${year} ${brand} ${model} with matching numbers. Pristine exterior, untouched leather interior, and fully serviced V8 engine.`,
      price: currentBid,
      originalPrice: currentBid + 5000,
      currentBid: currentBid,
      startingBid: startingBid,
      bids: Math.floor(Math.random() * 80) + 10,
      rating: (Math.random() * 1.5 + 3.5).toFixed(1),
      reviews: Array(Math.floor(Math.random() * 20) + 1).fill({}),
      image: carImages[Math.floor(Math.random() * carImages.length)],
      images: [
        carImages[Math.floor(Math.random() * carImages.length)],
        carImages[Math.floor(Math.random() * carImages.length)]
      ],
      category: "Vintage Cars",
      condition: "Excellent",
      endDate: new Date(Date.now() + Math.floor(Math.random() * 200000000)).toISOString(),
      seller: { name: "Heritage Auto Brokers", rating: 5.0 }
    });
    idCounter++;
  }

  const fileContent = "export const mockAuctions = " + JSON.stringify(auctions, null, 2) + ";";
  
  fs.writeFileSync(path.join(__dirname, 'frontend', 'src', 'data', 'mockAuctions.js'), fileContent);
  console.log('Successfully generated ' + auctions.length + ' mock items.');
};

generateData();
