export interface AdSpace {
  id: number
  title: string
  location: string
  type: "Hoarding" | "Digital Display" | "Rickshaw Hood" | "Shop Front" | "Bus Shelter"
  price: number
  duration: string
  reach: string
  rating: number
  verified: boolean
  image: string
}

export const puneAdSpaces: AdSpace[] = [
{
id: 1,
title: "Pulse Center Billboard",
location: "Airport Road",
type: "Hoarding",
price: 100000,
duration: "month",
reach: "1.5M+ impressions",
rating: 4.3,
verified: true,
image: "https://images.unsplash.com/photo-1545558014-8692077e9b5c?w=800&h=600&fit=crop"
},

{
id: 2,
title: "Vertex Junction LED Billboard",
location: "Alka Chowk",
type: "Hoarding",
price: 150000,
duration: "month",
reach: "1.5M+ impressions",
rating: 4.6,
verified: true,
image: "https://images.unsplash.com/photo-1545558014-8692077e9b5c?w=800&h=600&fit=crop"
},

{
id: 3,
title: "Edge Ringway Bus Shelter Ad",
location: "Aundh",
type: "Hoarding",
price: 125000,
duration: "month",
reach: "1.5M+ impressions",
rating: 3.8,
verified: true,
image: "https://images.unsplash.com/photo-1545558014-8692077e9b5c?w=800&h=600&fit=crop"
},

{
id: 4,
title: "Silverline Skybridge LED Display",
location: "Baner Road",
type: "Hoarding",
price: 180000,
duration: "month",
reach: "1.5M+ impressions",
rating: 4.1,
verified: true,
image: "https://images.unsplash.com/photo-1545558014-8692077e9b5c?w=800&h=600&fit=crop"
},

{
id: 5,
title: "NextGen Gateway Transit Display",
location: "Baner Roadside",
type: "Hoarding",
price: 120000,
duration: "month",
reach: "1.5M+ impressions",
rating: 4,
verified: true,
image: "https://images.unsplash.com/photo-1545558014-8692077e9b5c?w=800&h=600&fit=crop"
},

{
id: 6,
title: "Fusion Corridor Promo Display",
location: "Baner Road Way",
type: "Hoarding",
price: 100000,
duration: "month",
reach: "1.5M+ impressions",
rating: 3.9,
verified: true,
image: "https://images.unsplash.com/photo-1545558014-8692077e9b5c?w=800&h=600&fit=crop"
},

{
id: 7,
title: "PulsePoint Complex Branding Spot",
location: "Baner Street",
type: "Hoarding",
price: 120000,
duration: "month",
reach: "1.5M+ impressions",
rating: 4,
verified: true,
image: "https://images.unsplash.com/photo-1545558014-8692077e9b5c?w=800&h=600&fit=crop"
},

{
id: 8,
title: "Catalyst Skybridge Promo Display",
location: "Bhookum",
type: "Hoarding",
price: 45000,
duration: "month",
reach: "1.5M+ impressions",
rating: 4.2,
verified: true,
image: "https://images.unsplash.com/photo-1545558014-8692077e9b5c?w=800&h=600&fit=crop"
},

{
id: 9,
title: "Edge Boulevard Media Wall",
location: "Bhugaon",
type: "Hoarding",
price: 75000,
duration: "month",
reach: "1.5M+ impressions",
rating: 4.2,
verified: true,
image: "https://images.unsplash.com/photo-1545558014-8692077e9b5c?w=800&h=600&fit=crop"
},

{
id: 10,
title: "Catalyst Corridor LED Display",
location: "Bhugaon Road",
type: "Hoarding",
price: 75000,
duration: "month",
reach: "1.5M+ impressions",
rating: 4.4,
verified: true,
image: "https://images.unsplash.com/photo-1545558014-8692077e9b5c?w=800&h=600&fit=crop"
},

{
id: 11,
title: "Edge Metro Link Media Wall",
location: "Bigbazzar Chowk",
type: "Hoarding",
price: 300000,
duration: "month",
reach: "1.5M+ impressions",
rating: 4.3,
verified: true,
image: "https://images.unsplash.com/photo-1545558014-8692077e9b5c?w=800&h=600&fit=crop"
},

{
id: 12,
title: "Galaxy Arcade Outdoor Panel",
location: "Bishop School",
type: "Hoarding",
price: 55000,
duration: "month",
reach: "1.5M+ impressions",
rating: 4.6,
verified: true,
image: "https://images.unsplash.com/photo-1545558014-8692077e9b5c?w=800&h=600&fit=crop"
},

{
id: 13,
title: "Metro Hub Transit Display",
location: "Bundgarden",
type: "Hoarding",
price: 70000,
duration: "month",
reach: "1.5M+ impressions",
rating: 4,
verified: true,
image: "https://images.unsplash.com/photo-1545558014-8692077e9b5c?w=800&h=600&fit=crop"
},

{
id: 14,
title: "Infinity Street Digital Screen",
location: "Campeast Street",
type: "Hoarding",
price: 250000,
duration: "month",
reach: "1.5M+ impressions",
rating: 4.8,
verified: true,
image: "https://images.unsplash.com/photo-1545558014-8692077e9b5c?w=800&h=600&fit=crop"
},

{
id: 15,
title: "Prime Metro Link Transit Display",
location: "Campmg Road",
type: "Hoarding",
price: 300000,
duration: "month",
reach: "1.5M+ impressions",
rating: 3.8,
verified: true,
image: "https://images.unsplash.com/photo-1545558014-8692077e9b5c?w=800&h=600&fit=crop"
},

{
id: 16,
title: "Galaxy Hub Hoarding",
location: "Cell Petrol Pump",
type: "Hoarding",
price: 45000,
duration: "month",
reach: "1.5M+ impressions",
rating: 4.5,
verified: true,
image: "https://images.unsplash.com/photo-1545558014-8692077e9b5c?w=800&h=600&fit=crop"
},

{
id: 17,
title: "Summit Lane Advertising Board",
location: "Chakan",
type: "Hoarding",
price: 50000,
duration: "month",
reach: "1.5M+ impressions",
rating: 4.3,
verified: true,
image: "https://images.unsplash.com/photo-1545558014-8692077e9b5c?w=800&h=600&fit=crop"
},

{
id: 18,
title: "NextGen Hub LED Display",
location: "Dattawadi",
type: "Hoarding",
price: 35000,
duration: "month",
reach: "1.5M+ impressions",
rating: 4.4,
verified: true,
image: "https://images.unsplash.com/photo-1545558014-8692077e9b5c?w=800&h=600&fit=crop"
},

{
id: 19,
title: "Grand Transit Point LED Billboard",
location: "Daund Wakhari",
type: "Hoarding",
price: 35000,
duration: "month",
reach: "1.5M+ impressions",
rating: 4,
verified: true,
image: "https://images.unsplash.com/photo-1545558014-8692077e9b5c?w=800&h=600&fit=crop"
},

{
id: 20,
title: "Velocity Ringway Outdoor Panel",
location: "Deccancorner",
type: "Hoarding",
price: 125000,
duration: "month",
reach: "1.5M+ impressions",
rating: 4,
verified: true,
image: "https://images.unsplash.com/photo-1545558014-8692077e9b5c?w=800&h=600&fit=crop"
},

{
id: 21,
title: "Infinity Lane Branding Spot",
location: "Deccant Junction",
type: "Hoarding",
price: 160000,
duration: "month",
reach: "1.5M+ impressions",
rating: 4.7,
verified: true,
image: "https://images.unsplash.com/photo-1545558014-8692077e9b5c?w=800&h=600&fit=crop"
},

{
id: 22,
title: "Nova Metro Link Outdoor Panel",
location: "Dhanukarcolony",
type: "Hoarding",
price: 85000,
duration: "month",
reach: "1.5M+ impressions",
rating: 4.9,
verified: true,
image: "https://images.unsplash.com/photo-1545558014-8692077e9b5c?w=800&h=600&fit=crop"
},

{
id: 23,
title: "NextGen Avenue Transit Display",
location: "Deccant Junction",
type: "Hoarding",
price: 65000,
duration: "month",
reach: "1.5M+ impressions",
rating: 4.1,
verified: true,
image: "https://images.unsplash.com/photo-1545558014-8692077e9b5c?w=800&h=600&fit=crop"
},

{
id: 24,
title: "Iconic Center Promo Display",
location: "Expressway",
type: "Hoarding",
price: 75000,
duration: "month",
reach: "1.5M+ impressions",
rating: 4.6,
verified: true,
image: "https://images.unsplash.com/photo-1545558014-8692077e9b5c?w=800&h=600&fit=crop"
},

{
id: 25,
title: "Metro Complex Branding Spot",
location: "Fakrihills",
type: "Hoarding",
price: 200000,
duration: "month",
reach: "1.5M+ impressions",
rating: 4.8,
verified: true,
image: "https://images.unsplash.com/photo-1545558014-8692077e9b5c?w=800&h=600&fit=crop"
},

{
id: 26,
title: "Strategic Center Hoarding",
location: "Fatimanagar",
type: "Hoarding",
price: 100000,
duration: "month",
reach: "1.5M+ impressions",
rating: 4.8,
verified: true,
image: "https://images.unsplash.com/photo-1545558014-8692077e9b5c?w=800&h=600&fit=crop"
},

{
id: 27,
title: "Pioneer Arcade Hoarding",
location: "Garware College",
type: "Hoarding",
price: 100000,
duration: "month",
reach: "1.5M+ impressions",
rating: 3.9,
verified: true,
image: "https://images.unsplash.com/photo-1545558014-8692077e9b5c?w=800&h=600&fit=crop"
},

{
id: 28,
title: "Skyline Street Outdoor Panel",
location: "Dhanukar Colony",
type: "Hoarding",
price: 200000,
duration: "month",
reach: "1.5M+ impressions",
rating: 3.8,
verified: true,
image: "https://images.unsplash.com/photo-1545558014-8692077e9b5c?w=800&h=600&fit=crop"
},

{
id: 29,
title: "Catalyst Boulevard Branding Spot",
location: "Ghotawade Road",
type: "Hoarding",
price: 35000,
duration: "month",
reach: "1.5M+ impressions",
rating: 4,
verified: true,
image: "https://images.unsplash.com/photo-1545558014-8692077e9b5c?w=800&h=600&fit=crop"
},

{
id: 30,
title: "Silverline Transit Point Outdoor Panel",
location: "Gulmoharlawns",
type: "Hoarding",
price: 75000,
duration: "month",
reach: "1.5M+ impressions",
rating: 4.8,
verified: true,
image: "https://images.unsplash.com/photo-1545558014-8692077e9b5c?w=800&h=600&fit=crop"
},

{
id: 31,
title: "Velocity Terminal Digital Screen",
location: "Hande Wadi Road",
type: "Hoarding",
price: 35000,
duration: "month",
reach: "1.5M+ impressions",
rating: 3.9,
verified: true,
image: "https://images.unsplash.com/photo-1545558014-8692077e9b5c?w=800&h=600&fit=crop"
},

{
id: 32,
title: "Pulse Circle LED Display",
location: "Handewadi",
type: "Hoarding",
price: 65000,
duration: "month",
reach: "1.5M+ impressions",
rating: 4.3,
verified: true,
image: "https://images.unsplash.com/photo-1545558014-8692077e9b5c?w=800&h=600&fit=crop"
},

{
id: 33,
title: "Velocity Complex Bus Shelter Ad",
location: "Hinjawadi",
type: "Hoarding",
price: 180000,
duration: "month",
reach: "1.5M+ impressions",
rating: 4.9,
verified: true,
image: "https://images.unsplash.com/photo-1545558014-8692077e9b5c?w=800&h=600&fit=crop"
},

{
id: 34,
title: "Elite Park Hoarding",
location: "Hinjawadi Road",
type: "Hoarding",
price: 35000,
duration: "month",
reach: "1.5M+ impressions",
rating: 4.4,
verified: true,
image: "https://images.unsplash.com/photo-1545558014-8692077e9b5c?w=800&h=600&fit=crop"
},

{
id: 35,
title: "Strategic Boulevard Promo Display",
location: "Hotelnilkamal",
type: "Hoarding",
price: 37000,
duration: "month",
reach: "1.5M+ impressions",
rating: 4.6,
verified: true,
image: "https://images.unsplash.com/photo-1545558014-8692077e9b5c?w=800&h=600&fit=crop"
},

{
id: 36,
title: "Platinum Market Branding Spot",
location: "Junabazar",
type: "Hoarding",
price: 95000,
duration: "month",
reach: "1.5M+ impressions",
rating: 4.1,
verified: true,
image: "https://images.unsplash.com/photo-1545558014-8692077e9b5c?w=800&h=600&fit=crop"
},

{
id: 37,
title: "Golden District Bus Shelter Ad",
location: "Jyotihotel Chowk",
type: "Hoarding",
price: 95000,
duration: "month",
reach: "1.5M+ impressions",
rating: 4.6,
verified: true,
image: "https://images.unsplash.com/photo-1545558014-8692077e9b5c?w=800&h=600&fit=crop"
},

{
id: 38,
title: "Vertex Lane LED Display",
location: "Kalyani Nagar",
type: "Hoarding",
price: 160000,
duration: "month",
reach: "1.5M+ impressions",
rating: 4.7,
verified: true,
image: "https://images.unsplash.com/photo-1545558014-8692077e9b5c?w=800&h=600&fit=crop"
},

{
id: 39,
title: "Magnum Highway Outdoor Panel",
location: "Kalyaniforge",
type: "Hoarding",
price: 45000,
duration: "month",
reach: "1.5M+ impressions",
rating: 3.8,
verified: true,
image: "https://images.unsplash.com/photo-1545558014-8692077e9b5c?w=800&h=600&fit=crop"
},

{
id: 40,
title: "Dynamic Transit Point LED Display",
location: "Kalyanjewellers",
type: "Hoarding",
price: 150000,
duration: "month",
reach: "1.5M+ impressions",
rating: 4.6,
verified: true,
image: "https://images.unsplash.com/photo-1545558014-8692077e9b5c?w=800&h=600&fit=crop"
},

{
id: 41,
title: "Infinity Center Billboard",
location: "Kamshetgaon",
type: "Hoarding",
price: 45000,
duration: "month",
reach: "1.5M+ impressions",
rating: 4.9,
verified: true,
image: "https://images.unsplash.com/photo-1545558014-8692077e9b5c?w=800&h=600&fit=crop"
},

{
id: 42,
title: "PulsePoint Terminal LED Display",
location: "Kartrajkondhwa",
type: "Hoarding",
price: 85000,
duration: "month",
reach: "1.5M+ impressions",
rating: 4.6,
verified: true,
image: "https://images.unsplash.com/photo-1545558014-8692077e9b5c?w=800&h=600&fit=crop"
},

{
id: 43,
title: "Grand Corridor Advertising Board",
location: "Karve Road",
type: "Hoarding",
price: 100000,
duration: "month",
reach: "1.5M+ impressions",
rating: 4.1,
verified: true,
image: "https://images.unsplash.com/photo-1545558014-8692077e9b5c?w=800&h=600&fit=crop"
},

{
id: 44,
title: "Skyline Terminal Branding Spot",
location: "Khadakwasla",
type: "Hoarding",
price: 65000,
duration: "month",
reach: "1.5M+ impressions",
rating: 4.7,
verified: true,
image: "https://images.unsplash.com/photo-1545558014-8692077e9b5c?w=800&h=600&fit=crop"
},

{
id: 45,
title: "Galaxy Park Advertising Board",
location: "Kesnand Road",
type: "Hoarding",
price: 45000,
duration: "month",
reach: "1.5M+ impressions",
rating: 3.9,
verified: true,
image: "https://images.unsplash.com/photo-1545558014-8692077e9b5c?w=800&h=600&fit=crop"
},

{
id: 46,
title: "Nova Market Branding Spot",
location: "Khadakwaslaentry",
type: "Hoarding",
price: 65000,
duration: "month",
reach: "1.5M+ impressions",
rating: 4.3,
verified: true,
image: "https://images.unsplash.com/photo-1545558014-8692077e9b5c?w=800&h=600&fit=crop"
},

{
id: 47,
title: "Golden Center Hoarding",
location: "Khandojibaba Chowk",
type: "Hoarding",
price: 140000,
duration: "month",
reach: "1.5M+ impressions",
rating: 4.8,
verified: true,
image: "https://images.unsplash.com/photo-1545558014-8692077e9b5c?w=800&h=600&fit=crop"
},

{
id: 48,
title: "Summit Skybridge Transit Display",
location: "Khandojibaba Chowkup",
type: "Hoarding",
price: 140000,
duration: "month",
reach: "1.5M+ impressions",
rating: 4.1,
verified: true,
image: "https://images.unsplash.com/photo-1545558014-8692077e9b5c?w=800&h=600&fit=crop"
},

{
id: 49,
title: "Catalyst Highway LED Display",
location: "Khedshivapur",
type: "Hoarding",
price: 55000,
duration: "month",
reach: "1.5M+ impressions",
rating: 4.1,
verified: true,
image: "https://images.unsplash.com/photo-1545558014-8692077e9b5c?w=800&h=600&fit=crop"
},

{
id: 50,
title: "Orbit Park Outdoor Panel",
location: "Kinarahotel",
type: "Hoarding",
price: 95000,
duration: "month",
reach: "1.5M+ impressions",
rating: 3.9,
verified: true,
image: "https://images.unsplash.com/photo-1545558014-8692077e9b5c?w=800&h=600&fit=crop"
},

{
id: 51,
title: "Urban Highway Promo Display",
location: "Koregaonpark",
type: "Hoarding",
price: 150000,
duration: "month",
reach: "1.5M+ impressions",
rating: 3.8,
verified: true,
image: "https://images.unsplash.com/photo-1545558014-8692077e9b5c?w=800&h=600&fit=crop"
},

{
id: 52,
title: "Skyline Square LED Billboard",
location: "Kothrud Road",
type: "Hoarding",
price: 120000,
duration: "month",
reach: "1.5M+ impressions",
rating: 4.5,
verified: true,
image: "https://images.unsplash.com/photo-1545558014-8692077e9b5c?w=800&h=600&fit=crop"
},

{
id: 53,
title: "Zenith Junction Outdoor Panel",
location: "Kumthekar Road",
type: "Hoarding",
price: 65000,
duration: "month",
reach: "1.5M+ impressions",
rating: 4,
verified: true,
image: "https://images.unsplash.com/photo-1545558014-8692077e9b5c?w=800&h=600&fit=crop"
},

{
id: 54,
title: "Elite District Billboard",
location: "Kunjirwadi",
type: "Hoarding",
price: 45000,
duration: "month",
reach: "1.5M+ impressions",
rating: 4.1,
verified: true,
image: "https://images.unsplash.com/photo-1545558014-8692077e9b5c?w=800&h=600&fit=crop"
},

{
id: 55,
title: "Vision Corridor Billboard",
location: "Kunjirwadi Chowk",
type: "Hoarding",
price: 25000,
duration: "month",
reach: "1.5M+ impressions",
rating: 4.3,
verified: true,
image: "https://images.unsplash.com/photo-1545558014-8692077e9b5c?w=800&h=600&fit=crop"
},

{
id: 56,
title: "Elite Arcade Digital Screen",
location: "Kunthe Chowk",
type: "Hoarding",
price: 180000,
duration: "month",
reach: "1.5M+ impressions",
rating: 3.9,
verified: true,
image: "https://images.unsplash.com/photo-1545558014-8692077e9b5c?w=800&h=600&fit=crop"
},

{
id: 57,
title: "Fusion District Outdoor Panel",
location: "Laxminarayan Chowk",
type: "Hoarding",
price: 150000,
duration: "month",
reach: "1.5M+ impressions",
rating: 4.4,
verified: true,
image: "https://images.unsplash.com/photo-1545558014-8692077e9b5c?w=800&h=600&fit=crop"
},

{
id: 58,
title: "Urban Hub LED Display",
location: "Laxmi Road",
type: "Hoarding",
price: 200000,
duration: "month",
reach: "1.5M+ impressions",
rating: 4,
verified: true,
image: "https://images.unsplash.com/photo-1545558014-8692077e9b5c?w=800&h=600&fit=crop"
},

{
id: 59,
title: "Dynamic Boulevard Media Wall",
location: "Lohgaon Road",
type: "Hoarding",
price: 45000,
duration: "month",
reach: "1.5M+ impressions",
rating: 4.4,
verified: true,
image: "https://images.unsplash.com/photo-1545558014-8692077e9b5c?w=800&h=600&fit=crop"
},

{
id: 60,
title: "Smart Street LED Display",
location: "Lonitollnaka",
type: "Hoarding",
price: 75000,
duration: "month",
reach: "1.5M+ impressions",
rating: 4.6,
verified: true,
image: "https://images.unsplash.com/photo-1545558014-8692077e9b5c?w=800&h=600&fit=crop"
},

{
id: 61,
title: "Zenith Ringway Transit Display",
location: "Lullanagar",
type: "Hoarding",
price: 200000,
duration: "month",
reach: "1.5M+ impressions",
rating: 3.9,
verified: true,
image: "https://images.unsplash.com/photo-1545558014-8692077e9b5c?w=800&h=600&fit=crop"
},

{
id: 62,
title: "Vertex Center Hoarding",
location: "Magarpattabridge",
type: "Hoarding",
price: 100000,
duration: "month",
reach: "1.5M+ impressions",
rating: 4.3,
verified: true,
image: "https://images.unsplash.com/photo-1545558014-8692077e9b5c?w=800&h=600&fit=crop"
},

{
id: 63,
title: "Crystal Corridor Transit Display",
location: "Manjari Phata",
type: "Hoarding",
price: 55000,
duration: "month",
reach: "1.5M+ impressions",
rating: 4.6,
verified: true,
image: "https://images.unsplash.com/photo-1545558014-8692077e9b5c?w=800&h=600&fit=crop"
},

{
id: 64,
title: "Pioneer Circle Media Wall",
location: "Marunje",
type: "Hoarding",
price: 35000,
duration: "month",
reach: "1.5M+ impressions",
rating: 4.3,
verified: true,
image: "https://images.unsplash.com/photo-1545558014-8692077e9b5c?w=800&h=600&fit=crop"
},

{
id: 65,
title: "Vertex Skybridge Advertising Board",
location: "Marunje Road",
type: "Hoarding",
price: 35000,
duration: "month",
reach: "1.5M+ impressions",
rating: 3.9,
verified: true,
image: "https://images.unsplash.com/photo-1545558014-8692077e9b5c?w=800&h=600&fit=crop"
},

{
id: 66,
title: "Metro Square Media Wall",
location: "M College",
type: "Hoarding",
price: 70000,
duration: "month",
reach: "1.5M+ impressions",
rating: 4.4,
verified: true,
image: "https://images.unsplash.com/photo-1545558014-8692077e9b5c?w=800&h=600&fit=crop"
},

{
id: 67,
title: "Prime Boulevard Transit Display",
location: "Mhatrebridge",
type: "Hoarding",
price: 95000,
duration: "month",
reach: "1.5M+ impressions",
rating: 4.5,
verified: true,
image: "https://images.unsplash.com/photo-1545558014-8692077e9b5c?w=800&h=600&fit=crop"
},

{
id: 68,
title: "Fusion Transit Point LED Display",
location: "Moze College",
type: "Hoarding",
price: 70000,
duration: "month",
reach: "1.5M+ impressions",
rating: 4.4,
verified: true,
image: "https://images.unsplash.com/photo-1545558014-8692077e9b5c?w=800&h=600&fit=crop"
},

{
id: 69,
title: "Crystal Complex Hoarding",
location: "Mundhwa",
type: "Hoarding",
price: 100000,
duration: "month",
reach: "1.5M+ impressions",
rating: 4.8,
verified: true,
image: "https://images.unsplash.com/photo-1545558014-8692077e9b5c?w=800&h=600&fit=crop"
},

{
id: 70,
title: "Zenith Boulevard Outdoor Panel",
location: "Nagar Road",
type: "Hoarding",
price: 45000,
duration: "month",
reach: "1.5M+ impressions",
rating: 4.4,
verified: true,
image: "https://images.unsplash.com/photo-1545558014-8692077e9b5c?w=800&h=600&fit=crop"
},

{
id: 71,
title: "Pioneer Avenue Billboard",
location: "Nalstop Chowk",
type: "Hoarding",
price: 180000,
duration: "month",
reach: "1.5M+ impressions",
rating: 4.8,
verified: true,
image: "https://images.unsplash.com/photo-1545558014-8692077e9b5c?w=800&h=600&fit=crop"
},

{
id: 72,
title: "Aura Plaza Branding Spot",
location: "Nandedphata",
type: "Hoarding",
price: 65000,
duration: "month",
reach: "1.5M+ impressions",
rating: 4,
verified: true,
image: "https://images.unsplash.com/photo-1545558014-8692077e9b5c?w=800&h=600&fit=crop"
},

{
id: 73,
title: "Vertex Market LED Billboard",
location: "Nibm Road",
type: "Hoarding",
price: 150000,
duration: "month",
reach: "1.5M+ impressions",
rating: 4,
verified: true,
image: "https://images.unsplash.com/photo-1545558014-8692077e9b5c?w=800&h=600&fit=crop"
},

{
id: 74,
title: "Aura Skybridge Transit Display",
location: "Outgate",
type: "Hoarding",
price: 45000,
duration: "month",
reach: "1.5M+ impressions",
rating: 4.7,
verified: true,
image: "https://images.unsplash.com/photo-1545558014-8692077e9b5c?w=800&h=600&fit=crop"
},

{
id: 75,
title: "Golden Complex Outdoor Panel",
location: "Pancardclub",
type: "Hoarding",
price: 85000,
duration: "month",
reach: "1.5M+ impressions",
rating: 4.2,
verified: true,
image: "https://images.unsplash.com/photo-1545558014-8692077e9b5c?w=800&h=600&fit=crop"
},

{
id: 76,
title: "Iconic Junction LED Billboard",
location: "Paud Road",
type: "Hoarding",
price: 65000,
duration: "month",
reach: "1.5M+ impressions",
rating: 4,
verified: true,
image: "https://images.unsplash.com/photo-1545558014-8692077e9b5c?w=800&h=600&fit=crop"
},

{
id: 77,
title: "Infinity Circle Billboard",
location: "Viman Nagar Corner Near Maruti Showroom",
type: "Hoarding",
price: 5775,
duration: "month",
reach: "600K+ impressions",
rating: 4.8,
verified: true,
image: "https://images.unsplash.com/photo-1545558014-8692077e9b5c?w=800&h=600&fit=crop"
},

{
id: 78,
title: "Platinum Center Outdoor Panel",
location: "Opposite St Mira College",
type: "Hoarding",
price: 5250,
duration: "month",
reach: "600K+ impressions",
rating: 4.2,
verified: true,
image: "https://images.unsplash.com/photo-1545558014-8692077e9b5c?w=800&h=600&fit=crop"
},

{
id: 79,
title: "Nova Connector Outdoor Panel",
location: "Baner Road",
type: "Hoarding",
price: 4725,
duration: "month",
reach: "600K+ impressions",
rating: 4.6,
verified: true,
image: "https://images.unsplash.com/photo-1545558014-8692077e9b5c?w=800&h=600&fit=crop"
},

{
id: 80,
title: "Platinum Lane Bus Shelter Ad",
location: "Camp Road",
type: "Hoarding",
price: 8925,
duration: "month",
reach: "600K+ impressions",
rating: 4.6,
verified: true,
image: "https://images.unsplash.com/photo-1545558014-8692077e9b5c?w=800&h=600&fit=crop"
},

{
id: 81,
title: "Platinum Circle Advertising Board",
location: "Baner Road",
type: "Hoarding",
price: 6300,
duration: "month",
reach: "600K+ impressions",
rating: 4.8,
verified: true,
image: "https://images.unsplash.com/photo-1545558014-8692077e9b5c?w=800&h=600&fit=crop"
},

{
id: 82,
title: "Iconic Corridor Bus Shelter Ad",
location: "Ganpati Chowk",
type: "Hoarding",
price: 4725,
duration: "month",
reach: "600K+ impressions",
rating: 4.5,
verified: true,
image: "https://images.unsplash.com/photo-1545558014-8692077e9b5c?w=800&h=600&fit=crop"
},

{
id: 83,
title: "Magnum Connector Digital Screen",
location: "Baner Road",
type: "Hoarding",
price: 6300,
duration: "month",
reach: "600K+ impressions",
rating: 4.6,
verified: true,
image: "https://images.unsplash.com/photo-1545558014-8692077e9b5c?w=800&h=600&fit=crop"
},

{
id: 84,
title: "Metro Arcade Transit Display",
location: "Near Magarpatta City",
type: "Hoarding",
price: 6825,
duration: "month",
reach: "600K+ impressions",
rating: 4.2,
verified: true,
image: "https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?w=800&h=600&fit=crop"
},

{
id: 85,
title: "Metro Lane Hoarding",
location: "Koregaon Park North Main Road Bhairoba Pumping Station",
type: "Hoarding",
price: 4725,
duration: "month",
reach: "600K+ impressions",
rating: 4.1,
verified: true,
image: "https://images.unsplash.com/photo-1545558014-8692077e9b5c?w=800&h=600&fit=crop"
},

{
id: 86,
title: "Pulse Square Billboard",
location: "Suryamukhi Mandir Near Hotel Brookside Viman Naagr",
type: "Hoarding",
price: 5775,
duration: "month",
reach: "600K+ impressions",
rating: 4.8,
verified: true,
image: "https://images.unsplash.com/photo-1545558014-8692077e9b5c?w=800&h=600&fit=crop"
},

{
id: 87,
title: "Dynamic Transit Point Hoarding",
location: "Opposite Seasons Mall",
type: "Hoarding",
price: 04 X 12,
duration: "9975",
reach: "month",
rating: 600K+ impressions,
verified: true,
image: "https://images.unsplash.com/photo-1545558014-8692077e9b5c?w=800&h=600&fit=crop"
},

{
id: 88,
title: "Metro Transit Point Branding Spot",
location: "Baner-Balewadi Rd. - Opp Symantech",
type: "Hoarding",
price: 8400,
duration: "month",
reach: "600K+ impressions",
rating: 4.9,
verified: true,
image: "https://images.unsplash.com/photo-1545558014-8692077e9b5c?w=800&h=600&fit=crop"
},

{
id: 89,
title: "Summit Street Transit Display",
location: "Baner Road",
type: "Hoarding",
price: 7875,
duration: "month",
reach: "600K+ impressions",
rating: 4.5,
verified: true,
image: "https://images.unsplash.com/photo-1545558014-8692077e9b5c?w=800&h=600&fit=crop"
},

{
id: 90,
title: "PulsePoint District Bus Shelter Ad",
location: "Opposite Phoenix Mall",
type: "Hoarding",
price: 5250,
duration: "month",
reach: "600K+ impressions",
rating: 4.5,
verified: true,
image: "https://images.unsplash.com/photo-1545558014-8692077e9b5c?w=800&h=600&fit=crop"
},

{
id: 91,
title: "Magnum Park LED Display",
location: "Near Inorbit Mall",
type: "Hoarding",
price: 6300,
duration: "month",
reach: "600K+ impressions",
rating: 3.9,
verified: true,
image: "https://images.unsplash.com/photo-1545558014-8692077e9b5c?w=800&h=600&fit=crop"
},

{
id: 92,
title: "Velocity Avenue Advertising Board",
location: "R.M.D. College",
type: "Hoarding",
price: 4725,
duration: "month",
reach: "600K+ impressions",
rating: 4.8,
verified: true,
image: "https://images.unsplash.com/photo-1545558014-8692077e9b5c?w=800&h=600&fit=crop"
},

{
id: 93,
title: "Metro Hub LED Display",
location: "Near Nagarwala School",
type: "Hoarding",
price: 04 X 12,
duration: "5250",
reach: "month",
rating: 600K+ impressions,
verified: true,
image: "https://images.unsplash.com/photo-1545558014-8692077e9b5c?w=800&h=600&fit=crop"
},

{
id: 94,
title: "Velocity Corridor Bus Shelter Ad",
location: "Pune-Station Road.- Os District Collector Office",
type: "Hoarding",
price: 8400,
duration: "month",
reach: "600K+ impressions",
rating: 4.4,
verified: true,
image: "https://images.unsplash.com/photo-1545558014-8692077e9b5c?w=800&h=600&fit=crop"
},

{
id: 95,
title: "Golden Corridor Promo Display",
location: "Dengale Bridge Babal Phata",
type: "Hoarding",
price: 4725,
duration: "month",
reach: "600K+ impressions",
rating: 4.2,
verified: true,
image: "https://images.unsplash.com/photo-1545558014-8692077e9b5c?w=800&h=600&fit=crop"
},

{
id: 96,
title: "Strategic Center Branding Spot",
location: "Baner Road",
type: "Hoarding",
price: 04 X 12,
duration: "7875",
reach: "month",
rating: 600K+ impressions,
verified: true,
image: "https://images.unsplash.com/photo-1545558014-8692077e9b5c?w=800&h=600&fit=crop"
},

{
id: 97,
title: "Infinity Plaza Transit Display",
location: "Sheetal Petrol Pump",
type: "Hoarding",
price: 04 X 12,
duration: "4725",
reach: "month",
rating: 600K+ impressions,
verified: true,
image: "https://images.unsplash.com/photo-1545558014-8692077e9b5c?w=800&h=600&fit=crop"
},

{
id: 98,
title: "Strategic Transit Point Hoarding",
location: "Paud Phata Opposite Jog Classe",
type: "Hoarding",
price: 8.08 X 2.25,
duration: "6300",
reach: "month",
rating: 600K+ impressions,
verified: true,
image: "https://images.unsplash.com/photo-1545558014-8692077e9b5c?w=800&h=600&fit=crop"
},

{
id: 99,
title: "Vibrant Market Advertising Board",
location: "Pune City",
type: "Hoarding",
price: 1000000,
duration: "month",
reach: "1.5M+ impressions",
rating: 3.8,
verified: true,
image: "https://images.unsplash.com/photo-1545558014-8692077e9b5c?w=800&h=600&fit=crop"
},

{
id: 100,
title: "Velocity Corridor Digital Screen",
location: "Pune City",
type: "Hoarding",
price: 500000,
duration: "month",
reach: "1.5M+ impressions",
rating: 4.5,
verified: true,
image: "https://images.unsplash.com/photo-1545558014-8692077e9b5c?w=800&h=600&fit=crop"
},

{
id: 101,
title: "Pioneer Street Billboard",
location: "Pune City",
type: "Hoarding",
price: 470000,
duration: "month",
reach: "1.5M+ impressions",
rating: 4.2,
verified: true,
image: "https://images.unsplash.com/photo-1545558014-8692077e9b5c?w=800&h=600&fit=crop"
},

{
id: 102,
title: "Prime Circle Transit Display",
location: "Pune City",
type: "Hoarding",
price: 700000,
duration: "month",
reach: "1.5M+ impressions",
rating: 4.4,
verified: true,
image: "https://images.unsplash.com/photo-1545558014-8692077e9b5c?w=800&h=600&fit=crop"
},

{
id: 103,
title: "Catalyst Skybridge Digital Screen",
location: "Pune City",
type: "Hoarding",
price: 750,
duration: "month",
reach: "50K+ impressions",
rating: 4.8,
verified: true,
image: "https://images.unsplash.com/photo-1545558014-8692077e9b5c?w=800&h=600&fit=crop"
},

{
id: 104,
title: "Iconic Hub Media Wall",
location: "Pune City",
type: "Hoarding",
price: 750,
duration: "month",
reach: "50K+ impressions",
rating: 4.2,
verified: true,
image: "https://images.unsplash.com/photo-1545558014-8692077e9b5c?w=800&h=600&fit=crop"
},

{
id: 105,
title: "Grand Street LED Billboard",
location: "Pune City",
type: "Hoarding",
price: 680,
duration: "month",
reach: "50K+ impressions",
rating: 4.8,
verified: true,
image: "https://images.unsplash.com/photo-1545558014-8692077e9b5c?w=800&h=600&fit=crop"
},

{
id: 106,
title: "Silverline Gateway Billboard",
location: "Pune City",
type: "Hoarding",
price: 700,
duration: "month",
reach: "50K+ impressions",
rating: 4.5,
verified: true,
image: "https://images.unsplash.com/photo-1545558014-8692077e9b5c?w=800&h=600&fit=crop"
},

{
id: 107,
title: "Metro Connector Outdoor Panel",
location: "Pune City",
type: "Hoarding",
price: 800,
duration: "month",
reach: "50K+ impressions",
rating: 3.8,
verified: true,
image: "https://images.unsplash.com/photo-1545558014-8692077e9b5c?w=800&h=600&fit=crop"
},

{
id: 108,
title: "Metro Highway Bus Shelter Ad",
location: "Kunthe Chowk",
type: "Hoarding",
price: 6088,
duration: "month",
reach: "1.5M+ impressions",
rating: 4.8,
verified: true,
image: "https://images.unsplash.com/photo-1545558014-8692077e9b5c?w=800&h=600&fit=crop"
},

{
id: 109,
title: "Vibrant Highway Hoarding",
location: "Kinarahotel",
type: "Hoarding",
price: 44905,
duration: "month",
reach: "1.5M+ impressions",
rating: 4.6,
verified: true,
image: "https://images.unsplash.com/photo-1545558014-8692077e9b5c?w=800&h=600&fit=crop"
},

{
id: 110,
title: "Orbit Arcade Digital Screen",
location: "Campmg Road - copy 110",
type: "Hoarding",
price: 307868,
duration: "month",
reach: "1.5M+ impressions",
rating: 4.9,
verified: true,
image: "https://images.unsplash.com/photo-1545558014-8692077e9b5c?w=800&h=600&fit=crop"
},

{
id: 111,
title: "Infinity Hub Advertising Board",
location: "Kunthe Chowk - copy 111",
type: "Hoarding",
price: 180587,
duration: "month",
reach: "1.5M+ impressions",
rating: 4,
verified: true,
image: "https://images.unsplash.com/photo-1545558014-8692077e9b5c?w=800&h=600&fit=crop"
},

{
id: 112,
title: "Smart Hub Media Wall",
location: "Paud Road",
type: "Hoarding",
price: 4790,
duration: "month",
reach: "50K+ impressions",
rating: 4,
verified: true,
image: "https://images.unsplash.com/photo-1545558014-8692077e9b5c?w=800&h=600&fit=crop"
},

{
id: 113,
title: "Aura Lane Media Wall",
location: "Nagar Road",
type: "Hoarding",
price: 458238,
duration: "month",
reach: "50K+ impressions",
rating: 4.8,
verified: true,
image: "https://images.unsplash.com/photo-1545558014-8692077e9b5c?w=800&h=600&fit=crop"
},

{
id: 114,
title: "Platinum Transit Point Promo Display",
location: "Mundhwa",
type: "Hoarding",
price: 170679,
duration: "month",
reach: "1.5M+ impressions",
rating: 4.6,
verified: true,
image: "https://images.unsplash.com/photo-1545558014-8692077e9b5c?w=800&h=600&fit=crop"
},

{
id: 115,
title: "Infinity Boulevard Hoarding",
location: "Magarpattabridge",
type: "Hoarding",
price: 52546,
duration: "month",
reach: "600K+ impressions",
rating: 3.9,
verified: true,
image: "https://images.unsplash.com/photo-1545558014-8692077e9b5c?w=800&h=600&fit=crop"
},

{
id: 116,
title: "Nova Metro Link Digital Screen",
location: "Aundh",
type: "Hoarding",
price: 26339,
duration: "month",
reach: "50K+ impressions",
rating: 4.6,
verified: true,
image: "https://images.unsplash.com/photo-1545558014-8692077e9b5c?w=800&h=600&fit=crop"
},

{
id: 117,
title: "Elite Square Transit Display",
location: "Dhanukar Colony - copy 117",
type: "Hoarding",
price: 209758,
duration: "month",
reach: "1.5M+ impressions",
rating: 4.6,
verified: true,
image: "https://images.unsplash.com/photo-1545558014-8692077e9b5c?w=800&h=600&fit=crop"
},

{
id: 118,
title: "Silverline Connector Promo Display",
location: "Hinjawadi",
type: "Hoarding",
price: 52805,
duration: "month",
reach: "1.5M+ impressions",
rating: 4.8,
verified: true,
image: "https://images.unsplash.com/photo-1545558014-8692077e9b5c?w=800&h=600&fit=crop"
},

{
id: 119,
title: "Edge Circle Digital Screen",
location: "Dengale Bridge Babal Phata",
type: "Hoarding",
price: 97594,
duration: "month",
reach: "1.5M+ impressions",
rating: 4.6,
verified: true,
image: "https://images.unsplash.com/photo-1545558014-8692077e9b5c?w=800&h=600&fit=crop"
},

{
id: 120,
title: "PulsePoint Boulevard Media Wall",
location: "Cell Petrol Pump - copy 120",
type: "Hoarding",
price: 46752,
duration: "month",
reach: "50K+ impressions",
rating: 3.9,
verified: true,
image: "https://images.unsplash.com/photo-1545558014-8692077e9b5c?w=800&h=600&fit=crop"
},

{
id: 121,
title: "Infinity Skybridge Hoarding",
location: "Ghotawade Road",
type: "Hoarding",
price: 984271,
duration: "month",
reach: "600K+ impressions",
rating: 3.8,
verified: true,
image: "https://images.unsplash.com/photo-1545558014-8692077e9b5c?w=800&h=600&fit=crop"
},

{
id: 122,
title: "Aura Highway Transit Display",
location: "Dattawadi",
type: "Hoarding",
price: 34966,
duration: "month",
reach: "1.5M+ impressions",
rating: 3.8,
verified: true,
image: "https://images.unsplash.com/photo-1545558014-8692077e9b5c?w=800&h=600&fit=crop"
},

{
id: 123,
title: "Fusion Gateway Advertising Board",
location: "Khadakwasla",
type: "Hoarding",
price: 69884,
duration: "month",
reach: "1.5M+ impressions",
rating: 3.8,
verified: true,
image: "https://images.unsplash.com/photo-1545558014-8692077e9b5c?w=800&h=600&fit=crop"
},

{
id: 124,
title: "Orbit Gateway Digital Screen",
location: "Hinjawadi",
type: "Hoarding",
price: 73861,
duration: "month",
reach: "1.5M+ impressions",
rating: 4.1,
verified: true,
image: "https://images.unsplash.com/photo-1545558014-8692077e9b5c?w=800&h=600&fit=crop"
},

{
id: 125,
title: "Vision Complex Digital Screen",
location: "Near Inorbit Mall",
type: "Hoarding",
price: 94213,
duration: "month",
reach: "1.5M+ impressions",
rating: 4.7,
verified: true,
image: "https://images.unsplash.com/photo-1545558014-8692077e9b5c?w=800&h=600&fit=crop"
},

{
id: 126,
title: "Fusion Arcade Transit Display",
location: "Opposite Seasons Mall",
type: "Hoarding",
price: 20 X 20 - copy 126,
duration: "209316",
reach: "month",
rating: 50K+ impressions,
verified: true,
image: "https://images.unsplash.com/photo-1545558014-8692077e9b5c?w=800&h=600&fit=crop"
},

{
id: 127,
title: "Iconic Street Advertising Board",
location: "Bhugaon",
type: "Hoarding",
price: 89503,
duration: "month",
reach: "50K+ impressions",
rating: 4.4,
verified: true,
image: "https://images.unsplash.com/photo-1545558014-8692077e9b5c?w=800&h=600&fit=crop"
},

{
id: 128,
title: "Pulse Circle Bus Shelter Ad",
location: "Campeast Street - copy 128",
type: "Hoarding",
price: 238727,
duration: "month",
reach: "1.5M+ impressions",
rating: 4.7,
verified: true,
image: "https://images.unsplash.com/photo-1545558014-8692077e9b5c?w=800&h=600&fit=crop"
},

{
id: 129,
title: "Aura Hub Hoarding",
location: "Garware College",
type: "Hoarding",
price: 90042,
duration: "month",
reach: "1.5M+ impressions",
rating: 3.9,
verified: true,
image: "https://images.unsplash.com/photo-1545558014-8692077e9b5c?w=800&h=600&fit=crop"
},

{
id: 130,
title: "Summit Plaza Hoarding",
location: "Hinjawadi",
type: "Hoarding",
price: 92021,
duration: "month",
reach: "50K+ impressions",
rating: 4.1,
verified: true,
image: "https://images.unsplash.com/photo-1545558014-8692077e9b5c?w=800&h=600&fit=crop"
},

{
id: 131,
title: "Elite Metro Link Digital Screen",
location: "Kunjirwadi - copy 131",
type: "Hoarding",
price: 43169,
duration: "month",
reach: "50K+ impressions",
rating: 4.4,
verified: true,
image: "https://images.unsplash.com/photo-1545558014-8692077e9b5c?w=800&h=600&fit=crop"
},

{
id: 132,
title: "Galaxy Connector Digital Screen",
location: "Dhanukar Colony",
type: "Hoarding",
price: 44404,
duration: "month",
reach: "50K+ impressions",
rating: 4.9,
verified: true,
image: "https://images.unsplash.com/photo-1545558014-8692077e9b5c?w=800&h=600&fit=crop"
},

{
id: 133,
title: "Velocity Circle Promo Display",
location: "Near Inorbit Mall",
type: "Hoarding",
price: 163509,
duration: "month",
reach: "1.5M+ impressions",
rating: 4.4,
verified: true,
image: "https://images.unsplash.com/photo-1545558014-8692077e9b5c?w=800&h=600&fit=crop"
},

{
id: 134,
title: "Edge Boulevard Promo Display",
location: "Opposite Phoenix Mall - copy 134",
type: "Hoarding",
price: 5481,
duration: "month",
reach: "600K+ impressions",
rating: 3.8,
verified: true,
image: "https://images.unsplash.com/photo-1545558014-8692077e9b5c?w=800&h=600&fit=crop"
},

{
id: 135,
title: "Smart Market Branding Spot",
location: "Ghotawade Road",
type: "Hoarding",
price: 71374,
duration: "month",
reach: "1.5M+ impressions",
rating: 4.7,
verified: true,
image: "https://images.unsplash.com/photo-1545558014-8692077e9b5c?w=800&h=600&fit=crop"
},

{
id: 136,
title: "Vertex Avenue Billboard",
location: "Nalstop Chowk - copy 136",
type: "Hoarding",
price: 191066,
duration: "month",
reach: "50K+ impressions",
rating: 4.1,
verified: true,
image: "https://images.unsplash.com/photo-1545558014-8692077e9b5c?w=800&h=600&fit=crop"
},

{
id: 137,
title: "Urban Complex Advertising Board",
location: "M College - copy 137",
type: "Hoarding",
price: 71954,
duration: "month",
reach: "1.5M+ impressions",
rating: 4.7,
verified: true,
image: "https://images.unsplash.com/photo-1545558014-8692077e9b5c?w=800&h=600&fit=crop"
},

{
id: 138,
title: "Nova District Media Wall",
location: "Opposite St Mira College",
type: "Hoarding",
price: 916036,
duration: "month",
reach: "600K+ impressions",
rating: 4.2,
verified: true,
image: "https://images.unsplash.com/photo-1545558014-8692077e9b5c?w=800&h=600&fit=crop"
},

{
id: 139,
title: "Dynamic Square Promo Display",
location: "Mundhwa",
type: "Hoarding",
price: 63495,
duration: "month",
reach: "1.5M+ impressions",
rating: 4.7,
verified: true,
image: "https://images.unsplash.com/photo-1545558014-8692077e9b5c?w=800&h=600&fit=crop"
},

{
id: 140,
title: "Prime Complex Digital Screen",
location: "Alka Chowk - copy 140",
type: "Hoarding",
price: 152318,
duration: "month",
reach: "1.5M+ impressions",
rating: 4.6,
verified: true,
image: "https://images.unsplash.com/photo-1545558014-8692077e9b5c?w=800&h=600&fit=crop"
},

{
id: 141,
title: "Vertex Lane Digital Screen",
location: "Baner Street",
type: "Hoarding",
price: 212139,
duration: "month",
reach: "1.5M+ impressions",
rating: 4.4,
verified: true,
image: "https://images.unsplash.com/photo-1545558014-8692077e9b5c?w=800&h=600&fit=crop"
},

{
id: 142,
title: "Zenith Square Advertising Board",
location: "Laxmi Road",
type: "Hoarding",
price: 4926,
duration: "month",
reach: "600K+ impressions",
rating: 4,
verified: true,
image: "https://images.unsplash.com/photo-1545558014-8692077e9b5c?w=800&h=600&fit=crop"
},

{
id: 143,
title: "Strategic Park Media Wall",
location: "Baner Roadside",
type: "Hoarding",
price: 35126,
duration: "month",
reach: "1.5M+ impressions",
rating: 3.9,
verified: true,
image: "https://images.unsplash.com/photo-1545558014-8692077e9b5c?w=800&h=600&fit=crop"
},

{
id: 144,
title: "Vision Highway Transit Display",
location: "Dhanukarcolony",
type: "Hoarding",
price: 65293,
duration: "month",
reach: "50K+ impressions",
rating: 3.9,
verified: true,
image: "https://images.unsplash.com/photo-1545558014-8692077e9b5c?w=800&h=600&fit=crop"
},

{
id: 145,
title: "Skyline Skybridge Digital Screen",
location: "Hande Wadi Road",
type: "Hoarding",
price: 69657,
duration: "month",
reach: "50K+ impressions",
rating: 3.8,
verified: true,
image: "https://images.unsplash.com/photo-1545558014-8692077e9b5c?w=800&h=600&fit=crop"
},

{
id: 146,
title: "Fusion Terminal Advertising Board",
location: "Kunjirwadi",
type: "Hoarding",
price: 6236,
duration: "month",
reach: "600K+ impressions",
rating: 3.9,
verified: true,
image: "https://images.unsplash.com/photo-1545558014-8692077e9b5c?w=800&h=600&fit=crop"
},

{
id: 147,
title: "Prime Skybridge Billboard",
location: "Near Magarpatta City",
type: "Hoarding",
price: 81358,
duration: "month",
reach: "1.5M+ impressions",
rating: 4,
verified: true,
image: "https://images.unsplash.com/photo-1545558014-8692077e9b5c?w=800&h=600&fit=crop"
},

{
id: 148,
title: "NextGen Boulevard Branding Spot",
location: "Campmg Road",
type: "Hoarding",
price: 117577,
duration: "month",
reach: "1.5M+ impressions",
rating: 4.6,
verified: true,
image: "https://images.unsplash.com/photo-1545558014-8692077e9b5c?w=800&h=600&fit=crop"
},

{
id: 149,
title: "Skyline Park Hoarding",
location: "M College",
type: "Hoarding",
price: 68723,
duration: "month",
reach: "1.5M+ impressions",
rating: 4.4,
verified: true,
image: "https://images.unsplash.com/photo-1545558014-8692077e9b5c?w=800&h=600&fit=crop"
},

{
id: 150,
title: "NextGen Lane Hoarding",
location: "Kunjirwadi",
type: "Hoarding",
price: 461715,
duration: "month",
reach: "600K+ impressions",
rating: 3.8,
verified: true,
image: "https://images.unsplash.com/photo-1545558014-8692077e9b5c?w=800&h=600&fit=crop"
},

{
id: 151,
title: "PulsePoint Connector Bus Shelter Ad",
location: "Pune City - copy 151",
type: "Hoarding",
price: 1032337,
duration: "month",
reach: "1.5M+ impressions",
rating: 3.9,
verified: true,
image: "https://images.unsplash.com/photo-1545558014-8692077e9b5c?w=800&h=600&fit=crop"
},

{
id: 152,
title: "Iconic Connector Media Wall",
location: "Bundgarden",
type: "Hoarding",
price: 86241,
duration: "month",
reach: "50K+ impressions",
rating: 4.9,
verified: true,
image: "https://images.unsplash.com/photo-1545558014-8692077e9b5c?w=800&h=600&fit=crop"
},

{
id: 153,
title: "NextGen Plaza Outdoor Panel",
location: "Khadakwasla - copy 153",
type: "Hoarding",
price: 70834,
duration: "month",
reach: "50K+ impressions",
rating: 4.4,
verified: true,
image: "https://images.unsplash.com/photo-1545558014-8692077e9b5c?w=800&h=600&fit=crop"
},

{
id: 154,
title: "Orbit Park Digital Screen",
location: "Kalyanjewellers",
type: "Hoarding",
price: 167289,
duration: "month",
reach: "1.5M+ impressions",
rating: 4,
verified: true,
image: "https://images.unsplash.com/photo-1545558014-8692077e9b5c?w=800&h=600&fit=crop"
},

{
id: 155,
title: "Elite District Digital Screen",
location: "Ganpati Chowk - copy 155",
type: "Hoarding",
price: 5078,
duration: "month",
reach: "600K+ impressions",
rating: 4.1,
verified: true,
image: "https://images.unsplash.com/photo-1545558014-8692077e9b5c?w=800&h=600&fit=crop"
},

{
id: 156,
title: "Grand Gateway Bus Shelter Ad",
location: "Fakrihills - copy 156",
type: "Hoarding",
price: 213924,
duration: "month",
reach: "1.5M+ impressions",
rating: 4.6,
verified: true,
image: "https://images.unsplash.com/photo-1545558014-8692077e9b5c?w=800&h=600&fit=crop"
},

{
id: 157,
title: "Grand District Hoarding",
location: "Bhugaon Road",
type: "Hoarding",
price: 40597,
duration: "month",
reach: "600K+ impressions",
rating: 4,
verified: true,
image: "https://images.unsplash.com/photo-1545558014-8692077e9b5c?w=800&h=600&fit=crop"
},

{
id: 158,
title: "Zenith Metro Link Media Wall",
location: "Near Magarpatta City",
type: "Hoarding",
price: 68202,
duration: "month",
reach: "600K+ impressions",
rating: 4.4,
verified: true,
image: "https://images.unsplash.com/photo-1545558014-8692077e9b5c?w=800&h=600&fit=crop"
},

{
id: 159,
title: "Infinity Skybridge LED Display",
location: "Dengale Bridge Babal Phata",
type: "Hoarding",
price: 64960,
duration: "month",
reach: "600K+ impressions",
rating: 4.9,
verified: true,
image: "https://images.unsplash.com/photo-1545558014-8692077e9b5c?w=800&h=600&fit=crop"
},

{
id: 160,
title: "Summit Market Transit Display",
location: "Opposite Seasons Mall",
type: "Hoarding",
price: 50 X 30,
duration: "107914",
reach: "month",
rating: 600K+ impressions,
verified: true,
image: "https://images.unsplash.com/photo-1545558014-8692077e9b5c?w=800&h=600&fit=crop"
},

{
id: 161,
title: "Crystal Connector Transit Display",
location: "Daund Wakhari",
type: "Hoarding",
price: 138929,
duration: "month",
reach: "1.5M+ impressions",
rating: 4.1,
verified: true,
image: "https://images.unsplash.com/photo-1545558014-8692077e9b5c?w=800&h=600&fit=crop"
},

{
id: 162,
title: "Dynamic Metro Link Branding Spot",
location: "Bhugaon",
type: "Hoarding",
price: 33982,
duration: "month",
reach: "1.5M+ impressions",
rating: 4.3,
verified: true,
image: "https://images.unsplash.com/photo-1545558014-8692077e9b5c?w=800&h=600&fit=crop"
},

{
id: 163,
title: "Crystal Center Advertising Board",
location: "Bigbazzar Chowk",
type: "Hoarding",
price: 89109,
duration: "month",
reach: "600K+ impressions",
rating: 4.5,
verified: true,
image: "https://images.unsplash.com/photo-1545558014-8692077e9b5c?w=800&h=600&fit=crop"
},

{
id: 164,
title: "Aura Center Media Wall",
location: "Lohgaon Road",
type: "Hoarding",
price: 70428,
duration: "month",
reach: "1.5M+ impressions",
rating: 4.7,
verified: true,
image: "https://images.unsplash.com/photo-1545558014-8692077e9b5c?w=800&h=600&fit=crop"
},

{
id: 165,
title: "Silverline Center Transit Display",
location: "Viman Nagar Corner Near Maruti Showroom",
type: "Hoarding",
price: 4749,
duration: "month",
reach: "600K+ impressions",
rating: 4,
verified: true,
image: "https://images.unsplash.com/photo-1545558014-8692077e9b5c?w=800&h=600&fit=crop"
},

{
id: 166,
title: "Skyline Transit Point Branding Spot",
location: "Nibm Road",
type: "Hoarding",
price: 161388,
duration: "month",
reach: "50K+ impressions",
rating: 3.8,
verified: true,
image: "https://images.unsplash.com/photo-1545558014-8692077e9b5c?w=800&h=600&fit=crop"
},

{
id: 167,
title: "Vibrant Arcade Billboard",
location: "Kunjirwadi - copy 167",
type: "Hoarding",
price: 40625,
duration: "month",
reach: "600K+ impressions",
rating: 3.9,
verified: true,
image: "https://images.unsplash.com/photo-1545558014-8692077e9b5c?w=800&h=600&fit=crop"
},

{
id: 168,
title: "Catalyst District LED Billboard",
location: "Laxmi Road",
type: "Hoarding",
price: 8845,
duration: "month",
reach: "600K+ impressions",
rating: 4.3,
verified: true,
image: "https://images.unsplash.com/photo-1545558014-8692077e9b5c?w=800&h=600&fit=crop"
},

{
id: 169,
title: "Metro Junction Billboard",
location: "Cell Petrol Pump",
type: "Hoarding",
price: 73451,
duration: "month",
reach: "600K+ impressions",
rating: 4.5,
verified: true,
image: "https://images.unsplash.com/photo-1545558014-8692077e9b5c?w=800&h=600&fit=crop"
},

{
id: 170,
title: "Prime Street Media Wall",
location: "Karve Road",
type: "Hoarding",
price: 43536,
duration: "month",
reach: "1.5M+ impressions",
rating: 4.4,
verified: true,
image: "https://images.unsplash.com/photo-1545558014-8692077e9b5c?w=800&h=600&fit=crop"
},

{
id: 171,
title: "Dynamic Gateway Bus Shelter Ad",
location: "Daund Wakhari",
type: "Hoarding",
price: 4728,
duration: "month",
reach: "50K+ impressions",
rating: 4.1,
verified: true,
image: "https://images.unsplash.com/photo-1545558014-8692077e9b5c?w=800&h=600&fit=crop"
},

{
id: 172,
title: "Orbit Junction Hoarding",
location: "Bhugaon",
type: "Hoarding",
price: 127526,
duration: "month",
reach: "50K+ impressions",
rating: 4.9,
verified: true,
image: "https://images.unsplash.com/photo-1545558014-8692077e9b5c?w=800&h=600&fit=crop"
},

{
id: 173,
title: "Edge Boulevard Billboard",
location: "Bhookum",
type: "Hoarding",
price: 40518,
duration: "month",
reach: "600K+ impressions",
rating: 4.4,
verified: true,
image: "https://images.unsplash.com/photo-1545558014-8692077e9b5c?w=800&h=600&fit=crop"
},

{
id: 174,
title: "Golden Square Promo Display",
location: "Koregaonpark",
type: "Hoarding",
price: 48541,
duration: "month",
reach: "600K+ impressions",
rating: 4.2,
verified: true,
image: "https://images.unsplash.com/photo-1545558014-8692077e9b5c?w=800&h=600&fit=crop"
},

{
id: 175,
title: "Infinity Park Branding Spot",
location: "Chakan",
type: "Hoarding",
price: 103810,
duration: "month",
reach: "50K+ impressions",
rating: 4.4,
verified: true,
image: "https://images.unsplash.com/photo-1545558014-8692077e9b5c?w=800&h=600&fit=crop"
},

{
id: 176,
title: "Vertex Market Bus Shelter Ad",
location: "Laxmi Road - copy 176",
type: "Hoarding",
price: 209635,
duration: "month",
reach: "1.5M+ impressions",
rating: 4.6,
verified: true,
image: "https://images.unsplash.com/photo-1545558014-8692077e9b5c?w=800&h=600&fit=crop"
},

{
id: 177,
title: "Infinity Ringway Outdoor Panel",
location: "Baner Road Way - copy 177",
type: "Hoarding",
price: 99005,
duration: "month",
reach: "1.5M+ impressions",
rating: 4.5,
verified: true,
image: "https://images.unsplash.com/photo-1545558014-8692077e9b5c?w=800&h=600&fit=crop"
},

{
id: 178,
title: "Zenith District Advertising Board",
location: "Jyotihotel Chowk - copy 178",
type: "Hoarding",
price: 101555,
duration: "month",
reach: "600K+ impressions",
rating: 4.1,
verified: true,
image: "https://images.unsplash.com/photo-1545558014-8692077e9b5c?w=800&h=600&fit=crop"
},

{
id: 179,
title: "Elite Lane LED Display",
location: "Daund Wakhari - copy 179",
type: "Hoarding",
price: 34166,
duration: "month",
reach: "50K+ impressions",
rating: 3.9,
verified: true,
image: "https://images.unsplash.com/photo-1545558014-8692077e9b5c?w=800&h=600&fit=crop"
},

{
id: 180,
title: "Magnum Street Outdoor Panel",
location: "Ghotawade Road - copy 180",
type: "Hoarding",
price: 38008,
duration: "month",
reach: "1.5M+ impressions",
rating: 4.2,
verified: true,
image: "https://images.unsplash.com/photo-1545558014-8692077e9b5c?w=800&h=600&fit=crop"
},

{
id: 181,
title: "Edge Circle Promo Display",
location: "Baner Road",
type: "Hoarding",
price: 60 X 30,
duration: "8014",
reach: "month",
rating: 1.5M+ impressions,
verified: true,
image: "https://images.unsplash.com/photo-1545558014-8692077e9b5c?w=800&h=600&fit=crop"
},

{
id: 182,
title: "Magnum Boulevard LED Display",
location: "Bhugaon",
type: "Hoarding",
price: 4838,
duration: "month",
reach: "600K+ impressions",
rating: 4,
verified: true,
image: "https://images.unsplash.com/photo-1545558014-8692077e9b5c?w=800&h=600&fit=crop"
},

{
id: 183,
title: "Golden Connector Media Wall",
location: "Garware College",
type: "Hoarding",
price: 92227,
duration: "month",
reach: "1.5M+ impressions",
rating: 4.6,
verified: true,
image: "https://images.unsplash.com/photo-1545558014-8692077e9b5c?w=800&h=600&fit=crop"
},

{
id: 184,
title: "Catalyst Terminal Digital Screen",
location: "Outgate - copy 184",
type: "Hoarding",
price: 41740,
duration: "month",
reach: "50K+ impressions",
rating: 3.9,
verified: true,
image: "https://images.unsplash.com/photo-1545558014-8692077e9b5c?w=800&h=600&fit=crop"
},

{
id: 185,
title: "Strategic Highway Digital Screen",
location: "Laxmi Road",
type: "Hoarding",
price: 177894,
duration: "month",
reach: "600K+ impressions",
rating: 4.1,
verified: true,
image: "https://images.unsplash.com/photo-1545558014-8692077e9b5c?w=800&h=600&fit=crop"
},

{
id: 186,
title: "Prime Highway Digital Screen",
location: "Bhugaon",
type: "Hoarding",
price: 62516,
duration: "month",
reach: "50K+ impressions",
rating: 4.7,
verified: true,
image: "https://images.unsplash.com/photo-1545558014-8692077e9b5c?w=800&h=600&fit=crop"
},

{
id: 187,
title: "Aura Square Hoarding",
location: "Koregaonpark",
type: "Hoarding",
price: 42603,
duration: "month",
reach: "600K+ impressions",
rating: 4,
verified: true,
image: "https://images.unsplash.com/photo-1545558014-8692077e9b5c?w=800&h=600&fit=crop"
},

{
id: 188,
title: "Orbit Ringway Media Wall",
location: "Kothrud Road - copy 188",
type: "Hoarding",
price: 114421,
duration: "month",
reach: "1.5M+ impressions",
rating: 4.5,
verified: true,
image: "https://images.unsplash.com/photo-1545558014-8692077e9b5c?w=800&h=600&fit=crop"
},

{
id: 189,
title: "Crystal Street Billboard",
location: "Nandedphata",
type: "Hoarding",
price: 113043,
duration: "month",
reach: "1.5M+ impressions",
rating: 4.4,
verified: true,
image: "https://images.unsplash.com/photo-1545558014-8692077e9b5c?w=800&h=600&fit=crop"
},

{
id: 190,
title: "Crystal Street Outdoor Panel",
location: "Airport Road - copy 190",
type: "Hoarding",
price: 94309,
duration: "month",
reach: "600K+ impressions",
rating: 4.8,
verified: true,
image: "https://images.unsplash.com/photo-1545558014-8692077e9b5c?w=800&h=600&fit=crop"
},

{
id: 191,
title: "Skyline Market Hoarding",
location: "Opposite Seasons Mall",
type: "Hoarding",
price: 8.08 X 2.25,
duration: "59727",
reach: "month",
rating: 1.5M+ impressions,
verified: true,
image: "https://images.unsplash.com/photo-1545558014-8692077e9b5c?w=800&h=600&fit=crop"
},

{
id: 192,
title: "Smart District Hoarding",
location: "Kamshetgaon - copy 192",
type: "Hoarding",
price: 41631,
duration: "month",
reach: "1.5M+ impressions",
rating: 3.9,
verified: true,
image: "https://images.unsplash.com/photo-1545558014-8692077e9b5c?w=800&h=600&fit=crop"
},

{
id: 193,
title: "Aura Street Digital Screen",
location: "Campeast Street",
type: "Hoarding",
price: 6793,
duration: "month",
reach: "50K+ impressions",
rating: 4.6,
verified: true,
image: "https://images.unsplash.com/photo-1545558014-8692077e9b5c?w=800&h=600&fit=crop"
},

{
id: 194,
title: "Prime Corridor Branding Spot",
location: "Bishop School",
type: "Hoarding",
price: 60969,
duration: "month",
reach: "1.5M+ impressions",
rating: 4.6,
verified: true,
image: "https://images.unsplash.com/photo-1545558014-8692077e9b5c?w=800&h=600&fit=crop"
},

{
id: 195,
title: "Vibrant Park LED Billboard",
location: "Nibm Road",
type: "Hoarding",
price: 7445,
duration: "month",
reach: "600K+ impressions",
rating: 4.8,
verified: true,
image: "https://images.unsplash.com/photo-1545558014-8692077e9b5c?w=800&h=600&fit=crop"
},

{
id: 196,
title: "Pulse Terminal Bus Shelter Ad",
location: "Sheetal Petrol Pump",
type: "Hoarding",
price: 80 X 30,
duration: "69209",
reach: "month",
rating: 600K+ impressions,
verified: true,
image: "https://images.unsplash.com/photo-1545558014-8692077e9b5c?w=800&h=600&fit=crop"
},

{
id: 197,
title: "Skyline Connector LED Billboard",
location: "R.M.D. College",
type: "Hoarding",
price: 62828,
duration: "month",
reach: "600K+ impressions",
rating: 3.8,
verified: true,
image: "https://images.unsplash.com/photo-1545558014-8692077e9b5c?w=800&h=600&fit=crop"
},

{
id: 198,
title: "Galaxy Park Hoarding",
location: "Dengale Bridge Babal Phata",
type: "Hoarding",
price: 142018,
duration: "month",
reach: "50K+ impressions",
rating: 4.1,
verified: true,
image: "https://images.unsplash.com/photo-1545558014-8692077e9b5c?w=800&h=600&fit=crop"
},

{
id: 199,
title: "Pulse Park Billboard",
location: "Nagar Road",
type: "Hoarding",
price: 119404,
duration: "month",
reach: "50K+ impressions",
rating: 4.5,
verified: true,
image: "https://images.unsplash.com/photo-1545558014-8692077e9b5c?w=800&h=600&fit=crop"
},

{
id: 200,
title: "Vision Highway Bus Shelter Ad",
location: "Manjari Phata",
type: "Hoarding",
price: 4900,
duration: "month",
reach: "600K+ impressions",
rating: 4.8,
verified: true,
image: "https://images.unsplash.com/photo-1545558014-8692077e9b5c?w=800&h=600&fit=crop"
},

{
id: 201,
title: "Vibrant Circle Advertising Board",
location: "Nagar Road",
type: "Hoarding",
price: 108791,
duration: "month",
reach: "1.5M+ impressions",
rating: 4.8,
verified: true,
image: "https://images.unsplash.com/photo-1545558014-8692077e9b5c?w=800&h=600&fit=crop"
},

{
id: 202,
title: "Magnum Center Advertising Board",
location: "Hotelnilkamal - copy 202",
type: "Hoarding",
price: 36545,
duration: "month",
reach: "1.5M+ impressions",
rating: 4.4,
verified: true,
image: "https://images.unsplash.com/photo-1545558014-8692077e9b5c?w=800&h=600&fit=crop"
},

{
id: 203,
title: "NextGen Avenue Bus Shelter Ad",
location: "Kalyaniforge",
type: "Hoarding",
price: 193277,
duration: "month",
reach: "1.5M+ impressions",
rating: 4.8,
verified: true,
image: "https://images.unsplash.com/photo-1545558014-8692077e9b5c?w=800&h=600&fit=crop"
},

{
id: 204,
title: "Skyline Gateway Outdoor Panel",
location: "Pune City - copy 204",
type: "Hoarding",
price: 717,
duration: "month",
reach: "50K+ impressions",
rating: 4.5,
verified: true,
image: "https://images.unsplash.com/photo-1545558014-8692077e9b5c?w=800&h=600&fit=crop"
},

{
id: 205,
title: "Aura Street Bus Shelter Ad",
location: "Junabazar",
type: "Hoarding",
price: 137842,
duration: "month",
reach: "1.5M+ impressions",
rating: 4.2,
verified: true,
image: "https://images.unsplash.com/photo-1545558014-8692077e9b5c?w=800&h=600&fit=crop"
},

{
id: 206,
title: "Golden Market Transit Display",
location: "Baner-Balewadi Rd. - Opp Symantech - copy 206",
type: "Hoarding",
price: 9213,
duration: "month",
reach: "600K+ impressions",
rating: 4.3,
verified: true,
image: "https://images.unsplash.com/photo-1545558014-8692077e9b5c?w=800&h=600&fit=crop"
},

{
id: 207,
title: "Skyline Hub LED Billboard",
location: "Bigbazzar Chowk",
type: "Hoarding",
price: 92385,
duration: "month",
reach: "1.5M+ impressions",
rating: 4.5,
verified: true,
image: "https://images.unsplash.com/photo-1545558014-8692077e9b5c?w=800&h=600&fit=crop"
},

{
id: 208,
title: "Urban Gateway Hoarding",
location: "Mhatrebridge",
type: "Hoarding",
price: 4484,
duration: "month",
reach: "50K+ impressions",
rating: 4.4,
verified: true,
image: "https://images.unsplash.com/photo-1545558014-8692077e9b5c?w=800&h=600&fit=crop"
},

{
id: 209,
title: "Zenith Boulevard LED Display",
location: "Dattawadi",
type: "Hoarding",
price: 36677,
duration: "month",
reach: "1.5M+ impressions",
rating: 4.8,
verified: true,
image: "https://images.unsplash.com/photo-1545558014-8692077e9b5c?w=800&h=600&fit=crop"
},

{
id: 210,
title: "Edge Skybridge LED Display",
location: "Hotelnilkamal - copy 210",
type: "Hoarding",
price: 33949,
duration: "month",
reach: "600K+ impressions",
rating: 4.8,
verified: true,
image: "https://images.unsplash.com/photo-1545558014-8692077e9b5c?w=800&h=600&fit=crop"
},

{
id: 211,
title: "Pioneer Park Promo Display",
location: "R.M.D. College",
type: "Hoarding",
price: 6220,
duration: "month",
reach: "50K+ impressions",
rating: 4.2,
verified: true,
image: "https://images.unsplash.com/photo-1545558014-8692077e9b5c?w=800&h=600&fit=crop"
},

{
id: 212,
title: "Smart Connector Advertising Board",
location: "Viman Nagar Corner Near Maruti Showroom",
type: "Hoarding",
price: 42490,
duration: "month",
reach: "1.5M+ impressions",
rating: 4.9,
verified: true,
image: "https://images.unsplash.com/photo-1545558014-8692077e9b5c?w=800&h=600&fit=crop"
},

{
id: 213,
title: "Prime Ringway Promo Display",
location: "Baner Road",
type: "Hoarding",
price: 20 X 20 - copy 213,
duration: "69261",
reach: "month",
rating: 600K+ impressions,
verified: true,
image: "https://images.unsplash.com/photo-1545558014-8692077e9b5c?w=800&h=600&fit=crop"
},

{
id: 214,
title: "Summit District Branding Spot",
location: "Daund Wakhari - copy 214",
type: "Hoarding",
price: 34283,
duration: "month",
reach: "50K+ impressions",
rating: 3.9,
verified: true,
image: "https://images.unsplash.com/photo-1545558014-8692077e9b5c?w=800&h=600&fit=crop"
},

{
id: 215,
title: "Strategic Arcade Hoarding",
location: "Handewadi",
type: "Hoarding",
price: 90970,
duration: "month",
reach: "600K+ impressions",
rating: 3.9,
verified: true,
image: "https://images.unsplash.com/photo-1545558014-8692077e9b5c?w=800&h=600&fit=crop"
},

{
id: 216,
title: "Orbit Highway LED Billboard",
location: "Garware College",
type: "Hoarding",
price: 6308,
duration: "month",
reach: "600K+ impressions",
rating: 4.4,
verified: true,
image: "https://images.unsplash.com/photo-1545558014-8692077e9b5c?w=800&h=600&fit=crop"
},

{
id: 217,
title: "Orbit Street Outdoor Panel",
location: "Nibm Road - copy 217",
type: "Hoarding",
price: 158140,
duration: "month",
reach: "1.5M+ impressions",
rating: 3.8,
verified: true,
image: "https://images.unsplash.com/photo-1545558014-8692077e9b5c?w=800&h=600&fit=crop"
},

{
id: 218,
title: "Pioneer Hub Bus Shelter Ad",
location: "Kalyani Nagar",
type: "Hoarding",
price: 8348,
duration: "month",
reach: "600K+ impressions",
rating: 4.8,
verified: true,
image: "https://images.unsplash.com/photo-1545558014-8692077e9b5c?w=800&h=600&fit=crop"
},

{
id: 219,
title: "Infinity Corridor Advertising Board",
location: "Near Nagarwala School",
type: "Hoarding",
price: 04 X 12,
duration: "102826",
reach: "month",
rating: 600K+ impressions,
verified: true,
image: "https://images.unsplash.com/photo-1545558014-8692077e9b5c?w=800&h=600&fit=crop"
},

{
id: 220,
title: "Iconic Complex LED Billboard",
location: "Pune-Station Road.- Os District Collector Office",
type: "Hoarding",
price: 151240,
duration: "month",
reach: "1.5M+ impressions",
rating: 3.8,
verified: true,
image: "https://images.unsplash.com/photo-1545558014-8692077e9b5c?w=800&h=600&fit=crop"
},

{
id: 221,
title: "Aura Connector Outdoor Panel",
location: "Koregaonpark",
type: "Hoarding",
price: 90496,
duration: "month",
reach: "50K+ impressions",
rating: 4,
verified: true,
image: "https://images.unsplash.com/photo-1545558014-8692077e9b5c?w=800&h=600&fit=crop"
},

{
id: 222,
title: "Vision Arcade Hoarding",
location: "Deccant Junction - copy 222",
type: "Hoarding",
price: 71486,
duration: "month",
reach: "50K+ impressions",
rating: 4.2,
verified: true,
image: "https://images.unsplash.com/photo-1545558014-8692077e9b5c?w=800&h=600&fit=crop"
},

{
id: 223,
title: "Elite Gateway Hoarding",
location: "Bishop School",
type: "Hoarding",
price: 4488,
duration: "month",
reach: "600K+ impressions",
rating: 3.9,
verified: true,
image: "https://images.unsplash.com/photo-1545558014-8692077e9b5c?w=800&h=600&fit=crop"
},

{
id: 224,
title: "Skyline Gateway Promo Display",
location: "Near Nagarwala School",
type: "Hoarding",
price: 50 X 42,
duration: "5716",
reach: "month",
rating: 1.5M+ impressions,
verified: true,
image: "https://images.unsplash.com/photo-1545558014-8692077e9b5c?w=800&h=600&fit=crop"
},

{
id: 225,
title: "Smart Square Digital Screen",
location: "Near Magarpatta City",
type: "Hoarding",
price: 650,
duration: "month",
reach: "50K+ impressions",
rating: 4.2,
verified: true,
image: "https://images.unsplash.com/photo-1545558014-8692077e9b5c?w=800&h=600&fit=crop"
},

{
id: 226,
title: "Aura Complex LED Display",
location: "Marunje - copy 226",
type: "Hoarding",
price: 34836,
duration: "month",
reach: "1.5M+ impressions",
rating: 4.8,
verified: true,
image: "https://images.unsplash.com/photo-1545558014-8692077e9b5c?w=800&h=600&fit=crop"
},

{
id: 227,
title: "Dynamic Metro Link Transit Display",
location: "M College - copy 227",
type: "Hoarding",
price: 63427,
duration: "month",
reach: "1.5M+ impressions",
rating: 4.4,
verified: true,
image: "https://images.unsplash.com/photo-1545558014-8692077e9b5c?w=800&h=600&fit=crop"
},

{
id: 228,
title: "Smart Complex Billboard",
location: "Opposite Seasons Mall",
type: "Hoarding",
price: 04 X 12,
duration: "196287",
reach: "month",
rating: 1.5M+ impressions,
verified: true,
image: "https://images.unsplash.com/photo-1545558014-8692077e9b5c?w=800&h=600&fit=crop"
},

{
id: 229,
title: "Golden Transit Point LED Billboard",
location: "Bigbazzar Chowk",
type: "Hoarding",
price: 66160,
duration: "month",
reach: "600K+ impressions",
rating: 4.7,
verified: true,
image: "https://images.unsplash.com/photo-1545558014-8692077e9b5c?w=800&h=600&fit=crop"
},

{
id: 230,
title: "Vibrant Plaza Transit Display",
location: "Nandedphata",
type: "Hoarding",
price: 89950,
duration: "month",
reach: "600K+ impressions",
rating: 4.8,
verified: true,
image: "https://images.unsplash.com/photo-1545558014-8692077e9b5c?w=800&h=600&fit=crop"
},

{
id: 231,
title: "Crystal Avenue Outdoor Panel",
location: "Garware College",
type: "Hoarding",
price: 9110,
duration: "month",
reach: "600K+ impressions",
rating: 4.3,
verified: true,
image: "https://images.unsplash.com/photo-1545558014-8692077e9b5c?w=800&h=600&fit=crop"
},

{
id: 232,
title: "NextGen Connector Hoarding",
location: "Fakrihills",
type: "Hoarding",
price: 7793,
duration: "month",
reach: "600K+ impressions",
rating: 4.4,
verified: true,
image: "https://images.unsplash.com/photo-1545558014-8692077e9b5c?w=800&h=600&fit=crop"
},

{
id: 233,
title: "Summit Square Bus Shelter Ad",
location: "Laxmi Road - copy 233",
type: "Hoarding",
price: 204101,
duration: "month",
reach: "600K+ impressions",
rating: 4.7,
verified: true,
image: "https://images.unsplash.com/photo-1545558014-8692077e9b5c?w=800&h=600&fit=crop"
},

{
id: 234,
title: "Vibrant Connector Outdoor Panel",
location: "Marunje Road",
type: "Hoarding",
price: 786,
duration: "month",
reach: "1.5M+ impressions",
rating: 4.1,
verified: true,
image: "https://images.unsplash.com/photo-1545558014-8692077e9b5c?w=800&h=600&fit=crop"
},

{
id: 235,
title: "Summit District Transit Display",
location: "Fakrihills - copy 235",
type: "Hoarding",
price: 198023,
duration: "month",
reach: "1.5M+ impressions",
rating: 4.3,
verified: true,
image: "https://images.unsplash.com/photo-1545558014-8692077e9b5c?w=800&h=600&fit=crop"
},

{
id: 236,
title: "Pioneer Transit Point Hoarding",
location: "Junabazar",
type: "Hoarding",
price: 93948,
duration: "month",
reach: "1.5M+ impressions",
rating: 4.5,
verified: true,
image: "https://images.unsplash.com/photo-1545558014-8692077e9b5c?w=800&h=600&fit=crop"
},

{
id: 237,
title: "Orbit Boulevard Outdoor Panel",
location: "Pancardclub",
type: "Hoarding",
price: 78445,
duration: "month",
reach: "50K+ impressions",
rating: 3.8,
verified: true,
image: "https://images.unsplash.com/photo-1545558014-8692077e9b5c?w=800&h=600&fit=crop"
},

{
id: 238,
title: "Silverline Market LED Display",
location: "Koregaon Park North Main Road Bhairoba Pumping Station - copy 238",
type: "Hoarding",
price: 4368,
duration: "month",
reach: "600K+ impressions",
rating: 4.5,
verified: true,
image: "https://images.unsplash.com/photo-1545558014-8692077e9b5c?w=800&h=600&fit=crop"
},

{
id: 239,
title: "Zenith Connector Bus Shelter Ad",
location: "Baner-Balewadi Rd. - Opp Symantech - copy 239",
type: "Hoarding",
price: 9068,
duration: "month",
reach: "600K+ impressions",
rating: 4.3,
verified: true,
image: "https://images.unsplash.com/photo-1545558014-8692077e9b5c?w=800&h=600&fit=crop"
},

{
id: 240,
title: "Strategic Lane Transit Display",
location: "Pune-Station Road.- Os District Collector Office - copy 240",
type: "Hoarding",
price: 7706,
duration: "month",
reach: "600K+ impressions",
rating: 4.7,
verified: true,
image: "https://images.unsplash.com/photo-1545558014-8692077e9b5c?w=800&h=600&fit=crop"
},

{
id: 241,
title: "Vertex Gateway LED Display",
location: "Hande Wadi Road",
type: "Hoarding",
price: 68567,
duration: "month",
reach: "50K+ impressions",
rating: 4.1,
verified: true,
image: "https://images.unsplash.com/photo-1545558014-8692077e9b5c?w=800&h=600&fit=crop"
},

{
id: 242,
title: "Dynamic Park Outdoor Panel",
location: "Bhugaon - copy 242",
type: "Hoarding",
price: 77582,
duration: "month",
reach: "1.5M+ impressions",
rating: 4.8,
verified: true,
image: "https://images.unsplash.com/photo-1545558014-8692077e9b5c?w=800&h=600&fit=crop"
},

{
id: 243,
title: "Nova Lane Promo Display",
location: "Bhugaon Road - copy 243",
type: "Hoarding",
price: 71379,
duration: "month",
reach: "1.5M+ impressions",
rating: 4.4,
verified: true,
image: "https://images.unsplash.com/photo-1545558014-8692077e9b5c?w=800&h=600&fit=crop"
},

{
id: 244,
title: "Dynamic Gateway LED Billboard",
location: "Baner Road - copy 244",
type: "Hoarding",
price: 7166,
duration: "month",
reach: "600K+ impressions",
rating: 4,
verified: true,
image: "https://images.unsplash.com/photo-1545558014-8692077e9b5c?w=800&h=600&fit=crop"
},

{
id: 245,
title: "Galaxy Boulevard Advertising Board",
location: "Kunjirwadi Chowk",
type: "Hoarding",
price: 162605,
duration: "month",
reach: "1.5M+ impressions",
rating: 4.7,
verified: true,
image: "https://images.unsplash.com/photo-1545558014-8692077e9b5c?w=800&h=600&fit=crop"
},

{
id: 246,
title: "Infinity Junction Outdoor Panel",
location: "Near Magarpatta City - copy 246",
type: "Hoarding",
price: 6567,
duration: "month",
reach: "600K+ impressions",
rating: 4.5,
verified: true,
image: "https://images.unsplash.com/photo-1545558014-8692077e9b5c?w=800&h=600&fit=crop"
},

{
id: 247,
title: "Vision Complex Billboard",
location: "Kunthe Chowk",
type: "Hoarding",
price: 54973,
duration: "month",
reach: "600K+ impressions",
rating: 3.9,
verified: true,
image: "https://images.unsplash.com/photo-1545558014-8692077e9b5c?w=800&h=600&fit=crop"
},

{
id: 248,
title: "Infinity Transit Point Outdoor Panel",
location: "Magarpattabridge",
type: "Hoarding",
price: 38186,
duration: "month",
reach: "1.5M+ impressions",
rating: 4.3,
verified: true,
image: "https://images.unsplash.com/photo-1545558014-8692077e9b5c?w=800&h=600&fit=crop"
},

{
id: 249,
title: "Fusion Connector Hoarding",
location: "Baner Road - copy 249",
type: "Hoarding",
price: 6265,
duration: "month",
reach: "50K+ impressions",
rating: 4.5,
verified: true,
image: "https://images.unsplash.com/photo-1545558014-8692077e9b5c?w=800&h=600&fit=crop"
},

{
id: 250,
title: "Zenith District LED Display",
location: "Kunjirwadi",
type: "Hoarding",
price: 200268,
duration: "month",
reach: "1.5M+ impressions",
rating: 4.8,
verified: true,
image: "https://images.unsplash.com/photo-1545558014-8692077e9b5c?w=800&h=600&fit=crop"
},

{
id: 251,
title: "Infinity Metro Link Transit Display",
location: "Bigbazzar Chowk - copy 251",
type: "Hoarding",
price: 294707,
duration: "month",
reach: "1.5M+ impressions",
rating: 3.8,
verified: true,
image: "https://images.unsplash.com/photo-1545558014-8692077e9b5c?w=800&h=600&fit=crop"
},

{
id: 252,
title: "Silverline Circle Promo Display",
location: "Junabazar",
type: "Hoarding",
price: 47528,
duration: "month",
reach: "600K+ impressions",
rating: 4.9,
verified: true,
image: "https://images.unsplash.com/photo-1545558014-8692077e9b5c?w=800&h=600&fit=crop"
},

{
id: 253,
title: "PulsePoint Connector LED Display",
location: "Camp Road - copy 253",
type: "Hoarding",
price: 8483,
duration: "month",
reach: "50K+ impressions",
rating: 4.2,
verified: true,
image: "https://images.unsplash.com/photo-1545558014-8692077e9b5c?w=800&h=600&fit=crop"
},

{
id: 254,
title: "Magnum Avenue Transit Display",
location: "Koregaon Park North Main Road Bhairoba Pumping Station",
type: "Hoarding",
price: 34176,
duration: "month",
reach: "1.5M+ impressions",
rating: 4.9,
verified: true,
image: "https://images.unsplash.com/photo-1545558014-8692077e9b5c?w=800&h=600&fit=crop"
},

{
id: 255,
title: "Galaxy Metro Link Transit Display",
location: "Kunthe Chowk",
type: "Hoarding",
price: 4276,
duration: "month",
reach: "600K+ impressions",
rating: 4.5,
verified: true,
image: "https://images.unsplash.com/photo-1545558014-8692077e9b5c?w=800&h=600&fit=crop"
},

{
id: 256,
title: "Magnum Street Media Wall",
location: "R.M.D. College - copy 256",
type: "Hoarding",
price: 5096,
duration: "month",
reach: "600K+ impressions",
rating: 4.7,
verified: true,
image: "https://images.unsplash.com/photo-1545558014-8692077e9b5c?w=800&h=600&fit=crop"
},

{
id: 257,
title: "Infinity Transit Point Advertising Board",
location: "Moze College - copy 257",
type: "Hoarding",
price: 73948,
duration: "month",
reach: "1.5M+ impressions",
rating: 4.4,
verified: true,
image: "https://images.unsplash.com/photo-1545558014-8692077e9b5c?w=800&h=600&fit=crop"
},

{
id: 258,
title: "Galaxy Corridor Branding Spot",
location: "Baner Road",
type: "Hoarding",
price: 04 X 12 - copy 258,
duration: "7670",
reach: "month",
rating: 600K+ impressions,
verified: true,
image: "https://images.unsplash.com/photo-1545558014-8692077e9b5c?w=800&h=600&fit=crop"
},

{
id: 259,
title: "Pioneer Square Media Wall",
location: "Khadakwaslaentry - copy 259",
type: "Hoarding",
price: 69936,
duration: "month",
reach: "600K+ impressions",
rating: 4.1,
verified: true,
image: "https://images.unsplash.com/photo-1545558014-8692077e9b5c?w=800&h=600&fit=crop"
},

{
id: 260,
title: "Edge Highway Outdoor Panel",
location: "Suryamukhi Mandir Near Hotel Brookside Viman Naagr",
type: "Hoarding",
price: 37762,
duration: "month",
reach: "600K+ impressions",
rating: 4.4,
verified: true,
image: "https://images.unsplash.com/photo-1545558014-8692077e9b5c?w=800&h=600&fit=crop"
},

{
id: 261,
title: "Vertex Connector LED Display",
location: "Daund Wakhari - copy 261",
type: "Hoarding",
price: 31881,
duration: "month",
reach: "1.5M+ impressions",
rating: 4.6,
verified: true,
image: "https://images.unsplash.com/photo-1545558014-8692077e9b5c?w=800&h=600&fit=crop"
},

{
id: 262,
title: "Platinum Circle Bus Shelter Ad",
location: "Bhookum - copy 262",
type: "Hoarding",
price: 44777,
duration: "month",
reach: "1.5M+ impressions",
rating: 4.7,
verified: true,
image: "https://images.unsplash.com/photo-1545558014-8692077e9b5c?w=800&h=600&fit=crop"
},

{
id: 263,
title: "Dynamic Terminal Billboard",
location: "Opposite St Mira College - copy 263",
type: "Hoarding",
price: 5487,
duration: "month",
reach: "600K+ impressions",
rating: 4.6,
verified: true,
image: "https://images.unsplash.com/photo-1545558014-8692077e9b5c?w=800&h=600&fit=crop"
},

{
id: 264,
title: "Skyline Highway LED Billboard",
location: "Dhanukar Colony",
type: "Hoarding",
price: 33017,
duration: "month",
reach: "1.5M+ impressions",
rating: 4.6,
verified: true,
image: "https://images.unsplash.com/photo-1545558014-8692077e9b5c?w=800&h=600&fit=crop"
},

{
id: 265,
title: "Skyline Avenue Outdoor Panel",
location: "Suryamukhi Mandir Near Hotel Brookside Viman Naagr",
type: "Hoarding",
price: 48117,
duration: "month",
reach: "600K+ impressions",
rating: 4.8,
verified: true,
image: "https://images.unsplash.com/photo-1545558014-8692077e9b5c?w=800&h=600&fit=crop"
},

{
id: 266,
title: "Pulse Hub Hoarding",
location: "Khandojibaba Chowk - copy 266",
type: "Hoarding",
price: 140067,
duration: "month",
reach: "600K+ impressions",
rating: 4.2,
verified: true,
image: "https://images.unsplash.com/photo-1545558014-8692077e9b5c?w=800&h=600&fit=crop"
},

{
id: 267,
title: "Zenith District Transit Display",
location: "Lohgaon Road",
type: "Hoarding",
price: 59147,
duration: "month",
reach: "1.5M+ impressions",
rating: 4.5,
verified: true,
image: "https://images.unsplash.com/photo-1545558014-8692077e9b5c?w=800&h=600&fit=crop"
},

{
id: 268,
title: "Prime District Promo Display",
location: "Bundgarden - copy 268",
type: "Hoarding",
price: 67866,
duration: "month",
reach: "50K+ impressions",
rating: 4.3,
verified: true,
image: "https://images.unsplash.com/photo-1545558014-8692077e9b5c?w=800&h=600&fit=crop"
},

{
id: 269,
title: "Pioneer Square Transit Display",
location: "Magarpattabridge",
type: "Hoarding",
price: 76655,
duration: "month",
reach: "1.5M+ impressions",
rating: 4.2,
verified: true,
image: "https://images.unsplash.com/photo-1545558014-8692077e9b5c?w=800&h=600&fit=crop"
},

{
id: 270,
title: "PulsePoint Lane Transit Display",
location: "Lohgaon Road - copy 270",
type: "Hoarding",
price: 41763,
duration: "month",
reach: "1.5M+ impressions",
rating: 4.3,
verified: true,
image: "https://images.unsplash.com/photo-1545558014-8692077e9b5c?w=800&h=600&fit=crop"
},

{
id: 271,
title: "Silverline Hub Digital Screen",
location: "Deccant Junction",
type: "Hoarding",
price: 132452,
duration: "month",
reach: "1.5M+ impressions",
rating: 4.2,
verified: true,
image: "https://images.unsplash.com/photo-1545558014-8692077e9b5c?w=800&h=600&fit=crop"
},

{
id: 272,
title: "PulsePoint Skybridge Billboard",
location: "Kesnand Road - copy 272",
type: "Hoarding",
price: 42949,
duration: "month",
reach: "600K+ impressions",
rating: 4.1,
verified: true,
image: "https://images.unsplash.com/photo-1545558014-8692077e9b5c?w=800&h=600&fit=crop"
},

{
id: 273,
title: "Zenith Ringway Promo Display",
location: "Kothrud Road - copy 273",
type: "Hoarding",
price: 122715,
duration: "month",
reach: "1.5M+ impressions",
rating: 4.5,
verified: true,
image: "https://images.unsplash.com/photo-1545558014-8692077e9b5c?w=800&h=600&fit=crop"
},

{
id: 274,
title: "Pioneer Arcade Transit Display",
location: "Nagar Road - copy 274",
type: "Hoarding",
price: 43729,
duration: "month",
reach: "1.5M+ impressions",
rating: 4.3,
verified: true,
image: "https://images.unsplash.com/photo-1545558014-8692077e9b5c?w=800&h=600&fit=crop"
},

{
id: 275,
title: "Golden Market Media Wall",
location: "Bigbazzar Chowk - copy 275",
type: "Hoarding",
price: 320157,
duration: "month",
reach: "1.5M+ impressions",
rating: 4.9,
verified: true,
image: "https://images.unsplash.com/photo-1545558014-8692077e9b5c?w=800&h=600&fit=crop"
},

{
id: 276,
title: "Dynamic Metro Link Media Wall",
location: "Pune City - copy 276",
type: "Hoarding",
price: 777,
duration: "month",
reach: "50K+ impressions",
rating: 4.5,
verified: true,
image: "https://images.unsplash.com/photo-1545558014-8692077e9b5c?w=800&h=600&fit=crop"
},

{
id: 277,
title: "Pioneer Circle Bus Shelter Ad",
location: "Hotelnilkamal - copy 277",
type: "Hoarding",
price: 37317,
duration: "month",
reach: "50K+ impressions",
rating: 4,
verified: true,
image: "https://images.unsplash.com/photo-1545558014-8692077e9b5c?w=800&h=600&fit=crop"
},

{
id: 278,
title: "Prime Highway Bus Shelter Ad",
location: "Suryamukhi Mandir Near Hotel Brookside Viman Naagr",
type: "Hoarding",
price: 75854,
duration: "month",
reach: "1.5M+ impressions",
rating: 4.3,
verified: true,
image: "https://images.unsplash.com/photo-1545558014-8692077e9b5c?w=800&h=600&fit=crop"
},

{
id: 279,
title: "Fusion Lane Media Wall",
location: "Bhookum",
type: "Hoarding",
price: 63605,
duration: "month",
reach: "1.5M+ impressions",
rating: 4.2,
verified: true,
image: "https://images.unsplash.com/photo-1545558014-8692077e9b5c?w=800&h=600&fit=crop"
},

{
id: 280,
title: "Vertex Lane Advertising Board",
location: "Aundh",
type: "Hoarding",
price: 91141,
duration: "month",
reach: "50K+ impressions",
rating: 4.7,
verified: true,
image: "https://images.unsplash.com/photo-1545558014-8692077e9b5c?w=800&h=600&fit=crop"
},

{
id: 281,
title: "Prime Transit Point Branding Spot",
location: "Fatimanagar",
type: "Hoarding",
price: 43656,
duration: "month",
reach: "50K+ impressions",
rating: 4.8,
verified: true,
image: "https://images.unsplash.com/photo-1545558014-8692077e9b5c?w=800&h=600&fit=crop"
},

{
id: 282,
title: "Infinity Connector Branding Spot",
location: "Deccant Junction - copy 282",
type: "Hoarding",
price: 59923,
duration: "month",
reach: "50K+ impressions",
rating: 4.8,
verified: true,
image: "https://images.unsplash.com/photo-1545558014-8692077e9b5c?w=800&h=600&fit=crop"
},

{
id: 283,
title: "PulsePoint Avenue Promo Display",
location: "Campeast Street",
type: "Hoarding",
price: 165696,
duration: "month",
reach: "1.5M+ impressions",
rating: 4.5,
verified: true,
image: "https://images.unsplash.com/photo-1545558014-8692077e9b5c?w=800&h=600&fit=crop"
},

{
id: 284,
title: "Crystal Park Billboard",
location: "Ghotawade Road - copy 284",
type: "Hoarding",
price: 35941,
duration: "month",
reach: "1.5M+ impressions",
rating: 4.1,
verified: true,
image: "https://images.unsplash.com/photo-1545558014-8692077e9b5c?w=800&h=600&fit=crop"
},

{
id: 285,
title: "Metro Highway Digital Screen",
location: "Baner Road Way",
type: "Hoarding",
price: 95074,
duration: "month",
reach: "1.5M+ impressions",
rating: 4.1,
verified: true,
image: "https://images.unsplash.com/photo-1545558014-8692077e9b5c?w=800&h=600&fit=crop"
},

{
id: 286,
title: "Edge Metro Link Outdoor Panel",
location: "Airport Road - copy 286",
type: "Hoarding",
price: 109823,
duration: "month",
reach: "600K+ impressions",
rating: 4.7,
verified: true,
image: "https://images.unsplash.com/photo-1545558014-8692077e9b5c?w=800&h=600&fit=crop"
},

{
id: 287,
title: "Pioneer Lane Digital Screen",
location: "Nagar Road - copy 287",
type: "Hoarding",
price: 44307,
duration: "month",
reach: "1.5M+ impressions",
rating: 4.4,
verified: true,
image: "https://images.unsplash.com/photo-1545558014-8692077e9b5c?w=800&h=600&fit=crop"
},

{
id: 288,
title: "Edge Corridor Bus Shelter Ad",
location: "Opposite Phoenix Mall",
type: "Hoarding",
price: 39142,
duration: "month",
reach: "1.5M+ impressions",
rating: 4.7,
verified: true,
image: "https://images.unsplash.com/photo-1545558014-8692077e9b5c?w=800&h=600&fit=crop"
},

{
id: 289,
title: "Velocity Ringway Bus Shelter Ad",
location: "Kinarahotel",
type: "Hoarding",
price: 798,
duration: "month",
reach: "600K+ impressions",
rating: 4.4,
verified: true,
image: "https://images.unsplash.com/photo-1545558014-8692077e9b5c?w=800&h=600&fit=crop"
},

{
id: 290,
title: "Elite Boulevard Digital Screen",
location: "Baner Roadside - copy 290",
type: "Hoarding",
price: 110468,
duration: "month",
reach: "50K+ impressions",
rating: 4.6,
verified: true,
image: "https://images.unsplash.com/photo-1545558014-8692077e9b5c?w=800&h=600&fit=crop"
},

{
id: 291,
title: "PulsePoint Circle Billboard",
location: "Camp Road - copy 291",
type: "Hoarding",
price: 8969,
duration: "month",
reach: "600K+ impressions",
rating: 4.4,
verified: true,
image: "https://images.unsplash.com/photo-1545558014-8692077e9b5c?w=800&h=600&fit=crop"
},

{
id: 292,
title: "Magnum Gateway Digital Screen",
location: "Suryamukhi Mandir Near Hotel Brookside Viman Naagr",
type: "Hoarding",
price: 90618,
duration: "month",
reach: "600K+ impressions",
rating: 4.6,
verified: true,
image: "https://images.unsplash.com/photo-1545558014-8692077e9b5c?w=800&h=600&fit=crop"
},

{
id: 293,
title: "Galaxy Park Promo Display",
location: "Camp Road",
type: "Hoarding",
price: 44512,
duration: "month",
reach: "1.5M+ impressions",
rating: 4.4,
verified: true,
image: "https://images.unsplash.com/photo-1545558014-8692077e9b5c?w=800&h=600&fit=crop"
},

{
id: 294,
title: "Smart Lane Promo Display",
location: "Kamshetgaon - copy 294",
type: "Hoarding",
price: 46847,
duration: "month",
reach: "50K+ impressions",
rating: 4.3,
verified: true,
image: "https://images.unsplash.com/photo-1545558014-8692077e9b5c?w=800&h=600&fit=crop"
}
]
