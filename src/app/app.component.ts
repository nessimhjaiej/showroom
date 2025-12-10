import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { HeadBarComponent } from "./components/head-bar/head-bar.component";
import { SearchBarComponent } from './components/search-bar/search-bar.component';
import { auto } from './interfaces/auto';

@Component({
  standalone: true,
  selector: 'app-root',
  imports: [RouterOutlet, HeadBarComponent , SearchBarComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  selectedAuto: auto | null = null;

  selectAuto(voiture: auto) {
    this.selectedAuto = voiture;
  }

  title = 'showroom';
  AutoList: auto[] = [
{     id:1,
      brand: "Mercedes Benz",
      model: "C-CLASS",
      price: 230,
      power: 9,
      photo: "CLASS-C.webp",
      availability  :4,
      description: `A compact executive sedan that blends refined comfort with modern technology.
Designed for smooth, composed cruising on both city streets and highways.
Offers efficient powertrains and a quiet, well-appointed cabin for daily use.
Ideal for drivers who want luxury feel without excessive size.`
    },
    {
      id:2,
      brand: "Mercedes Benz",
      model: "GLA",
      price: 203,
      power: 8,
      photo: "GLA.webp",
      availability  :4,
      description: `A versatile small SUV that combines urban agility with Mercedes comfort.
Compact dimensions make parking and city driving easy and stress-free.
Features a premium interior and practical cargo space for daily needs.
A great choice for buyers seeking style and usability in a small package.`
    },
    {
      id:3,
      brand: "Mercedes Benz",
      model: "GLE",
      price: 450,
      power: 17,
      photo: "GLE.webp",
      availability  :4,
      description: `A mid-size SUV that delivers a spacious interior and comfortable ride.
Designed for family trips with generous seating and storage capacity.
Balances performance and refinement with well-tuned suspension and engines.
Loaded with safety and convenience features for long-distance comfort.`
    },
    {
      id:4,
      brand: "Jaguar",
      model: "F-Pace",
      price: 399,
      power: 16,
      photo: "FPACE.webp",
      availability  :4,
      description: `A sporty SUV with dynamic handling and distinctive Jaguar styling.
Tuned to give a more engaging drive than typical family SUVs.
Offers a luxurious cabin with driver-focused ergonomics and premium finishes.
Appeals to drivers who want performance and presence in one package.`
    },
    {
      id:5,
      brand: "Jaguar",
      model: "E-PACE",
      price: 350,
      power: 12,
      photo: "EPACE.webp",
      availability  :4,
      description: `A compact performance SUV that blends agility with a premium interior.
Smaller footprint than larger SUVs but still offers a comfortable ride.
Sporty suspension and responsive steering make it enjoyable on twisty roads.
Well-equipped with infotainment and safety tech for daily usability.`
    },
    {
      id:6,
      brand: "Audi",
      model: "Q3 CROSSBACK",
      price: 230,
      power: 9,
      photo: "Q3.webp",
      availability  :3,
      description: `A stylish compact SUV that emphasizes modern tech and comfort.
Offers a refined interior with intuitive controls and quality materials.
Comfortable ride for city driving and occasional longer trips.
An attractive option for buyers seeking premium features in a compact size.`
    },
    {
      id:7,
      brand: "Audi",
      model: "Q5",
      price: 350,
      power: 16,
      photo: "Q5.webp",
      availability :3,
      description: `A balanced midsize SUV offering refinement, safety, and capable engines.
Combines a quiet cabin with composed handling and good build quality.
Packed with driver assistance systems and comfort-oriented amenities.
Suitable for families that want a dependable, upscale daily driver.`
    },
    {
      id:8,
      brand: "Audi",
      model: "A3 BACK",
      price: 145,
      power: 8,
      photo: "A3.webp",
      availability :3,
      description: `A compact hatchback that pairs efficient engines with a premium feel.
Small and nimble, making it ideal for urban commutes and tight parking.
Interior quality punches above its class with thoughtful ergonomics.
An economical choice for those who want Audi refinement on a budget.`
    },
    {
      id:9,
      brand: "BMW",
      model: "X2 SDRIVE PACK",
      price: 245,
      power: 8,
      photo: "X2.webp",
      availability :3,
      description: `A sporty crossover that emphasizes BMW driving dynamics and style.
Compact dimensions are matched with a firm, athletic suspension setup.
Offers bold exterior design and a driver-focused cockpit inside.
Great for buyers wanting a lively, characterful daily drive.`
    },
    {
      id:10,
      brand: "BMW",
      model: "IX",
      price: 432,
      power: 11,
      photo: "IX.webp",
      availability :3,
      description: `An electric SUV focused on long range, luxury, and advanced tech.
Spacious and quiet cabin with cutting-edge infotainment and driver aids.
Smooth, instant acceleration typical of electric powertrains.
Designed for eco-conscious buyers who don't want to compromise on comfort.`
    },
    {
      id:11,
      brand: "BMW",
      model: "X3 HYBRIDE",
      price: 355,
      power: 11,
      photo: "X3.webp",
      availability :3,
      description: `A hybrid SUV that improves fuel efficiency without losing performance.
Provides a good balance between electric-assist efficiency and petrol range.
Comfortable interior with practical space for passengers and luggage.
A smart option for drivers seeking lower running costs and versatility.`
    },
    {
      id:12,
      brand: "Land Rover",
      model: "Range Rover Evoque",
      price: 340,
      power: 9,
      photo: "EVOQUE.webp",
      availability  :4,
      description: `A compact luxury SUV with striking design and capable off-road traits.
Stylish exterior and premium cabin materials set it apart in the segment.
Surprisingly able on rough roads while remaining comfortable on pavement.
Appeals to buyers who want style, luxury, and occasional adventure.`
    },
    {
      id:13,
      brand: "Land Rover",
      model: "Defender 90",
      price: 398,
      power: 21,
      photo: "DEFENDER.webp",
      availability  :4,
      description: `A rugged and iconic off-roader built for serious terrain and utility.
Boxy, practical design with robust chassis and off-road capability.
Designed to endure demanding conditions while remaining spacious enough.
Perfect for customers who need durability and true four-wheel capability.`
    },
    {
      id:14,
      brand: "Land Rover",
      model: "Range Rover",
      price: 702,
      power: 24,
      photo: "RANGE.webp",
      availability  :4,
      description: `A full-size luxury SUV delivering unmatched comfort and presence.
Lavish interior appointments and advanced comfort features throughout.
Supremely quiet ride with strong performance from available engines.
An aspirational choice for buyers seeking top-tier refinement and space.`
    },
    {
      id:15,
      brand: "Alfa Romeo",
      model: "Stelvio",
      price: 268,
      power: 18,
      photo: "STELVIO.webp",
      availability  :11,
      description: `A sporty Italian SUV known for sharp handling and striking looks.
Offers lively steering and chassis tuning for engaging drives.
Stylish cabin with driver-focused layout and premium finishes.
For buyers who value dynamic driving and expressive design cues.`
    },
    {
      id:16,
      brand: "Alfa Romeo",
      model: "Giulia",
      price: 198,
      power: 18,
      photo: "GIULIA.webp",
      availability  :11,
      description: `A dynamic compact sedan celebrated for engaging handling and flair.
Lightweight feel and precise steering make it a driver-oriented car.
Elegantly styled with a cabin that reflects Italian design sensibilities.
A satisfying choice for those who prioritize driving enjoyment.`
    }
  ];
}
