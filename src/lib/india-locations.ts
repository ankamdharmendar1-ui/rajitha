/**
 * All 28 Indian States & 8 Union Territories with major cities/towns
 * for instant checkout autocomplete.
 */
export const INDIA_STATES_CITIES: Record<string, string[]> = {
  Telangana: [
    "Hyderabad",
    "Secunderabad",
    "Warangal",
    "Nizamabad",
    "Karimnagar",
    "Khammam",
    "Ramagundam",
    "Mahbubnagar",
    "Nalgonda",
    "Adilabad",
    "Suryapet",
    "Siddipet",
    "Miryalaguda",
    "Mancherial",
    "Jagtial",
    "Kothagudem",
  ],
  "Andhra Pradesh": [
    "Visakhapatnam",
    "Vijayawada",
    "Guntur",
    "Nellore",
    "Kurnool",
    "Rajahmundry",
    "Tirupati",
    "Kakinada",
    "Kadapa",
    "Anantapur",
    "Eluru",
    "Ongole",
    "Vizianagaram",
    "Nandyal",
    "Machilipatnam",
    "Tenali",
    "Chittoor",
    "Srikakulam",
  ],
  Karnataka: [
    "Bengaluru",
    "Mysuru",
    "Hubballi",
    "Dharwad",
    "Mangaluru",
    "Belagavi",
    "Kalaburagi",
    "Davanagere",
    "Ballari",
    "Vijayapura",
    "Shivamogga",
    "Tumakuru",
    "Udupi",
    "Hassan",
    "Mandya",
    "Kolar",
  ],
  "Tamil Nadu": [
    "Chennai",
    "Coimbatore",
    "Madurai",
    "Tiruchirappalli",
    "Salem",
    "Tirunelveli",
    "Tiruppur",
    "Erode",
    "Vellore",
    "Thoothukudi",
    "Thanjavur",
    "Dindigul",
    "Hosur",
    "Nagercoil",
    "Kanchipuram",
    "Karur",
  ],
  Maharashtra: [
    "Mumbai",
    "Pune",
    "Nagpur",
    "Thane",
    "Nashik",
    "Aurangabad",
    "Solapur",
    "Kolhapur",
    "Navi Mumbai",
    "Amravati",
    "Sangli",
    "Satara",
  ],
  Kerala: [
    "Thiruvananthapuram",
    "Kochi",
    "Kozhikode",
    "Thrissur",
    "Kollam",
    "Kannur",
    "Alappuzha",
    "Palakkad",
    "Kottayam",
    "Malappuram",
  ],
  Delhi: [
    "New Delhi",
    "Delhi",
    "Dwarka",
    "Rohini",
    "Noida",
    "Gurugram",
  ],
  Gujarat: [
    "Ahmedabad",
    "Surat",
    "Vadodara",
    "Rajkot",
    "Bhavnagar",
    "Jamnagar",
    "Gandhinagar",
    "Junagadh",
    "Anand",
  ],
  Rajasthan: [
    "Jaipur",
    "Jodhpur",
    "Udaipur",
    "Kota",
    "Bikaner",
    "Ajmer",
    "Bhilwara",
    "Alwar",
  ],
  "Uttar Pradesh": [
    "Lucknow",
    "Kanpur",
    "Ghaziabad",
    "Agra",
    "Varanasi",
    "Prayagraj",
    "Meerut",
    "Noida",
    "Greater Noida",
    "Bareilly",
    "Aligarh",
    "Gorakhpur",
  ],
  "West Bengal": [
    "Kolkata",
    "Howrah",
    "Siliguri",
    "Durgapur",
    "Asansol",
    "Kharagpur",
  ],
  "Madhya Pradesh": [
    "Indore",
    "Bhopal",
    "Jabalpur",
    "Gwalior",
    "Ujjain",
    "Sagar",
    "Rewa",
  ],
  Odisha: [
    "Bhubaneswar",
    "Cuttack",
    "Rourkela",
    "Berhampur",
    "Sambalpur",
    "Puri",
  ],
  Punjab: [
    "Ludhiana",
    "Amritsar",
    "Jalandhar",
    "Patiala",
    "Bathinda",
    "Mohali",
  ],
  Haryana: [
    "Gurugram",
    "Faridabad",
    "Panipat",
    "Ambala",
    "Karnal",
    "Hisar",
    "Rohtak",
  ],
  Bihar: ["Patna", "Gaya", "Bhagalpur", "Muzaffarpur", "Darbhanga", "Purnia"],
  Jharkhand: ["Ranchi", "Jamshedpur", "Dhanbad", "Bokaro", "Hazaribagh"],
  Chhattisgarh: ["Raipur", "Bhilai", "Bilaspur", "Korba", "Durg"],
  Assam: ["Guwahati", "Silchar", "Dibrugarh", "Jorhat", "Tezpur"],
  Uttarakhand: ["Dehradun", "Haridwar", "Haldwani", "Roorkee", "Rishikesh"],
  "Himachal Pradesh": ["Shimla", "Dharamshala", "Solan", "Mandi", "Kullu"],
  Goa: ["Panaji", "Margao", "Vasco da Gama", "Mapusa"],
  Tripura: ["Agartala", "Udaipur", "Dharmanagar"],
  Meghalaya: ["Shillong", "Tura"],
  Manipur: ["Imphal"],
  Nagaland: ["Kohima", "Dimapur"],
  "Arunachal Pradesh": ["Itanagar", "Naharlagun"],
  Mizoram: ["Aizawl"],
  Sikkim: ["Gangtok", "Namchi"],
  "Jammu and Kashmir": ["Srinagar", "Jammu", "Anantnag"],
  Ladakh: ["Leh", "Kargil"],
  Chandigarh: ["Chandigarh"],
  Puducherry: ["Puducherry", "Karaikal", "Yanam"],
  "Andaman and Nicobar Islands": ["Port Blair"],
  "Dadra and Nagar Haveli and Daman and Diu": ["Daman", "Silvassa", "Diu"],
  Lakshadweep: ["Kavaratti"],
};

export const ALL_INDIA_STATES = Object.keys(INDIA_STATES_CITIES);

export function getStateSuggestions(query: string): string[] {
  const q = query.trim().toLowerCase();
  if (!q) return ALL_INDIA_STATES.slice(0, 8);

  const startsWith = ALL_INDIA_STATES.filter((s) =>
    s.toLowerCase().startsWith(q)
  );
  const contains = ALL_INDIA_STATES.filter(
    (s) => !s.toLowerCase().startsWith(q) && s.toLowerCase().includes(q)
  );
  return [...startsWith, ...contains].slice(0, 8);
}

export function getCitySuggestions(
  query: string,
  selectedState?: string
): Array<{ city: string; state: string }> {
  const q = query.trim().toLowerCase();
  const stateKey = ALL_INDIA_STATES.find(
    (s) => s.toLowerCase() === (selectedState || "").trim().toLowerCase()
  );

  const pool: Array<{ city: string; state: string }> = stateKey
    ? INDIA_STATES_CITIES[stateKey].map((city) => ({ city, state: stateKey }))
    : ALL_INDIA_STATES.flatMap((state) =>
        INDIA_STATES_CITIES[state].map((city) => ({ city, state }))
      );

  if (!q) return pool.slice(0, 8);

  const startsWith = pool.filter((item) =>
    item.city.toLowerCase().startsWith(q)
  );
  const contains = pool.filter(
    (item) =>
      !item.city.toLowerCase().startsWith(q) &&
      item.city.toLowerCase().includes(q)
  );
  return [...startsWith, ...contains].slice(0, 8);
}
